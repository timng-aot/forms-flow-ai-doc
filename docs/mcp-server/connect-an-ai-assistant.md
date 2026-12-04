---
title: Connect an AI assistant to formsflow.ai
sidebar_label: Connect an AI assistant
sidebar_position: 20
description: Add the formsflow.ai MCP server to Claude or Cursor and sign in, so your assistant can work with your forms and submissions.
actions: [mcp.connect]
---

# Connect an AI assistant to formsflow.ai

Connect your AI assistant to the formsflow.ai MCP server once, and you can then ask it to find forms, build them and review submissions in plain language. The assistant works as you: it can do only what your formsflow permissions allow.

## Before you start

- Permission: any signed-in formsflow user. Each tool then checks your own permissions.
- A formsflow account you can sign in with.
- The MCP server address:
  - formsflow.ai SaaS: `https://mcp.formsflow.cloud`
  - Self-hosted: the HTTPS address your administrator gives you. If there isn't one yet, your administrator needs to [run the MCP server](./run-the-mcp-server-yourself.md) first.
- An AI assistant that supports remote MCP servers. The steps below cover Claude (web and desktop) and Cursor.

## Connect Claude (web or desktop)

1. In Claude, open your settings and go to the connectors section.
2. Add a custom connector.
3. Enter a name, for example `formsflow`, and the MCP server address.
4. Save the connector.
5. Connect the new connector. A browser window opens at the formsflow sign-in page.
6. Sign in with your formsflow account and allow access.

## Connect Cursor

1. In Cursor, open the MCP section of Cursor's settings.
2. Add a new MCP server. Cursor opens its MCP configuration file.
3. Add the formsflow server, using your MCP server address:

   ```json
   {
     "mcpServers": {
       "formsflow": {
         "url": "https://mcp.formsflow.cloud"
       }
     }
   }
   ```

4. Save the file. Cursor shows the formsflow server in its MCP list and asks you to sign in.
5. Sign in with your formsflow account in the browser window that opens, and allow access.

## Check that it worked

Ask your assistant: "List my formsflow forms." It returns the forms your account can see. If you have no form permissions, ask instead for your submissions.

## Things to know

- Each tool checks your permissions before it runs, and formsflow checks them again. If you're refused, ask your administrator for the permission named on the [reference](./reference.md) page.
- You can send up to 30 requests a minute.
- When your sign-in session ends, reconnect from your assistant's connector or MCP settings and sign in again. This can also happen after the MCP server restarts or is updated.
- Assistants that support MCP Apps show form previews inside the chat. Other assistants show text and a link.
- The MCP server records your username, IP address and organization for each request.

## Next step

[Find, read and preview forms](./find-and-preview-forms.md), or go straight to [reviewing submissions](./review-submissions.md) if you fill in or review forms.
