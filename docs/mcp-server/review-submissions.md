---
title: Review and summarize submissions from an AI assistant
sidebar_label: Review and summarize submissions
sidebar_position: 70
description: Ask your AI assistant to find a formsflow.ai form's submissions, read their answers, and turn them into counts and a report you can share.
actions: [mcp.list-submissions, mcp.view-submission, mcp.analyze-submissions]
---

# Review and summarize submissions from an AI assistant

Find the submissions you need, read what people entered, and get a summary of a form's results, all from your assistant. This works for reviewers checking incoming applications and for submitters looking up what they sent to formsflow.ai.

## Before you start

- Permission: **Submit › View their own past submissions**
- Your assistant is connected to formsflow. See [Connect an AI assistant to formsflow](./connect-an-ai-assistant.md).
- To summarize a form's submissions, know which form you want. See [Find, read and preview forms](./find-and-preview-forms.md).

## List a form's submissions

1. Ask your assistant for submissions, naming the form, for example: "List the submissions to the Vehicle Permit form."
2. To narrow the list, add a status or a submitter, for example: "Only the ones with the status New."

The assistant uses the `list_form_submissions` tool.

## Read a submission's answers

:::warning
Answers come back exactly as they were entered, with nothing hidden, and are sent to your AI assistant's service. Ask only for the submissions you need.
:::

1. Pick a submission from the list and ask for its answers, for example: "Show me the answers in the first submission."
2. To see the answers laid out in the form itself, ask for a preview, for example: "Show that submission as the filled-in form."

The assistant uses the `get_submission_data` tool for the answers and the `preview_submission` tool for the filled-in form.

## Summarize a form's submissions

:::warning
A summary reads every field of each submission, including hidden submitter details such as name and email, and sends them to your AI assistant's service. Check your organization's rules on personal data before you share the report.
:::

1. Ask the assistant to summarize one form, for example: "Summarize the submissions to the Vehicle Permit form, with counts by permit type."
2. Ask for a chart or a shareable report if you want one. Your assistant builds the report and its charts from the data formsflow returns.

The assistant uses the `analyze_submissions` tool.

## Check that it worked

- Listing: the assistant returns submissions for the form you named.
- Reading: the assistant shows the submission's answers, or the filled-in form.
- Summarizing: the assistant returns counts or a report based on the form's submissions.

## Things to know

- When you list submissions, what you see depends on your permissions. If you don't have **Tasks › View tasks** or **Tasks › Work on tasks (assign to themselves + complete tasks)**, you see only your own submissions. Reviewers see the submissions they're authorized for.
- Designer permissions alone aren't enough. Without **Submit › View their own past submissions**, the request is refused, even if you can work on tasks. Ask your administrator to add it to one of your roles.
- A summary covers one form at a time and up to 200 submissions per request.
- A summary reads live data at the moment you ask. Ask again to get the latest figures.
