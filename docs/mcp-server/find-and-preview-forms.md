---
title: Find, read and preview forms from an AI assistant
sidebar_label: Find, read and preview forms
sidebar_position: 30
description: Ask your AI assistant to find a formsflow.ai form, read its fields and settings, and show how it looks to the people who fill it in.
actions: [mcp.list-forms, mcp.get-form, mcp.preview-form]
---

# Find, read and preview forms from an AI assistant

Find the form you want to work on without opening formsflow.ai, then let your assistant read it and show you how it looks. Once the assistant has read a form's fields, layout and settings, it can explain the form to you or change it.

## Before you start

- Your assistant is connected to formsflow. See [Connect an AI assistant to formsflow](./connect-an-ai-assistant.md).
- Permission to find forms, any one of:
  - **Design › View forms & flows**
  - **Design › Manage forms & flows you create and that are shared with you**
  - **Submit › Manage submissions (create, save drafts, resubmit)**
  - **Submit › View their own past submissions**
- Permission to read or preview a form, any one of:
  - **Design › View forms & flows**
  - **Design › Manage forms & flows you create and that are shared with you**

## Find a form

1. Ask your assistant for the form by name or topic, for example: "Find the formsflow forms about vehicle permits."
2. To narrow the list, say whether you want published or unpublished forms, for example: "Show only unpublished forms."
3. If there are many results, ask for the next page.

The assistant uses the `list_forms` tool. It works like searching for forms in the web app.

## Read a form's definition

1. Name the form you found, and ask the assistant to read it, for example: "Read the Vehicle Permit form and list its required fields."
2. Ask follow-up questions about the form, for example which fields are hidden or what a field's settings are.

The assistant uses the `get_form_json` tool, which returns the form's fields, layout and settings.

## Preview a form

1. Ask the assistant to preview the form, for example: "Preview the Vehicle Permit form."
2. Look at the preview in the chat. If your assistant supports MCP Apps, the form appears inside the chat. Otherwise, the assistant gives you a text description and a link.

The assistant uses the `preview_form` tool.

## Check that it worked

- Finding forms: the assistant lists form names you recognize from the web app.
- Reading a form: the assistant describes the form's fields and settings.
- Previewing: you see the form as the people who fill it in see it, or a link to it.

## Things to know

- You see only the forms your roles let you see. formsflow filters the list for you.
- Reading and previewing a form need a designer permission. If you have only submitter or reviewer permissions, the request is refused. Ask your administrator for **Design › View forms & flows** if you need it.
- You can preview only forms you're allowed to view or edit, as set by the form's **Who Can View/Edit This Form** setting.
- The preview shows how the form looks. You can't fill it in or submit it from the chat.

## Next step

[Create, change and publish a form](./create-and-publish-forms.md).
