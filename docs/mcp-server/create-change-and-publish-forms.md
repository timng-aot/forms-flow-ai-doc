---
title: Create, change and publish a form
sidebar_label: Create, change and publish a form
sidebar_position: 40
description: Describe a form to your AI assistant to get a formsflow.ai draft, change it in plain language, and publish or unpublish it.
actions: [mcp.create-form, mcp.update-form, mcp.publish-form, mcp.unpublish-form]
---

# Create, change and publish a form

Describe the form you need, and your AI assistant creates a draft in formsflow.ai that you can refine by asking for changes. When the form is ready, publish it so people can submit it. Unpublish it when you need to stop new submissions and change it.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- [Connect an AI assistant to formsflow](./connect-an-ai-assistant.md).
- To change an existing form, [find and read it](./find-read-and-preview-forms.md) first.
- Decide which roles should view and edit the form, submit it, and see its submissions.

## Create a form

:::warning
When the assistant creates a form, it also sets who can view and edit it, who can submit it and who can see its submissions. If you give roles for some of these and leave one empty, that one opens to everyone: every designer, every registered user or every reviewer. Give roles for all three, or say that you want one open to everyone.
:::

1. Describe the form to your assistant. For example: "Create a formsflow form for travel requests with the traveller's name, destination, dates and estimated cost."
2. Tell the assistant which roles can view and edit the form, which can submit it, and which can see its submissions. The assistant should ask you for these. If it doesn't, give them anyway.
3. If the form should use a workflow your organization already has, name that workflow. Otherwise the form gets its own low-code workflow.
4. Check the draft the assistant describes, or [preview it](./find-read-and-preview-forms.md#preview-a-form).

## Change a draft form

Only draft forms can be changed. If the form is published, [unpublish it](#unpublish-a-form) first.

1. Name the form and describe the change. For example: "In the Travel Request form, make the estimated cost field required and add a field for the trip's purpose."
2. Preview the form again to check the change.

## Publish a form

:::warning
Publishing from the assistant deploys the form's saved workflow only when it's a BPMN workflow. For a low-code workflow, including the one a form created by the assistant gets, it deploys the default workflow instead of the low-code workflow built for the form. Publish forms that use low-code workflows from the formsflow web app.
:::

1. Make sure the form uses a BPMN workflow. If it uses a low-code workflow, publish it from the formsflow web app instead.
2. Ask your assistant to publish the form. For example: "Publish the Travel Request form."

Once published, the form is available for submissions.

## Unpublish a form

:::warning
Unpublishing stops new submissions to the form straight away.
:::

1. Ask your assistant to unpublish the form. For example: "Unpublish the Travel Request form."

## Check that it worked

- A new form appears as a draft when you ask the assistant to list your forms, and in the formsflow web app.
- After you publish, the form's publish state is published; after you unpublish, it's back to draft.

## Things to know

- New forms are always created as drafts.
- The assistant designs the form itself. formsflow's own AI service and AI quota aren't used.
- Unpublishing keeps the form's existing submissions and tasks.
- To set or check permissions after the form exists, see [Control who can use a form](./control-who-can-use-a-form.md).

## Next step

[Control who can use a form](./control-who-can-use-a-form.md).
