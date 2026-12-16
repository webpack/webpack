# GitHub Actions policies

GitHub blocks `pull_request_target` in public repositories unless an applicable
Actions event policy permits it. This prevents PR Quality from starting, as in
[run 49730828125](https://github.com/webpack/webpack/actions/runs/49730828125).

The [PR Quality policy](../.github/actions-policies/pr-quality.json) allows this
event only for `.github/workflows/pr-quality.yml`. It preserves the workflow's
existing checks and its `opened` and `reopened` triggers. The workflow runs the
shared quality action without checking out the pull request's code.

GitHub does not apply this JSON file automatically. Merging it records the reviewed
configuration; a repository administrator must apply the policy in GitHub.

## Apply in GitHub

1. Open **webpack/webpack → Settings → Actions → Policies**.
2. Create a policy named **Allow PR Quality**.
3. Set enforcement to **Active**.
4. Target only `.github/workflows/pr-quality.yml`.
5. Under **Restrict events**, allow `pull_request_target`.
6. Save the policy.

Check existing policies before adding another. If a repository policy already
controls this workflow, update that policy's allowed events instead.

## Apply with the API

From the repository root, use a GitHub CLI session with permission to administer
repository Actions policies:

```sh
gh api --method POST repos/webpack/webpack/actions/policies \
  -H 'X-GitHub-Api-Version: 2026-03-10' \
  --input .github/actions-policies/pr-quality.json
```

Record the returned policy ID. To update an existing repository policy, use `PUT`
with `repos/webpack/webpack/actions/policies/POLICY_ID` instead of creating another.
A `403 Resource not accessible by integration` response means the current
integration cannot administer these policies.

## Verify

Open or reopen a pull request and confirm that PR Quality starts its job instead
of reporting a startup failure. Existing startup failures may refuse a rerun.

Review the workflow and its shared action before expanding this policy's scope.
It permits a privileged event, so the workflow must continue to avoid executing
untrusted pull request code.

References: [workflow execution policies](https://docs.github.com/en/actions/how-tos/administer/control-workflow-execution)
and the [Actions policies API](https://docs.github.com/en/rest/actions/policies#create-a-repository-actions-policy).
