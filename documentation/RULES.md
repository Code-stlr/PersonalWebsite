# TSIS #01 Evidence and Agent Handoff

Every agent working in this workspace reads this file and [Handoff.md](Handoff.md) on entry. Read the relevant T1–T8 file in [docs](../docs/), then continue from actual project state. The root AGENTS.md points here so a new agent can find these instructions.

## Save evidence as part of the work

1. Start by reading the relevant record and checking the current chat for any completed evidence-bearing exchange missing from the private AI log. In Codex, use the current chat's history tool and take the exact user message and full final assistant answer. Page through items or increase the text limit if needed. Use the chat and turn IDs to avoid duplicates. Preserve Markdown and line breaks. If the latest answer is still being sent, record its turn ID in the handoff and reconcile it on the next turn. An agent can also save its prepared answer verbatim before sending that same text.
2. Update the affected record when the work happens and before reporting the task complete. Save actual commands and outcomes, commits, file paths, and evidence references. Add a small Markdown entry immediately for a failed attempt that matters to a defect or review. Record pending, failed, and unverified items as such.
3. Save meaningful AI exchanges for planning, implementation, testing, debugging, refactoring, and review. Keep the exact prompt and full user-visible response, the date, tool and model if shown, output used, problems found, changes made, and verification sources. Attribute human feedback and evaluation only when received. Record the tool/model as unknown when unavailable.
4. Keep raw exact transcripts in the local, Git-ignored `AI_Exchanges.md`. Save supporting files with private details in the Git-ignored `private/` directory and link to them from the record when appropriate. Keep credentials, private identifiers, private contact details, and unnecessary third-party information out of evidence. Review the final submission package before sharing it.
5. Update [Handoff.md](Handoff.md) before stopping or switching agents. Record decisions, completed work, what remains, and any transcript or artifact still pending. If chat history is inaccessible, save the available facts and flag the missing exact text rather than reconstructing it.

## What goes where

| Record | Save when |
|---|---|
| [Checkpoints.md](Checkpoints.md) | An instructor checkpoint happens or feedback arrives. Record date, feedback, decisions and changes. |
| [Implementation.md](Implementation.md) | Implementation begins, first usable output exists, or generated files and dependencies are reviewed. |
| [Language_and_Accessibility.md](Language_and_Accessibility.md) | Copy approval, translation corrections, keyboard checks, accessibility checks, or locale screenshots are available. |
| [Testing_and_Defects.md](Testing_and_Defects.md) | A test runs, a peer gives feedback, a defect is reproduced or fixed, or a retest runs. |
| `AI_Exchanges.md` (private local file) | A meaningful AI exchange completes. Reconcile the latest completed turn on the next agent turn if needed. |
| [Repository_and_Code_Review.md](Repository_and_Code_Review.md) | A milestone commit, agent review, or accepted, corrected, or rejected review decision is recorded. |
| [Deployment_and_Launch.md](Deployment_and_Launch.md) | A deployment check runs or a launch artifact exists. |
| [Reflection.md](Reflection.md) | A decision, verification result, limitation, or lesson is worth retaining for the final reflection. |

The agent maintains these records while it works. Instructor feedback, peer feedback, and the student's own evaluation come from the people involved. The agent records them when available.
