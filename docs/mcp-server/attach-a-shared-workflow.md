---
title: Attach a shared workflow to a form
sidebar_label: Attach a shared workflow
sidebar_position: 60
description: Browse your organization's shared formsflow.ai workflows from your AI assistant and attach one to a form instead of building a new one.
actions: [mcp.list-workflows, mcp.attach-workflow]
---

# Attach a shared workflow to a form

Your organization may already have a workflow that does what a form needs, such as an approval process. From your AI assistant you can browse the shared workflows in formsflow.ai and attach one to a form, so the form uses that workflow instead of one built for that form.

## Before you start

- To attach a workflow: **Design › Manage forms & flows you create and that are shared with you**
- To browse shared workflows: **Design › Manage advance flows (BPMNs + SubFlows + Decision Tables)**
- [Connect an AI assistant to formsflow](./connect-an-ai-assistant.md), and [find the form](./find-read-and-preview-forms.md) you want to attach the workflow to.

## Browse shared workflows

1. Ask your assistant to list your organization's shared workflows. For example: "List the shared formsflow workflows I can attach to a form."
2. Note the key of the workflow you want.

The list shows shared BPMN subflows, and can include low-code workflows. It includes both draft and published workflows.

## Attach a workflow to a form

:::warning
Attaching replaces the workflow the form uses straight away, with no confirmation, even when the form is published.
:::

1. Check whether the form is published. If it is, decide whether to change its workflow now.
2. Ask the assistant to attach the workflow by its key. For example: "Attach the workflow with key `travel-approval` to the Travel Request form."

## Things to know

- Attaching doesn't deploy the workflow.
- The assistant accepts any BPMN or low-code workflow by its key, including drafts and workflows that belong to other forms. Check the key before you attach.
- Decision tables are never listed and can't be attached, because they can't be a form's workflow.
- Without **Design › Manage advance flows (BPMNs + SubFlows + Decision Tables)**, the request to list workflows is refused. Ask your administrator for that permission, or ask someone who has it for the workflow's key.

## Next step

[Review and summarize submissions](./review-and-summarize-submissions.md) once the form is collecting them.
