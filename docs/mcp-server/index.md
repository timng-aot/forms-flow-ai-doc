---
title: Use formsflow.ai from an AI assistant (MCP server)
sidebar_label: Overview
sidebar_position: 1
description: How the formsflow.ai MCP server lets an AI assistant find, build, publish and review forms for you, using your own permissions.
actions: []
---

# Use formsflow.ai from an AI assistant

The formsflow.ai MCP server lets you work on forms and their submissions from an AI assistant such as Claude or Cursor, without opening formsflow. You describe what you want in the chat: "find the vehicle permit form", "add a phone number field", "summarize the applications so far". The assistant does the work in formsflow for you.

Designers can build a form, change it, publish it, attach a shared workflow and decide who can use it. Reviewers and submitters can find submissions, read their answers and get a summary of a form's results. Once a form is published, its submissions start the form's workflow as they do from the web app.

## How it works

MCP (Model Context Protocol) is an open standard that lets an AI assistant use tools from other services. The formsflow MCP server offers a set of tools: list forms, create a form, publish a form, list submissions, and so on. Your assistant picks the tool that matches your request and runs it.

- You sign in as yourself. When you connect your assistant, you sign in to formsflow in your browser. Every tool then runs as you.
- Your permissions apply. Each tool checks your permissions before it runs, and formsflow checks them again. The assistant can act only within your permissions, and sees only the forms and submissions you're allowed to see.
- The MCP server returns data. Your assistant turns it into a reply, a summary or a chart.
- Previews depend on your assistant. Assistants that support MCP Apps show form previews inside the chat. Other assistants get text and a link.

## Who does what

| Who | What they do |
| --- | --- |
| Self-hosted administrator | Runs the MCP server against their own formsflow environment. On formsflow.ai SaaS, the hosted MCP server is already running. |
| Anyone with a formsflow account | Connects an AI assistant and signs in. |
| Form designers | Find, read, preview, create, change, publish and unpublish forms; attach shared workflows; set who can use a form. |
| Reviewers and submitters | List submissions, read a submission's answers and summarize a form's submissions. Submitters see only their own submissions. |

The [reference](./reference.md) lists the exact permission for each action.

## What you need

- Edition: all plans, including free.
- On SaaS: the hosted MCP server at `https://mcp.formsflow.cloud`.
- Self-hosted: formsflow 8.4 or later with Keycloak, and an MCP server your administrator runs.
- An AI assistant that supports remote MCP servers. This guide has steps for Claude (web and desktop) and Cursor.
- For creating forms: the AI service set up in your formsflow environment.

## Things to know

- Each person can send up to 30 requests a minute.
- Creating a form with AI counts against a daily per-user AI quota.
- Changes made through the assistant apply straight away. Attaching a workflow has no confirmation step. Setting permissions has no confirmation step, no undo and no history.
- Submission answers come back exactly as they were entered, with nothing hidden. Whatever the assistant reads is sent to your AI assistant's service.
- The MCP server records your username, IP address and organization for each request. There's no audit trail of the tools you run.
- If the MCP server restarts, you may have to sign in again.
- A form preview in the chat shows how the form looks; you can't fill it in.

## Next steps

- [Run the MCP server in your own environment](./run-the-mcp-server-yourself.md) (self-hosted administrators only)
- [Connect an AI assistant to formsflow](./connect-an-ai-assistant.md)
- [Find, read and preview forms](./find-and-preview-forms.md)
- [Create, change and publish a form](./create-and-publish-forms.md)
- [Attach a shared workflow to a form](./attach-a-shared-workflow.md)
- [Control who can use a form](./control-who-can-use-a-form.md)
- [Review and summarize submissions](./review-submissions.md)
