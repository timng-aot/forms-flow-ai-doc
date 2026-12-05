---
title: Run the MCP server against your own formsflow.ai environment
sidebar_label: Run the MCP server yourself
sidebar_position: 10
description: Set up the formsflow.ai MCP server for a self-hosted installation so your users can connect their AI assistants to it.
actions: [mcp.self-host]
---

# Run the MCP server against your own formsflow.ai environment

On a self-hosted formsflow.ai installation, you run the MCP server yourself so that your users can connect AI assistants to your formsflow environment. When you're done, the server runs in production mode and your users have an HTTPS address to connect to.

On formsflow.ai SaaS, AOT runs the MCP server and you don't need this page.

## Before you start

- Permission: none in formsflow. You need access to the infrastructure that runs your installation.
- Deployment: self-hosted, in a private cloud or on-premises.
- formsflow 8.4 or later, with Keycloak. The MCP server relies on Keycloak for role checks.
- A public HTTPS address for the MCP server.
- Users' browsers need internet access to show form previews.
- The deployment steps for your environment. Contact AOT for them; they aren't published.

## Set up the MCP server

The official image is `formsflow/forms-flow-mcp-ee`, built from formsflow 8.4.

1. Deploy the image as a single instance. The server keeps sign-in state inside itself, so it can't be spread across several instances.
2. Give the server its public HTTPS address.
3. Change the Form.io root password and the OIDC client secret from their published default values.
4. Set `MCP_TOKEN_AUDIENCE` to the Keycloak client IDs whose tokens the server accepts.
5. Set `MCP_ENV=production`.
6. Optional: set `MCP_RATE_LIMIT_PER_MINUTE` to change how many requests each person can make in a minute. The default is 30.
7. Start the server.

:::warning
Restarting or updating the MCP server can sign everyone out. Plan restarts and updates for a quiet time and tell your users they may need to connect again.
:::

## If you use the full-stack Docker Compose file

The full-stack Docker Compose file needs changes before the MCP server works in production:

1. Add `MCP_ENV` and `MCP_TOKEN_AUDIENCE` to the MCP container's environment, and `MCP_RATE_LIMIT_PER_MINUTE` if you change the rate limit. The file doesn't pass them.
2. Add `GRAPHQL_API_URL` to the MCP container's environment, set to an address of the formsflow data layer that the container can reach on the Docker network. The file doesn't pass it. The server's default doesn't reach the data layer from inside the container, so submission summaries fail until you add it.

## Check that it worked

With `MCP_ENV=production`, the server refuses to start if:

- the Form.io root password or the OIDC client secret still has a published default value, or
- `MCP_TOKEN_AUDIENCE` isn't set.

If it starts, connect an AI assistant to its address and sign in as a test user. Then ask the assistant to list your forms.

## Things to know

- The MCP server logs the username, client IP address and organization for each request. Passwords and tokens are removed from the logs; personal data isn't.
- Many actions also write a log line with the username and what changed, for example permission changes, workflow attachments and summaries.
- There's no separate audit log. Publishing, unpublishing and editing a form aren't logged beyond the request itself.
- Form previews load their theme from an external host, which is why users' browsers need internet access.
- Over the rate limit, a person's requests are refused for up to a minute.

## Next step

Give your users the server's address so they can [connect an AI assistant to formsflow](./connect-an-ai-assistant.md).
