---
title: Find, read and preview forms
sidebar_label: Find, read and preview forms
sidebar_position: 30
description: Ask your AI assistant to find a formsflow.ai form, read its fields and settings, and show how it looks to the people who fill it in.
actions: [mcp.list-forms, mcp.get-form, mcp.preview-form]
---

# Find, read and preview forms

With your AI assistant connected to formsflow.ai, you can find the form you want to work on without opening formsflow. The assistant can read the form's fields and settings and show how it looks to the people who fill it in. This is usually the first step before you change a form, its permissions or its workflow.

## Before you start

- [Connect an AI assistant to formsflow](./connect-an-ai-assistant.md).
- Permission to list forms, any one of:
  - **Design › View forms & flows**
  - **Design › Manage forms & flows you create and that are shared with you**
  - **Submit › Manage submissions (create, save drafts, resubmit)**
  - **Submit › View their own past submissions**
- Permission to read a form's definition or preview it, any one of:
  - **Design › View forms & flows**
  - **Design › Manage forms & flows you create and that are shared with you**

## Find a form

1. Ask your assistant to list your forms. For example: "List my formsflow forms."
2. To narrow the list, add a search term or a publish state. For example: "Find published formsflow forms with 'travel' in the name."
3. If the list is long, ask for the next page.

## Read a form's full definition

1. Name the form you want. For example: "Show me the fields in the Travel Request form."
2. Ask follow-up questions about it. For example: "Which fields are required?" or "Which fields are hidden?"

The assistant gets the form's fields, layout and settings, including hidden fields. It uses this to explain the form or to change it for you.

## Preview a form

1. Ask your assistant to preview the form. For example: "Preview the Travel Request form."
2. Look at the preview in the chat. If your assistant supports MCP Apps, the form appears inline. Otherwise you get the form as text and a share link.

:::warning
The share link always points to the form's public page, even when the form isn't published or doesn't allow anonymous submissions. It works only for people who could open the form there. Check the form's state before you send the link to anyone.
:::

3. To let others see the form, share the link only with people who could open the form on its public page.

## Check that it worked

- A list request returns form names that match your search.
- A read request returns the form's fields and settings in the chat.
- A preview shows the form in the chat, or as text with a link.

## Things to know

- The form list shows only the forms your roles let you see. formsflow filters it for you.
- Reading a form's full definition needs a designer permission. People with only submitter or reviewer permissions are refused.
- You can preview only forms you're allowed to view or edit, set by the form's **Who Can View/Edit This Form** setting.
- The preview can't be filled in or submitted from the chat.

## Next step

[Create, change and publish a form](./create-change-and-publish-forms.md), or [control who can use a form](./control-who-can-use-a-form.md).
