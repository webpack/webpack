---
"webpack": patch
---

Give a worker its own entrypoint, and report the name clash, when another module already created a worker of a different script with the same `name`, instead of running both scripts in the first worker.
