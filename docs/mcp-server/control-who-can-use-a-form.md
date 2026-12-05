---
title: Control who can use a form from an AI assistant
sidebar_label: Control who can use a form
sidebar_position: 50
description: Check and set who can edit a formsflow.ai form, submit it and see its submissions, by asking your AI assistant.
actions: [mcp.view-form-permissions, mcp.set-form-permissions]
---

# Control who can use a form from an AI assistant

Each formsflow.ai form decides who can edit it, who can submit it and who can see its submissions. Your AI assistant can show you these settings and change them. Check them before you publish a form or change a live one, because they decide who can start the form's workflow and who sees the answers.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- To view a form's permissions, you must be on its **Who Can View/Edit This Form** setting.
- Find the form first. See [Find, read and preview forms](./find-read-and-preview-forms.md), or [create a form](./create-change-and-publish-forms.md).
- Know the names of the roles you want to use. The assistant can't look up your organization's roles.

## The three settings

| Setting | What it controls | Empty means |
| --- | --- | --- |
| **Who Can View/Edit This Form** | Which designers can view and edit the form | Depends on how the form was set up: see the warning below |
| **Who Can Create Submissions** | Who can fill in and submit the form | Every registered user can submit it |
| **Who Can View Submissions** | Which reviewers can see its submissions | Every reviewer can see its submissions |

In the formsflow web app, **Who Can View/Edit This Form** has two options: **Only you**, and **Owner and specific roles**.

## View who can use a form

1. Ask your assistant to show the form's permissions. For example: "Who can edit, submit and see submissions for the Leave request form?"
2. Read the roles listed for each of the three settings.

If you have the permission above but aren't on the form's **Who Can View/Edit This Form** setting, the request is refused. The refusal message names roles you may already have. You need a role on that setting. Ask the form's owner to add one of your roles to it.

## Set who can use a form

:::warning
Changes take effect straight away, with no confirmation, undo or history. Note the current settings first, as described in [View who can use a form](#view-who-can-use-a-form), so you can put them back if you need to.
:::

:::warning
Empty role lists open the form up:

- An empty **Who Can Create Submissions** lets every registered user submit the form.
- An empty **Who Can View Submissions** lets every reviewer see its submissions.
- An empty **Who Can View/Edit This Form** keeps the form owner-only only if it was set to **Only you** in the web app. If it was set to **Owner and specific roles**, or the form was created from an AI assistant, every designer can then view and edit the form. This applies even when the web app shows the form as **Only you** because every role was removed from **Owner and specific roles**.

Give at least one role for every setting you change.
:::

:::warning
Changing **Who Can View Submissions** from the assistant removes the web app's **Submitter** choice from that setting.
:::

1. Tell your assistant which form to change and the roles you want for each setting. For example: "For the Leave request form, set Who Can Create Submissions to the Employee role and Who Can View Submissions to the HR reviewer role."
2. Before the assistant makes the change, check that it has the right form and the right roles for each setting.
3. Ask the assistant to show the form's permissions again.

## Check that it worked

When you ask to see the form's permissions again, each setting lists the roles you gave.

## Things to know

- One request can change one setting or several.
- The assistant can't choose **Submitter** for **Who Can View Submissions** or **Only you** for **Who Can View/Edit This Form**. To use either, change the setting in the web app's form settings. To make a form owner-only, choose **Only you** there.
- You can't turn on offline submissions for a form from the assistant.

## Next step

[Attach a shared workflow to a form](./attach-a-shared-workflow.md)
