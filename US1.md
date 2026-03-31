# US1 - Create a task
**Title:** Feature: Create a new task with details

**Description:**
As a user, I need to be able to create a new task so that I can keep track of what I need to do. A task should include essential details like a title, a description of the work, its priority level, and a due date.

**Acceptance Criteria:**
- [ ] A "Create Task" button or form is accessible from the main dashboard/task list view.
- [ ] The form includes fields for the task Title (required), Description (optional), Priority (required: high/medium/low), and Due Date (optional).
- [ ] Upon saving, the task is successfully added to the user's specific `tasks` collection in Firestore.
- [ ] After creation, the user is redirected to the task list view, and the new task is immediately visible.
- [ ] The form includes validation to ensure the title is not empty before allowing submission.
