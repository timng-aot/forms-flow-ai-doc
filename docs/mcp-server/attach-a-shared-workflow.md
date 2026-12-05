---
title: Attach a shared workflow to a form from an AI assistant
sidebar_label: Attach a shared workflow
sidebar_position: 60
description: Find a shared workflow your organization already has and attach it to a formsflow.ai form, by asking your AI assistant.
actions: [mcp.list-workflows, mcp.attach-workflow]
---

# Attach a shared workflow to a form from an AI assistant

Many forms can follow the same process. Instead of building a workflow for each form, you can ask your AI assistant to show your organization's shared workflows in formsflow.ai and attach one to a form. The form then uses that workflow.

## Before you start

- Permission to browse shared workflows: **Design › Manage advance flows (BPMNs + SubFlows + Decision Tables)**
- Permission to attach a workflow: **Design › Manage forms & flows you create and that are shared with you**
- Your AI assistant is connected to formsflow. See [Connect an AI assistant to formsflow](./connect-an-ai-assistant.md).
- The form you want to attach the workflow to. See [Find, read and preview forms](./find-read-and-preview-forms.md).

## Browse shared workflows

1. Ask your assistant to list your organization's shared workflows. For example: "List our shared formsflow subflows."
2. Note the key of the workflow you want.

The list shows your organization's shared BPMN subflows, and can also show low-code ones. It includes both draft and published workflows. Decision tables are never listed, because a decision table can't be a form's workflow.

Without **Design › Manage advance flows (BPMNs + SubFlows + Decision Tables)**, the request is refused, even if you can manage forms. Ask your administrator for that permission, or ask a colleague who has it for the workflow's key.

## Attach a workflow to a form

:::warning
Attaching replaces the workflow the form uses straight away, with no confirmation, even when the form is published. Attaching doesn't deploy the workflow. Check that the workflow you choose is the right one and is ready for use before you attach it to a form people are submitting.
:::

1. Tell your assistant which form and which workflow to use, by the workflow's key. For example: "Attach the workflow with key leave-approval to the Leave request form."
2. Check that the key in the assistant's reply matches the workflow you chose.

## Check that it worked

The assistant confirms the form now uses the workflow key you gave.

## Things to know

- Attaching accepts any BPMN or low-code workflow by its key, including drafts and workflows that belong to other forms, not only the shared workflows in the list. Use a key from the list.
- Decision tables are refused.
- If you give a key that doesn't match an existing workflow, the MCP server doesn't create a new workflow for you, whatever the assistant suggests.
- The formsflow web app has no option to reuse an existing workflow. There, a designer can instead import a `.bpmn` file from **Build › Forms ›** *your form* **› Actions › Import Form**. That replaces the form's own workflow with a copy of the file.

## Next step

[Review and summarize submissions](./review-and-summarize-submissions.md)
