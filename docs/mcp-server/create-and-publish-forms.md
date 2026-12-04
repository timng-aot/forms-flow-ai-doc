---
title: Create, change and publish a form from an AI assistant
sidebar_label: Create, change and publish a form
sidebar_position: 40
description: Describe a form to your AI assistant to get a formsflow.ai draft, refine it, publish it for submissions, and unpublish it when it needs changes.
actions: [mcp.create-form, mcp.update-form, mcp.publish-form, mcp.unpublish-form]
---

# Create, change and publish a form from an AI assistant

Describe the form you need, or share a file, and your assistant creates a formsflow.ai draft you can refine. When the form is ready, publish it so people can submit it. Each submission then starts the form's workflow.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- Your assistant is connected to formsflow. See [Connect an AI assistant to formsflow](./connect-an-ai-assistant.md).
- To create a form, the AI service must be set up in your formsflow environment. If it isn't, ask your administrator.
- To change an existing form, find it first. See [Find, read and preview forms](./find-and-preview-forms.md).

## Create a form

1. Describe the form to your assistant, for example: "Create a formsflow form for vehicle permit applications with the applicant's name, email, licence plate and permit start date." You can also attach a file and ask the assistant to build the form from it.
2. Check the assistant's reply for the new form's name and fields.
3. Ask for a preview to see how it looks. See [Preview a form](./find-and-preview-forms.md#preview-a-form).

The assistant uses the `create_form_workflow` tool. The form is created as a draft, so nobody can submit it yet.

## Change a draft form

1. Name the form and describe the change, for example: "In the Vehicle Permit form, make the phone number required and add a field for the vehicle make."
2. Read the assistant's reply to check what changed.
3. Repeat until the form is right.

The assistant uses the `update_form` tool. Only draft forms can be changed. To change a published form, unpublish it first (see below), change it, then publish it again.

## Publish a form

:::warning
Publishing makes the form available for submissions straight away, and each new submission starts the form's workflow.
:::

1. Ask the assistant to publish the form, for example: "Publish the Vehicle Permit form."
2. If your assistant asks you to approve the `publish_form` tool, check the form name and approve.

## Unpublish a form

1. Ask the assistant to unpublish the form, for example: "Unpublish the Vehicle Permit form."
2. If your assistant asks you to approve the `unpublish_form` tool, check the form name and approve.

Unpublishing stops new submissions. Existing submissions and their tasks are kept.

## Check that it worked

Ask the assistant to list your published or unpublished forms. A form you just created or unpublished appears as unpublished; a form you just published appears as published.

## Things to know

- Creating a form with AI counts against a daily per-user AI quota.
- If the assistant reports that a form can't be changed because it's published, unpublish it first.

## Next step

[Attach a shared workflow to a form](./attach-a-shared-workflow.md), or [control who can use the form](./control-who-can-use-a-form.md).
