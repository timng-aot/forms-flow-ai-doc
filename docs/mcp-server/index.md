---
title: Work with formsflow.ai from an AI assistant
sidebar_label: Overview
sidebar_position: 1
description: How the formsflow.ai MCP server lets an AI assistant find, build and publish forms and review submissions, using your own permissions.
actions: []
---

# Work with formsflow.ai from an AI assistant

Building a form, checking who can use it and reading what people submitted usually means moving between several screens in formsflow.ai. The formsflow MCP server lets you do this work by asking an AI assistant, such as Claude or Cursor, in plain language. You can ask it to find a form, draft a new one from a description, set who can submit it, and summarize the submissions it has collected.

The assistant works as you. Each tool uses your own formsflow permissions, and the forms, workflows and submissions it changes are the same ones you see in the formsflow web app.

## How it works

MCP (Model Context Protocol) is an open standard that lets an AI assistant use tools from other services. The formsflow MCP server offers tools for forms, form permissions, workflows and submissions. You add the server to your assistant once and sign in with your formsflow account. After that, when you ask for something, the assistant picks the tool it needs and calls it for you.

Each tool checks your permissions before it runs, and formsflow checks them again. If you don't have the permission a tool needs, the request is refused.

Four ideas run through these pages:

- Workflows: every form uses a workflow. A form the assistant creates gets its own low-code workflow unless you name an existing one, and you can attach a shared workflow your organization already has.
- Form permissions: each form has three settings, and each one holds roles. They are **Who Can View/Edit This Form**, **Who Can Create Submissions** and **Who Can View Submissions**. The assistant can read and change them. An empty setting means everyone in that group: every designer, every registered user or every reviewer.
- System fields: a form's full definition includes its fields, layout and settings, including hidden fields such as the submitter's name and email. When the assistant reads submissions, it gets hidden fields too.
- Previews: assistants that support MCP Apps show a form preview inside the chat. Other assistants get the form as text and, when the form has one, a share link.

## Who does what

- Self-hosted administrators run the MCP server against their own formsflow environment and give users its address. On formsflow.ai SaaS, AOT runs the MCP server for you.
- Form designers find, read, create, change, publish and unpublish forms, set who can use them, and attach shared workflows.
- Reviewers and submitters list, read and summarize submissions. Listing, reading and summarizing don't always cover the same submissions. See [Review and summarize submissions](./review-and-summarize-submissions.md).

Which tools you can use depends on your permissions. The [reference](./reference.md) page lists the permission each action needs.

## What you need

- A formsflow account. Any signed-in user can connect; each tool then checks your own permissions.
- An AI assistant that supports remote MCP servers. These pages give steps for Claude (web and desktop) and Cursor.
- The MCP server address. On formsflow.ai SaaS, AOT runs the MCP server. On a self-hosted installation, your administrator gives you the address.
- Edition: all plans, including the free plan.
- Self-hosted installations need formsflow 8.4 or later with Keycloak.

## Known limits

- Each person can make up to 30 requests a minute to the MCP server by default. Every message the assistant sends to the server counts, including signing in.
- A restart or update of the MCP server can sign everyone out. Connect again when that happens.
- Publishing from the assistant deploys the form's saved workflow only for BPMN workflows. Publish forms that use low-code workflows from the formsflow web app.
- Changing a form's permissions or workflow from the assistant takes effect straight away, with no confirmation. Permission changes also have no undo or history.
- Date filters on submission lists don't work in 8.4. Filter by status or submitter instead.
- Summaries cover one page of submissions at a time, up to 200.
- The MCP server records your username, IP address and organization with each request.

## Next steps

- [Run the MCP server against your own formsflow environment](./run-the-mcp-server-yourself.md) (self-hosted administrators)
- [Connect an AI assistant to formsflow](./connect-an-ai-assistant.md)
- [Find, read and preview forms](./find-read-and-preview-forms.md)
- [Create, change and publish a form](./create-change-and-publish-forms.md)
- [Control who can use a form](./control-who-can-use-a-form.md)
- [Attach a shared workflow to a form](./attach-a-shared-workflow.md)
- [Review and summarize submissions](./review-and-summarize-submissions.md)
