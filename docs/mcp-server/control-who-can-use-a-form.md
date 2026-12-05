---
title: Control who can use a form
sidebar_label: Control who can use a form
sidebar_position: 50
description: Ask your AI assistant who can edit, submit and see submissions for a formsflow.ai form, and change those roles.
actions: [mcp.view-form-permissions, mcp.set-form-permissions]
---

# Control who can use a form

Each formsflow.ai form decides who can edit it, who can submit it and who can see its submissions. From your AI assistant you can check these settings and change them, so the right people can start the form's workflow and review what comes in.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- You need to be on the form's **Who Can View/Edit This Form** setting.
- [Find the form](./find-read-and-preview-forms.md), or [create it](./create-change-and-publish-forms.md).

The three settings are the same ones you see in the formsflow web app. Each holds roles:

- **Who Can View/Edit This Form**: which designers can view and edit the form.
- **Who Can Create Submissions**: who can submit the form.
- **Who Can View Submissions**: which reviewers can see its submissions.

## See who can use a form

1. Ask your assistant for the form's permissions. For example: "Who can edit, submit and see submissions for the Travel Request form?"
2. Read the roles listed for each setting.

Do this before you change anything, so you know what you're replacing.

## Change who can use a form

:::warning
Changes take effect straight away, with no confirmation, undo or history. An empty role list opens that setting to everyone: every designer can view and edit the form, every registered user can submit it, or every reviewer can see its submissions. Changing a setting can also remove the web app's **Submitter** choice and its owner-only choice on that setting.
:::

1. Tell the assistant the roles you want for each setting you're changing. For example: "On the Travel Request form, let the employee role submit it and the finance-reviewer role see its submissions."
2. Name the roles for every setting you change. Don't leave a setting empty unless you mean to open it to everyone.
3. Ask for the form's permissions again to check the result.

## Check that it worked

When you ask for the form's permissions, each setting lists the roles you gave it.

## Things to know

- You can change one or more settings in one request.
- The assistant can't limit a setting to the form's owner or set **Submitter**. Use the formsflow web app for those.
- You can't turn on offline submissions for a form this way.
- If you have the permission but aren't on the form's **Who Can View/Edit This Form** setting, formsflow refuses the request. Ask someone who can edit the form to add one of your roles to that setting.

## Next step

[Attach a shared workflow to a form](./attach-a-shared-workflow.md).
