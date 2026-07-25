import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { embed, generateText } from "ai";
import { pineconeIndex } from "@/lib/pinecone";

const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY!,
});

export async function generateEmbedding(text: string): Promise<number[]> {
  const { embedding } = await embed({
    model: google.textEmbeddingModel("gemini-embedding-001"),
    value: text,
    providerOptions: {
      google: {
        outputDimensionality: 768,
      },
    },
  });
  return embedding;
}

export async function generateEmbeddings(
  texts: string[]
): Promise<number[][]> {
  const embeddings: number[][] = [];
  for (const text of texts) {
    const embedding = await generateEmbedding(text);
    embeddings.push(embedding);
  }
  return embeddings;
}

/**
 * Retrieve relevant code context from Pinecone using RAG.
 * Generates an embedding for the query and finds similar vectors.
 */
export async function retrieveContext(
  repositoryId: string,
  query: string
): Promise<string> {
  const queryEmbedding = await generateEmbedding(query);

  const namespace = pineconeIndex.namespace(repositoryId);
  const results = await namespace.query({
    vector: queryEmbedding,
    topK: 10,
    includeMetadata: true,
  });

  if (!results.matches || results.matches.length === 0) {
    return "No relevant code context found in the repository.";
  }

  const contextParts = results.matches.map((match) => {
    const metadata = match.metadata as Record<string, string> | undefined;
    if (!metadata) return "";
    return `File: ${metadata.filePath || "unknown"}\nLanguage: ${metadata.language || "unknown"}\nRelevance: ${(match.score ?? 0).toFixed(3)}`;
  });

  return contextParts.filter(Boolean).join("\n\n");
}

/**
 * Generate a structured AI code review using Gemini.
 */
export async function generateReviewText(
  diff: string,
  context: string,
  title: string,
  description: string
): Promise<string> {
  const { text } = await generateText({
    model: google("gemini-2.5-flash"),
    prompt: `You are an expert senior code reviewer. Review the following Pull Request thoroughly and provide a detailed, structured review in markdown format.

## Pull Request Information
**Title:** ${title}
**Description:** ${description || "No description provided."}

## Relevant Repository Context (from codebase indexing)
${context}

## Pull Request Diff
\`\`\`diff
${diff}
\`\`\`

## Your Review Must Include (in this exact order):

# Walkthrough
Provide a file-by-file explanation of the changes. For each file, explain what changed and why.

# Sequence Diagram
If the changes involve any request/response flow, event handling, or multi-step process, generate a Mermaid sequence diagram. If not applicable, state "No sequence diagram needed for these changes."

\`\`\`mermaid
sequenceDiagram
    ... (only if applicable)
\`\`\`

# Summary
Provide a concise overall summary of the PR.

# Strengths
List what the PR does well.

# Issues

## 🐛 Bugs
List any potential bugs found. If none, state "No bugs found."

## 🔒 Security
List any security concerns. If none, state "No security issues found."

## ⚡ Performance
List any performance concerns. If none, state "No performance issues found."

## 🧹 Code Smells
List any code smells or anti-patterns. If none, state "No code smells found."

# Suggestions
Provide actionable improvement suggestions with code examples where appropriate.

# Final Verdict
State whether this PR should be: ✅ Approved, ⚠️ Approved with suggestions, or ❌ Changes requested. Explain your reasoning.

# Short Creative Poem
Write a short, fun, creative 4-line poem about this PR.

Be thorough, constructive, and specific. Reference exact line numbers and file names from the diff when pointing out issues.`,
  });

  return text;
}
