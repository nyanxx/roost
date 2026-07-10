import { zip } from "fflate"
import { createOctokit } from "@/lib/github"

export interface ArchiveProgress {
  completed: number
  total: number
}

interface TreeEntry {
  path?: string
  type?: string
  sha?: string
}

const CONCURRENCY = 6

/**
 * GitHub's own archive endpoint (codeload.github.com) can't be fetched
 * cross-origin at all (see Epic 5's backup notes), so cloud backup can't
 * reuse it. Instead this rebuilds the archive from GitHub's git data API
 * (api.github.com, which is properly CORS-enabled): the full recursive file
 * tree, then every individual file's contents, zipped client-side.
 */
export async function buildRepoZip(
  token: string,
  owner: string,
  repo: string,
  branch: string,
  onProgress?: (progress: ArchiveProgress) => void
): Promise<Uint8Array> {
  const octokit = createOctokit(token)

  const { data: tree } = await octokit.rest.git.getTree({
    owner,
    repo,
    tree_sha: branch,
    recursive: "true",
  })

  if (tree.truncated) {
    throw new Error(
      "This repo has too many files for Roost to back up this way — GitHub truncated the file listing."
    )
  }

  const files = (tree.tree as TreeEntry[]).filter(
    (entry): entry is Required<TreeEntry> => entry.type === "blob" && Boolean(entry.path) && Boolean(entry.sha)
  )

  const zipInput: Record<string, Uint8Array> = {}
  let completed = 0
  let nextIndex = 0

  async function worker() {
    while (nextIndex < files.length) {
      const entry = files[nextIndex++]
      const { data: blob } = await octokit.rest.git.getBlob({ owner, repo, file_sha: entry.sha })
      zipInput[entry.path] = base64ToBytes(blob.content)
      completed++
      onProgress?.({ completed, total: files.length })
    }
  }

  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, files.length) }, worker))

  return new Promise((resolve, reject) => {
    zip(zipInput, { level: 6 }, (err, data) => {
      if (err) reject(err)
      else resolve(data)
    })
  })
}

function base64ToBytes(base64: string): Uint8Array {
  const binary = atob(base64.replace(/\n/g, ""))
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
  return bytes
}
