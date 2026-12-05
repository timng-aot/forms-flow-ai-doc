---
title: Run the MCP server against your own formsflow.ai environment
sidebar_label: Run the MCP server yourself
sidebar_position: 10
description: Set up the formsflow.ai MCP server for a self-hosted installation so people in your organization can connect their AI assistants.
actions: [mcp.self-host]
---

# Run the MCP server against your own formsflow.ai environment

On a self-hosted formsflow.ai installation, you run the MCP server yourself so people in your organization can connect their AI assistants to your formsflow environment. When you're done, you have an HTTPS address to give them. On formsflow.ai SaaS you don't need this page: AOT runs the MCP server.

## Before you start

- Permission: n/a (infrastructure access). You need access to the servers and configuration of your installation.
- Deployment: self-hosted (private cloud or on-premises).
- formsflow 8.4 or later, with Keycloak. Role checks need Keycloak.
- A public HTTPS address for the MCP server.
- The setup steps for your environment. They aren't published; [contact us](https://formsflow.ai/about-us/#contact-us) for them.

## Set up the server

1. Use the official image, `formsflow/forms-flow-mcp-ee`, at version 8.4 or later.
2. Run a single instance. The server keeps sign-in state inside itself, so it can't be spread across several instances.
3. Give the server its public HTTPS address.
4. Set `MCP_TOKEN_AUDIENCE` to the Keycloak client IDs whose tokens the server should accept.
5. Change the Form.io root password and the OIDC client secret from their published default values.
6. Set `MCP_CORS_ALLOWED_ORIGINS` to the origins you want to allow. By default, the server accepts any origin.
7. Optional: set `MCP_RATE_LIMIT_PER_MINUTE` to change how many requests each person can make in a minute. The default is 30.
8. Set `MCP_ENV=production`. In production mode the server refuses to start if the Form.io root password or the OIDC client secret still has a published default value, or if `MCP_TOKEN_AUDIENCE` isn't set.
9. Start the server.
10. Give people in your organization the server's HTTPS address so they can [connect their AI assistant](./connect-an-ai-assistant.md).

## If you use the full-stack Docker Compose file

The full-stack Docker Compose file needs changes before the MCP server works fully:

1. Add `MCP_ENV` and `MCP_TOKEN_AUDIENCE` to the MCP container's environment, and `MCP_RATE_LIMIT_PER_MINUTE` and `MCP_CORS_ALLOWED_ORIGINS` if you set them. The file doesn't pass them.
2. Add `GRAPHQL_API_URL` to the MCP container's environment, set to an address of the data layer that the container can reach. The file doesn't pass it to the MCP container, so submission summaries fail until you add it.

## Check that it worked

- With `MCP_ENV=production`, the server starts. If it refuses to start, check the Form.io root password, the OIDC client secret and `MCP_TOKEN_AUDIENCE`.
- Connect an AI assistant to the server's address and ask it to list your forms. See [Connect an AI assistant to formsflow](./connect-an-ai-assistant.md).
- Ask the assistant to summarize a form's submissions. If that fails while listing forms works, check `GRAPHQL_API_URL`.

## Things to know

- A restart or update can sign everyone out. People then connect again from their assistant. Plan restarts and updates with that in mind.
- People's browsers need internet access to show form previews.
- People connect with their browser. They may see a screen asking them to allow access. The MCP server shows it when it's set to ask for consent. Asking for consent is on by default and off in the full-stack Docker setup. Keycloak may also ask.

### What the server logs

- Each request: the username, the client IP address and the organization.
- Passwords and tokens are removed from the logs. Personal data isn't.
- Many actions also write a log line with the username and what changed, for example permission changes, workflow attachments and summaries.
- Publishing, unpublishing and editing a form aren't logged beyond the request itself.
- There's no separate audit log.

## Next step

[Connect an AI assistant to formsflow](./connect-an-ai-assistant.md)
