---
title: Work with formsflow.ai from an AI assistant
sidebar_label: Overview
sidebar_position: 1
description: How the formsflow.ai MCP server lets an AI assistant find, build and publish forms and review submissions, using your own permissions.
actions: []
---

# Work with formsflow.ai from an AI assistant

Building a form, setting who can use it and reading what people submitted usually means moving between several screens in formsflow.ai. The formsflow MCP server lets you do this work by asking an AI assistant, such as Claude or Cursor, in plain language. You can ask it to find a form, draft a new one from a description, set who can submit it, publish it so submissions start its workflow, and summarize what came in.

The assistant works as you. Every tool uses your own formsflow permissions, and the forms, workflows and submissions it reads or changes are the ones stored in your formsflow environment.

## How it works

MCP (Model Context Protocol) is an open standard that lets an AI assistant use tools from other services. The formsflow MCP server offers tools for forms, form permissions, workflows and submissions. You add the server to your assistant once and sign in with your formsflow account in the browser. After that, when you ask for something, the assistant picks the tool it needs and calls it for you.

Each tool checks your permissions before it runs, and formsflow checks them again. If you don't have the permission a tool needs, the request is refused.

These ideas run through the pages in this section:

- The assistant designs the form and formsflow stores it. When you ask for a new form, the assistant writes the form and the MCP server saves it in formsflow as a draft. formsflow's own AI service and AI quota aren't used.
- Every form has a workflow. A form the assistant creates gets its own low-code workflow unless you name an existing one. Low-code workflows are built in the form editor's **Flow** tab in the web app. You can also attach a shared workflow your organization already has.
- Each form has three permission settings that hold roles: **Who Can View/Edit This Form**, **Who Can Create Submissions** and **Who Can View Submissions**. The assistant can read and change them. An empty setting usually means everyone in that group, so the pages warn you where that matters.
- Hidden fields are included. The answers in a form's submissions include hidden fields such as the submitter's name and email. When the assistant reads submissions, it gets those fields too, and they go to your AI assistant.
- Assistants that support MCP Apps show a form preview inside the chat. Other assistants get the form as text and, when the form has one, a share link.

## Who does what

- Self-hosted administrators run the MCP server against their own formsflow environment and give people its address. On formsflow.ai SaaS, AOT runs the MCP server for you.
- Form designers find, read, preview, create, change, publish and unpublish forms, set who can use them, and attach shared workflows.
- Reviewers and submitters list, read and summarize submissions. These three tools don't always cover the same submissions. [Review and summarize submissions](./review-and-summarize-submissions.md) explains how.

Which tools you can use depends on the permissions your roles grant. The [reference](./reference.md) page lists the permission each action needs.

## What you need

- A formsflow account. Any signed-in user can connect. Each tool then checks your own permissions.
- An AI assistant that can connect to a remote MCP server. These pages give steps for Claude (web and desktop) and Cursor.
- The MCP server address. On formsflow.ai SaaS it's `https://mcp.formsflow.cloud`. On a self-hosted installation, your administrator gives you the address.
- Edition: all plans, including the free plan.
- Self-hosted installations need formsflow 8.4 or later. See [Run the MCP server against your own formsflow environment](./run-the-mcp-server-yourself.md).

## Known limits

- Each person can make up to 30 requests a minute to the MCP server by default. Every message the assistant sends to the server counts, including signing in. Over the limit, requests are refused for up to a minute.
- A restart or update of the MCP server can sign everyone out. Connect again when that happens.
- Only draft forms can be changed. Unpublish a published form first.
- Publishing from the assistant deploys the form's saved workflow only for BPMN workflows. Publish forms that use low-code workflows from the formsflow web app.
- Changing a form's permissions or workflow from the assistant takes effect straight away, with no confirmation. Permission changes have no undo or history.
- Filtering a submission list by date doesn't work in 8.4. Filter by status or submitter instead.
- Summaries cover one page of submissions at a time: 50 by default, up to 200.
- The MCP server records your username, IP address and organization with each request.

## Next steps

- [Run the MCP server against your own formsflow environment](./run-the-mcp-server-yourself.md) (self-hosted administrators)
- [Connect an AI assistant to formsflow](./connect-an-ai-assistant.md)
- [Find, read and preview forms](./find-read-and-preview-forms.md)
- [Create, change and publish a form](./create-change-and-publish-forms.md)
- [Control who can use a form](./control-who-can-use-a-form.md)
- [Attach a shared workflow to a form](./attach-a-shared-workflow.md)
- [Review and summarize submissions](./review-and-summarize-submissions.md)
