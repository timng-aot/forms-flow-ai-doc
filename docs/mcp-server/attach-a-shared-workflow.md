---
title: Attach a shared workflow to a form from an AI assistant
sidebar_label: Attach a shared workflow
sidebar_position: 50
description: Browse your organization's shared formsflow.ai subflows and decision tables from an AI assistant, and attach one to a form instead of building a new workflow.
actions: [mcp.list-workflows, mcp.attach-workflow]
---

# Attach a shared workflow to a form from an AI assistant

Reuse a workflow your organization already has instead of building one for each form. Your assistant can show you the shared subflows and decision tables in formsflow.ai, and attach one to a form so that it runs the form's process.

## Before you start

- Permission to browse shared workflows: **Design › Manage advance flows (BPMNs + SubFlows + Decision Tables)**
- Permission to attach a workflow to a form: **Design › Manage forms & flows you create and that are shared with you**
- To choose a workflow from the list, you need both permissions.
- Your assistant is connected to formsflow. See [Connect an AI assistant to formsflow](./connect-an-ai-assistant.md).

## Browse shared workflows

1. Ask your assistant for the shared workflows, for example: "List our shared formsflow subflows and decision tables."
2. Look through the list for the workflow you want, and note its name.

The assistant uses the `list_workflows` tool. The list shows your organization's shared subflows and decision tables only, not the workflows built inside individual forms.

## Attach a workflow to a form

:::warning
Attaching replaces the workflow the form uses straight away, even if the form is published, and there's no confirmation step. If the form is live, check with the people who rely on its process before you attach a different workflow.
:::

1. Ask the assistant to attach the workflow, naming both the form and the workflow, for example: "Attach the Permit Approval subflow to the Vehicle Permit form."
2. If your assistant asks you to approve the `attach_workflow` tool, check the form and workflow names, then approve.

## Check that it worked

The assistant's reply names the form and the workflow now attached to it.

## Things to know

- If you don't have **Design › Manage advance flows (BPMNs + SubFlows + Decision Tables)**, formsflow refuses the request to list shared workflows, even if you can manage forms. Ask your administrator to add the permission to one of your roles.

## Next step

[Control who can use a form](./control-who-can-use-a-form.md).
