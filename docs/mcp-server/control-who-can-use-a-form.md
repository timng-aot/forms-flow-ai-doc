---
title: Control who can use a form from an AI assistant
sidebar_label: Control who can use a form
sidebar_position: 60
description: Check and change who can edit a formsflow.ai form, submit it and see its submissions, from your AI assistant.
actions: [mcp.view-form-permissions, mcp.set-form-permissions]
---

# Control who can use a form from an AI assistant

Decide who can edit a formsflow.ai form, who can submit it and who can see its submissions. Check the current settings first, then change them from your assistant.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**. You need it even to view a form's permissions.
- Your assistant is connected to formsflow. See [Connect an AI assistant to formsflow](./connect-an-ai-assistant.md).
- Find the form first, or create it. See [Find, read and preview forms](./find-and-preview-forms.md) or [Create, change and publish a form](./create-and-publish-forms.md).

## View who can use a form

1. Ask your assistant for the form's permissions, for example: "Who can edit, submit and see submissions for the Vehicle Permit form?"
2. Read the reply. It lists the roles on each permission layer. These are the same layers as on the form's **Permissions** settings in the web app: **Who Can View/Edit This Form**, **Who Can Create Submissions** and **Who Can View Submissions**.

The assistant uses the `get_form_permissions` tool.

## Change who can use a form

:::warning
Changes apply immediately, with no confirmation, undo or history. If you send an empty list for a layer, every role is removed from that layer, including the roles that can see the form's submissions. View the current permissions first and keep a note of them.
:::

1. Tell the assistant which layer to change and which roles should be on it, for example: "Let the permit-reviewers role see submissions for the Vehicle Permit form."
2. Change one layer at a time. Each request changes one layer.
3. If your assistant asks you to approve the `set_form_permissions` tool, check the form, the layer and the list of roles, then approve.

## Check that it worked

Ask the assistant to show the form's permissions again. The layer you changed lists the new roles.

## Things to know

- If you have only **Design › View forms & flows**, formsflow refuses to show a form's permissions. The refusal message names **View forms & flows** as the missing permission, but the permission you need is **Design › Manage forms & flows you create and that are shared with you**. Ask your administrator to add it to one of your roles.
- You can't turn on offline submissions for a form from your assistant. Do that in the formsflow web app.

## Next step

When the form is published, [review and summarize its submissions](./review-submissions.md).
