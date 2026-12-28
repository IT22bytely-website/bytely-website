# GitHub Projects workflow

Use one project board with a Status field. Add issues to Backlog, then move them through the following stages.

| Stage | Entry rule |
| --- | --- |
| Ready | Acceptance criteria and dependencies are clear. |
| In progress | One owner has started a branch. Limit active work to one issue per owner. |
| In review | Link the pull request and include test evidence. |
| Done | A teammate approved, checks passed and the change merged. |

Use a blocked label and add a comment naming the dependency and next action. Configure Projects to mark closed issues as Done. Use `Closes #123` in a pull request to close its issue on merge.
