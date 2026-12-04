---
title: Run the MCP server in your own environment
sidebar_label: Run the MCP server yourself
sidebar_position: 10
description: Check what a self-hosted formsflow.ai environment needs to run its own MCP server, so people can connect AI assistants to it.
actions: [mcp.self-host]
---

# Run the MCP server in your own environment

On a self-hosted or private-cloud formsflow.ai installation, you run your own MCP server so that people in your organization can connect AI assistants to your formsflow environment. When you're done, you have an HTTPS address to give them.

If you use formsflow.ai SaaS, skip this page: the hosted MCP server is already running. Go to [Connect an AI assistant to formsflow](./connect-an-ai-assistant.md).

## Before you start

- Access: server access to your formsflow installation. No formsflow role grants this.
- Deployment: self-hosted (on-premises or private cloud).
- formsflow 8.4 or later, using Keycloak for sign-in.

## Plan and set up the MCP server

1. Check that your formsflow environment runs version 8.4 or later and uses Keycloak. The MCP server's per-tool permission checks need Keycloak.
2. Choose a public HTTPS address for the MCP server. People's AI assistants connect to this address, so it must be reachable from outside your network.
3. Check that people's browsers can reach the internet. Form previews in the chat need it.
4. Contact the formsflow.ai team to plan the setup. There are no published installation steps for the MCP server. The official image is `formsflow/forms-flow-mcp-ee`, built from 8.4.
5. For a production server, set `MCP_ENV=production`.
6. Replace every default secret. With `MCP_ENV=production`, the server won't start with default secrets.
7. Set a token audience. With `MCP_ENV=production`, the server won't start without one.
8. Give people the server's HTTPS address so they can connect their assistants.

## Check that it worked

Connect an AI assistant to your server's address, sign in, and ask it to list your forms. If you see the forms your account can see, the server is working. See [Connect an AI assistant to formsflow](./connect-an-ai-assistant.md).

## Things to know

- The MCP server runs as a single instance. It keeps sign-in state on its own local disk, so you can't run several copies behind a load balancer.
- When the server restarts, people may have to sign in again from their assistants. Plan restarts and let people know.
- The server records the username, client IP address and organization for each request. Personal data in these logs isn't redacted.
- Creating forms with AI also needs the AI service set up in your formsflow environment.

## Next step

[Connect an AI assistant to formsflow](./connect-an-ai-assistant.md).
