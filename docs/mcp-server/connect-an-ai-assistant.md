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
- The MCP server address. Use it exactly as you're given it:
  - formsflow.ai SaaS: AOT runs the MCP server for you.
  - Self-hosted: the HTTPS address your administrator gives you. If there isn't one yet, your administrator needs to [run the MCP server](./run-the-mcp-server-yourself.md) first.
- An AI assistant that supports remote MCP servers. This page covers Claude (web and desktop) and Cursor.

## Connect Claude (web or desktop)

1. In Claude, open your settings and go to the connectors section.
2. Add a custom connector.
3. Enter a name, for example `formsflow`, and the MCP server address.
4. Save the connector.
5. Connect the new connector. A browser window opens at the formsflow sign-in page.
6. Sign in with your formsflow account.
7. If the MCP server or Keycloak asks you to allow access, allow it.

## Connect Cursor

1. In Cursor, open the MCP section of Cursor's settings.
2. Add a new MCP server. Cursor opens its MCP configuration file.
3. Add the formsflow server with your MCP server address. For example, if the address is `https://mcp.example.com`:

   ```json
   {
     "mcpServers": {
       "formsflow": {
         "url": "https://mcp.example.com"
       }
     }
   }
   ```

4. Save the file.
5. Sign in with your formsflow account in the browser window that opens.
6. If the MCP server or Keycloak asks you to allow access, allow it.

## Check that it worked

Ask your assistant: "List my formsflow forms." It returns the forms your roles let you see. If you only fill in forms, ask instead: "Show my formsflow submissions."

## Things to know

- Each tool checks your permissions before it runs, and formsflow checks them again. If a request is refused, ask your administrator for the permission listed on the [reference](./reference.md) page.
- You can make up to 30 requests a minute by default; your administrator can change this. Every message the assistant sends to the server counts, not only each action. Signing in counts too.
- Over the limit, your requests are refused for up to a minute. Wait a minute, then ask again.
- When your session ends, or after the MCP server restarts or is updated, you may be signed out. Connect again from your assistant's connector or MCP settings and sign in.
- Assistants that support MCP Apps show form previews inside the chat. Other assistants get the form as text, and a share link when the form has one.
- The MCP server records your username, IP address and organization with each request.

## Next step

[Find, read and preview forms](./find-read-and-preview-forms.md), or go straight to [reviewing submissions](./review-and-summarize-submissions.md) if you fill in or review forms.
