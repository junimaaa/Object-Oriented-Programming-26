# Evaluator Agent Prompt

Review the Developer Agent's changes against the development document and UML notes.

Check:

- Does the feature work as requested?
- Does each class still have one main responsibility?
- Is the game logic independent from the renderer?
- Are invalid movements prevented?
- Does the change preserve restart and new-board behavior?
- Are tests missing?

Return:

- Requirements satisfied
- Problems found
- Recommended revisions
- Approval status: Approved or Needs Revision
