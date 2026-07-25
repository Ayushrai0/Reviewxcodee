import { inngest } from "@/inngest-client/client";
import { pineconeIndex } from "@/lib/pinecone";
import { generateEmbeddings } from "@/lib/gemini";
import {
  fetchRepositoryTree,
  filterIndexableFiles,
  downloadSourceFiles,
} from "@/lib/github/fetch-repository";

/** Maximum number of vectors to upsert in a single Pinecone batch */
const PINECONE_BATCH_SIZE = 100;

export const indexRepository = inngest.createFunction(
  {
    id: "index-repository",
    triggers: [{ event: "repository.connected" }],
  },
  async ({ event, step }) => {
    const { repositoryId, fullName, accessToken } = event.data as {
      repositoryId: string;
      fullName: string;
      accessToken: string;
    };

    console.log(`[indexing] Started indexing for repository: ${fullName} (${repositoryId})`);

    // Step 1: Fetch the repository tree
    const indexableEntries = await step.run("fetch-repository-tree", async () => {
      console.log(`[indexing] Fetching repository tree for: ${fullName}`);
      const tree = await fetchRepositoryTree(accessToken, fullName);
      const filtered = filterIndexableFiles(tree);
      console.log(`[indexing] Found ${filtered.length} indexable files out of ${tree.length} total entries`);
      return filtered;
    });

    // Step 2: Download source files
    const files = await step.run("download-source-files", async () => {
      console.log(`[indexing] Downloading ${indexableEntries.length} source files...`);
      const downloaded = await downloadSourceFiles(accessToken, fullName, indexableEntries);
      console.log(`[indexing] Successfully downloaded ${downloaded.length} files`);
      return downloaded;
    });

    if (files.length === 0) {
      console.log(`[indexing] No files to index for repository: ${fullName}`);
      return { success: true, indexedFiles: 0 };
    }

    // Step 3: Generate embeddings
    const embeddings = await step.run("generate-embeddings", async () => {
      console.log(`[indexing] Generating embeddings for ${files.length} files...`);

      // Prepare text content for embedding (file path + content for better context)
      const texts = files.map(
        (file) => `File: ${file.path}\nLanguage: ${file.language}\n\n${file.content}`
      );

      const result = await generateEmbeddings(texts);
      console.log(`[indexing] Generated ${result.length} embeddings`);
      return result;
    });

    // Step 4: Upload vectors to Pinecone
    const indexedFiles = await step.run("upload-to-pinecone", async () => {
      console.log(`[indexing] Uploading ${embeddings.length} vectors to Pinecone...`);

      const namespace = pineconeIndex.namespace(repositoryId);

      // Build all vectors
      const vectors = files.map((file, i) => ({
        id: `${repositoryId}:${file.path}`,
        values: embeddings[i],
        metadata: {
          repositoryId,
          filePath: file.path,
          language: file.language,
          fileName: file.path.split("/").pop() || file.path,
        },
      }));

      // Batch upsert
      for (let i = 0; i < vectors.length; i += PINECONE_BATCH_SIZE) {
        const batch = vectors.slice(i, i + PINECONE_BATCH_SIZE);
        await namespace.upsert({ records: batch });
        console.log(
          `[indexing] Uploaded batch ${Math.floor(i / PINECONE_BATCH_SIZE) + 1}/${Math.ceil(vectors.length / PINECONE_BATCH_SIZE)}`
        );
      }

      console.log(`[indexing] Completed indexing for repository: ${fullName} — ${vectors.length} files indexed`);
      return vectors.length;
    });

    return { success: true, indexedFiles };
  }
);
