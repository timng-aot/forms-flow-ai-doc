---
title: Find, read and preview forms from an AI assistant
sidebar_label: Find, read and preview forms
sidebar_position: 30
description: Ask your AI assistant to find a formsflow.ai form, read its full definition and show how it looks to the people who fill it in.
actions: [mcp.list-forms, mcp.get-form, mcp.preview-form]
---

# Find, read and preview forms from an AI assistant

Before you change a form or review its submissions, you need to find it and see what's in it. Your AI assistant can search your formsflow.ai forms, read a form's fields, layout and settings, and show you the form as the people who fill it in see it, without you opening formsflow.

## Before you start

- Your AI assistant is connected to formsflow. See [Connect an AI assistant to formsflow](./connect-an-ai-assistant.md).
- Permission to find forms, any one of:
  - **Design › View forms & flows**
  - **Design › Manage forms & flows you create and that are shared with you**
  - **Submit › Manage submissions (create, save drafts, resubmit)**
  - **Submit › View their own past submissions**
- Permission to read a form's definition or preview it, either of:
  - **Design › View forms & flows**
  - **Design › Manage forms & flows you create and that are shared with you**

## Find a form

1. Ask your assistant to list or search your formsflow forms. For example: "Find my formsflow forms with 'leave' in the name."
2. To narrow the list, ask for published forms only or drafts only.
3. If there are many forms, ask for the next page.

The list shows only the forms your roles let you see. formsflow filters it for you.

## Read a form's full definition

1. Ask your assistant to read the form by name. For example: "Read the full definition of the Leave request form and explain its fields."

The assistant gets the form's fields, layout and settings. It can explain them or use them to suggest changes.

Reading a form's definition needs a designer permission. If you only have submitter or reviewer permissions, the request is refused. Ask your administrator for **Design › View forms & flows** if you need it.

## Preview a form

1. Ask your assistant to preview the form. For example: "Preview the Leave request form."

If your assistant supports MCP Apps, the preview appears in the chat. If it doesn't, the assistant shows the form as text, and a share link when the form has one.

You can preview only forms you're allowed to view or edit, as set by the form's **Who Can View/Edit This Form** setting. If the preview is refused, ask the form's owner to add one of your roles to that setting.

## Check that it worked

- Finding forms: the assistant lists form names you recognize from formsflow.
- Reading a definition: the assistant can describe the form's fields and settings.
- Previewing: you see the form's fields laid out as they appear to the person filling it in, either in the chat or as text.

## Things to know

- The preview is for looking only. You can't fill it in or submit it from the chat.
- The share link always points to the form's public page, even when the form is unpublished or doesn't allow anonymous submissions. It only works for people who could open the form there, so check that before you send the link to anyone.

## Next step

[Create, change and publish a form](./create-change-and-publish-forms.md)
