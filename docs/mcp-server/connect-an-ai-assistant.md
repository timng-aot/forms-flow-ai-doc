---
title: Connect an AI assistant to formsflow.ai
sidebar_label: Connect an AI assistant
sidebar_position: 20
description: Add the formsflow.ai MCP server to Claude or Cursor and sign in, so your assistant can work with your forms and submissions.
actions: [mcp.connect]
---

# Connect an AI assistant to formsflow.ai

Connect your AI assistant to the formsflow.ai MCP server once, and you can then ask it to find forms, build them and review submissions in plain language. The assistant works as you: each tool uses your own formsflow permissions.

## Before you start

- Permission: any signed-in formsflow user. Each tool then checks your own permissions.
- Edition: all plans, including the free plan.
- The MCP server address:
  - formsflow.ai SaaS: `https://mcp.formsflow.cloud`
  - Self-hosted: the HTTPS address your administrator gives you. If there isn't one yet, your administrator needs to [run the MCP server](./run-the-mcp-server-yourself.md) first.
- Enter the address exactly as given, with nothing added after it. The server address itself is the MCP endpoint.
- An AI assistant that can connect to a remote MCP server. This page covers Claude (web and desktop) and Cursor.

## Connect Claude (web or desktop)

1. In Claude, open your settings and go to the connectors section.
2. Add a custom connector.
3. Enter a name, for example `formsflow`, and the MCP server address, for example `https://mcp.formsflow.cloud`.
4. Save the connector.
5. Connect the new connector. A browser window opens at the formsflow sign-in page.
6. Sign in with your formsflow account.
7. If you see a screen asking you to allow access, allow it. Whether it appears depends on how the MCP server and your formsflow sign-in are set up.

## Connect Cursor

1. In Cursor, open the MCP section of the settings.
2. Add a new MCP server. Cursor opens its MCP configuration file.
3. Add the formsflow server with your MCP server address. For formsflow.ai SaaS:

   ```json
   {
     "mcpServers": {
       "formsflow": {
         "url": "https://mcp.formsflow.cloud"
       }
     }
   }
   ```

4. Save the file.
5. Sign in with your formsflow account in the browser window that opens.
6. If you see a screen asking you to allow access, allow it.

## Check that it worked

Ask your assistant: "List my formsflow forms." It returns the forms your roles let you see.

## Things to know

- Each tool checks your permissions before it runs, and formsflow checks them again. If a request is refused, ask your administrator for the permission listed on the [reference](./reference.md) page.
- You can make up to 30 requests a minute by default. Your administrator can change this. Every message the assistant sends to the server counts, not only each action, and signing in counts too.
- Over the limit, your requests are refused for up to a minute. Wait a minute, then ask again.
- When your session ends, or after the MCP server restarts or is updated, you may be signed out. Connect again from your assistant's connector or MCP settings and sign in.
- Assistants that support MCP Apps show form previews inside the chat. Other assistants get the form as text, and a share link when the form has one.
- The MCP server records your username, IP address and organization with each request.

## Next step

[Find, read and preview forms](./find-read-and-preview-forms.md). If you fill in or review forms, go to [Review and summarize submissions](./review-and-summarize-submissions.md).
