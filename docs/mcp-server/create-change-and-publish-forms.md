---
title: Create, change and publish a form from an AI assistant
sidebar_label: Create, change and publish a form
sidebar_position: 40
description: Describe a form to your AI assistant, refine the draft, then publish it in formsflow.ai so people can submit it and start its workflow.
actions: [mcp.create-form, mcp.update-form, mcp.publish-form, mcp.unpublish-form]
---

# Create, change and publish a form from an AI assistant

Describe the form you need and your AI assistant drafts it in formsflow.ai. You refine the draft by describing changes, then publish it so people can submit it and each submission starts the form's workflow. When the form needs changes later, you unpublish it, change it and publish it again.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- Your AI assistant is connected to formsflow. See [Connect an AI assistant to formsflow](./connect-an-ai-assistant.md).
- To change an existing form, find it first. See [Find, read and preview forms](./find-read-and-preview-forms.md).
- Know which roles should edit the form, submit it and see its submissions. The assistant can't look up your organization's roles, so you give it the role names.

## Create a form

When the assistant creates the form, it also sets the form's three permission settings: **Who Can View/Edit This Form**, **Who Can Create Submissions** and **Who Can View Submissions**. It should ask you which roles to use.

:::warning
If the assistant sets some of these settings and leaves one empty, the empty one is open to everyone: every designer can edit the form, every registered user can submit it, or every reviewer can see its submissions. Give roles for all three settings before you let the assistant create the form.
:::

1. Describe the form to your assistant. For example: "Create a formsflow form for leave requests with name, start date, end date and reason."
2. Give the roles for each of the three permission settings.
3. If the form should use an existing workflow, give its name. Otherwise the form gets its own low-code workflow.
4. Let the assistant create the form.

The form is created as a draft. The assistant designs the form itself. formsflow's AI service and AI quota aren't used.

## Change a draft form

Only draft forms can be changed. If the form is published, [unpublish it](#unpublish-a-form) first.

1. Ask your assistant to change the form. For example: "In the Leave request form, make the reason field required and add a field for the manager's email."
2. Review what the assistant says it changed.
3. Preview the form to check the result. See [Find, read and preview forms](./find-read-and-preview-forms.md).

## Publish a form

How you publish depends on the form's workflow:

- BPMN workflow: publish from the assistant. Publishing deploys the form's saved workflow.
- Low-code workflow, including the one a form gets when the assistant creates it: publish from the formsflow web app. If you publish from the assistant, it deploys the default workflow instead of the one built in the form editor's **Flow** tab.

:::warning
Publishing makes the form available for submissions, and each submission starts the form's workflow. Check the form and who can submit it before you publish.
:::

To publish a form that uses a BPMN workflow:

1. Ask your assistant to publish the form. For example: "Publish the Leave request form."

To publish a form that uses a low-code workflow:

1. Open the form in the formsflow web app's form editor.
2. Check its workflow in the **Flow** tab.
3. Publish the form from the form editor.

## Unpublish a form

:::warning
Unpublishing stops new submissions to the form. Existing submissions and tasks are kept.
:::

1. Ask your assistant to unpublish the form. For example: "Unpublish the Leave request form."

The form is a draft again, and you can change it.

## Check that it worked

- Created: the assistant confirms it created the form, and the form appears as a draft when you ask it to list your draft forms.
- Changed: a preview shows your changes.
- Published: the form appears when you ask for published forms, and people with permission to submit it can open it in formsflow.
- Unpublished: the form appears when you ask for draft forms.

## Things to know

- The assistant can change only draft forms. To change a published form, unpublish it, change it, then publish it again.
- To check or change who can use the form after it's created, see [Control who can use a form](./control-who-can-use-a-form.md).

## Next step

[Control who can use a form](./control-who-can-use-a-form.md)
