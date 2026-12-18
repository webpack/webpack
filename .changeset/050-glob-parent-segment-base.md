---
"webpack": patch
---

Match `output.copy` globs as Node.js `fs.globSync` does for a `..` after `**`, for an `ignore` naming a directory above the copied files, and for symlinks to one directory.
