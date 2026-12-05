---
title: Review and summarize submissions
sidebar_label: Review and summarize submissions
sidebar_position: 70
description: Ask your AI assistant to list a formsflow.ai form's submissions, read their answers, and turn them into counts and a report.
actions: [mcp.list-submissions, mcp.view-submission, mcp.analyze-submissions]
---

# Review and summarize submissions

Each submission to a formsflow.ai form holds the answers someone gave. From your AI assistant you can find submissions by form, status or submitter, read their answers, and turn a form's submissions into counts and a report you can share.

## Before you start

- Permission: **Submit › View their own past submissions**
- [Connect an AI assistant to formsflow](./connect-an-ai-assistant.md).
- To summarize a form's submissions, [find the form](./find-read-and-preview-forms.md) first.

## Find submissions

1. Ask your assistant for a form's submissions. For example: "List the submissions to the Travel Request form."
2. To narrow the list, filter by status or submitter. For example: "Show submissions to the Travel Request form from jsmith."

Filtering by date doesn't work in formsflow 8.4: the request fails. Filter by status or submitter instead.

## Read a submission's answers

:::warning
Answers come back in full, including hidden fields. Everything you read this way goes into your conversation with the assistant.
:::

1. Ask for a submission from the list. For example: "Show me the answers in the most recent submission."
2. To see it as the filled-in form, ask the assistant to preview the submission.

## Summarize a form's submissions

:::warning
A summary returns every field, including hidden ones such as the submitter's name and email. That data goes into your conversation with the assistant, and into any report you share from it.
:::

1. Ask for a summary of one form. For example: "Summarize the submissions to the Travel Request form, with counts by destination."
2. Check how many submissions the summary covers. Each request covers one page, newest first: 50 by default and up to 200.
3. On a busy form, ask for a bigger page or the next page. For example: "Include the next 200 submissions."
4. Ask the assistant to turn the results into a report or chart.

## Check that it worked

- A list request returns the submissions you can see, with their status.
- A read request returns the answers, or the filled-in form.
- A summary returns counts for the page of submissions it covered.

## Things to know

- Which submissions you can list depends on your roles. Without **Tasks › View tasks** or **Tasks › Work on tasks (assign to themselves + complete tasks)**, you see only your own submissions. Reviewers see the submissions they're authorized for.
- Designer permissions alone aren't enough to list submissions; the request is refused.
- Which submissions you can read also depends on your role, not on the form's **Who Can View Submissions** setting. Reviewers can read any submission; submitters can read only their own.
- The filled-in form preview also needs permission to view or edit the form itself, so most reviewers and submitters can read the answers but can't see the filled-in form.
- Summaries work on one form at a time, with live data. Counts and charts cover only the page you asked for.
- Which submissions a summary covers comes from the form's **Who Can View Submissions** setting. A submitter who is on that setting, or who summarizes a form whose setting is open to everyone, sees everyone's submissions. A submitter who isn't on it sees none.

## Next step

To change who can see a form's submissions, [control who can use a form](./control-who-can-use-a-form.md).
