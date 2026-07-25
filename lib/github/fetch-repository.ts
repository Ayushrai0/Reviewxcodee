/** Maximum file size in bytes to index (100KB) */
const MAX_FILE_SIZE_BYTES = 100_000;

/** Source code file extensions to include in indexing */
const CODE_EXTENSIONS = new Set([
  ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs",
  ".py", ".go", ".rs", ".java", ".rb", ".php",
  ".css", ".scss", ".less", ".html", ".htm",
  ".md", ".mdx", ".json", ".yaml", ".yml", ".toml",
  ".sql", ".sh", ".bash", ".zsh",
  ".c", ".cpp", ".h", ".hpp", ".cs",
  ".swift", ".kt", ".kts",
  ".vue", ".svelte", ".astro",
  ".prisma", ".graphql", ".gql", ".proto",
  ".dockerfile", ".xml",
  ".env.example", ".gitignore",
]);

/** Directories to skip during indexing */
const IGNORED_DIRECTORIES = new Set([
  "node_modules", ".git", "dist", "build", ".next", ".nuxt",
  ".output", "coverage", "__pycache__", ".venv", "venv",
  "vendor", ".cache", ".turbo", ".vercel", ".svelte-kit",
  "target", "bin", "obj",
]);

interface TreeEntry {
  path: string;
  type: string;
  size?: number;
  sha: string;
}

interface RepositoryFile {
  path: string;
  content: string;
  language: string;
}

/**
 * Fetch the full recursive tree of a GitHub repository.
 * Uses the Git Trees API with `?recursive=1`.
 */
export async function fetchRepositoryTree(
  accessToken: string,
  fullName: string
): Promise<TreeEntry[]> {
  // First get the default branch SHA
  const repoRes = await fetch(
    `https://api.github.com/repos/${fullName}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/vnd.github.v3+json",
      },
    }
  );

  if (!repoRes.ok) {
    throw new Error(`Failed to fetch repository info: ${repoRes.statusText}`);
  }

  const repoData = await repoRes.json();
  const defaultBranch: string = repoData.default_branch;

  // Fetch the recursive tree
  const treeRes = await fetch(
    `https://api.github.com/repos/${fullName}/git/trees/${defaultBranch}?recursive=1`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/vnd.github.v3+json",
      },
    }
  );

  if (!treeRes.ok) {
    throw new Error(`Failed to fetch repository tree: ${treeRes.statusText}`);
  }

  const treeData = await treeRes.json();
  return treeData.tree as TreeEntry[];
}

/**
 * Extract the file extension from a path, handling edge cases.
 */
function getExtension(filePath: string): string {
  const basename = filePath.split("/").pop() || "";

  // Handle files like .env.example, .gitignore
  if (basename === ".gitignore" || basename === ".env.example") {
    return "." + basename.split(".").pop()!;
  }

  const dotIndex = basename.lastIndexOf(".");
  if (dotIndex === -1) return "";
  return basename.substring(dotIndex).toLowerCase();
}

/**
 * Determine the language from a file extension.
 */
function getLanguageFromExtension(ext: string): string {
  const languageMap: Record<string, string> = {
    ".ts": "typescript", ".tsx": "typescript",
    ".js": "javascript", ".jsx": "javascript", ".mjs": "javascript", ".cjs": "javascript",
    ".py": "python", ".go": "go", ".rs": "rust",
    ".java": "java", ".rb": "ruby", ".php": "php",
    ".css": "css", ".scss": "scss", ".less": "less",
    ".html": "html", ".htm": "html",
    ".md": "markdown", ".mdx": "markdown",
    ".json": "json", ".yaml": "yaml", ".yml": "yaml", ".toml": "toml",
    ".sql": "sql", ".sh": "shell", ".bash": "shell", ".zsh": "shell",
    ".c": "c", ".cpp": "cpp", ".h": "c", ".hpp": "cpp", ".cs": "csharp",
    ".swift": "swift", ".kt": "kotlin", ".kts": "kotlin",
    ".vue": "vue", ".svelte": "svelte", ".astro": "astro",
    ".prisma": "prisma", ".graphql": "graphql", ".gql": "graphql", ".proto": "protobuf",
    ".dockerfile": "dockerfile", ".xml": "xml",
  };
  return languageMap[ext] || "unknown";
}

/**
 * Check if a tree entry is a source code file that should be indexed.
 */
function isIndexableFile(entry: TreeEntry): boolean {
  if (entry.type !== "blob") return false;

  // Skip files exceeding size limit
  if (entry.size && entry.size > MAX_FILE_SIZE_BYTES) return false;

  // Skip files inside ignored directories
  const pathParts = entry.path.split("/");
  for (const part of pathParts) {
    if (IGNORED_DIRECTORIES.has(part)) return false;
  }

  // Check file extension
  const ext = getExtension(entry.path);
  const basename = entry.path.split("/").pop() || "";

  // Handle special files like Dockerfile (no extension)
  if (basename.toLowerCase() === "dockerfile") return true;

  return CODE_EXTENSIONS.has(ext);
}

/**
 * Fetch the raw content of a single file from GitHub.
 */
export async function fetchFileContent(
  accessToken: string,
  fullName: string,
  path: string
): Promise<string | null> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${fullName}/contents/${path}`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: "application/vnd.github.v3.raw",
        },
      }
    );

    if (!res.ok) {
      console.error(`[indexing] Failed to fetch file ${path}: ${res.statusText}`);
      return null;
    }

    return await res.text();
  } catch (error) {
    console.error(`[indexing] Error fetching file ${path}:`, error);
    return null;
  }
}

/**
 * Filter the repository tree to only indexable source code files.
 */
export function filterIndexableFiles(tree: TreeEntry[]): TreeEntry[] {
  return tree.filter(isIndexableFile);
}

/**
 * Download all indexable source files from a repository.
 * Continues indexing even if individual files fail.
 */
export async function downloadSourceFiles(
  accessToken: string,
  fullName: string,
  entries: TreeEntry[]
): Promise<RepositoryFile[]> {
  const files: RepositoryFile[] = [];

  for (const entry of entries) {
    const content = await fetchFileContent(accessToken, fullName, entry.path);
    if (content !== null) {
      const ext = getExtension(entry.path);
      files.push({
        path: entry.path,
        content,
        language: getLanguageFromExtension(ext),
      });
    } else {
      console.warn(`[indexing] Skipping failed file: ${entry.path}`);
    }
  }

  return files;
}
