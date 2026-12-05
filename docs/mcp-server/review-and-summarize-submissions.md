---
title: Review and summarize submissions from an AI assistant
sidebar_label: Review and summarize submissions
sidebar_position: 70
description: Ask your AI assistant to list a formsflow.ai form's submissions, read their answers and turn them into counts and a report.
actions: [mcp.list-submissions, mcp.view-submission, mcp.analyze-submissions]
---

# Review and summarize submissions from an AI assistant

Each submission starts the form's workflow and holds the answers someone gave. Your AI assistant can find a form's submissions in formsflow.ai, read what someone submitted, and turn a form's submissions into counts and a report you can share.

## Before you start

- Permission: **Submit › View their own past submissions**
- Your AI assistant is connected to formsflow. See [Connect an AI assistant to formsflow](./connect-an-ai-assistant.md).
- To summarize a form's submissions, find the form first. See [Find, read and preview forms](./find-read-and-preview-forms.md).

Designer permissions alone aren't enough to list or read submissions.

## Which submissions you see

The three tools on this page decide which submissions you see in different ways:

| What you ask for | Which submissions you see |
| --- | --- |
| List submissions | Without **Tasks › View tasks** or **Tasks › Work on tasks (assign to themselves + complete tasks)**: only your own. Reviewers: the submissions they're authorized for. |
| Read a submission | Reviewers: any submission. Submitters: only their own. The form's **Who Can View Submissions** setting isn't used. |
| Summarize submissions | Set by the form's **Who Can View Submissions** setting. If your role is on that setting, or the form is open to all, you see everyone's submissions, even as a submitter. If it lists roles and none of them is yours, you see none. |

## List a form's submissions

1. Ask your assistant to list submissions. For example: "Show submissions to the Leave request form with status Approved."
2. To narrow the list, filter by form, status or submitter.

Filtering by date doesn't work in formsflow 8.4: the request fails. Filter by status or submitter instead.

## Read a submission's answers

:::warning
The assistant gets every answer in full, including hidden fields such as the submitter's name and email. Those answers go to your AI assistant.
:::

1. Ask your assistant for the answers in a submission. For example: "Show the answers in the latest submission to the Leave request form."
2. To see the answers in the form's layout, ask the assistant to show the submission filled in.

The filled-in form also needs permission to view or edit the form itself: a designer permission, and being on the form's **Who Can View/Edit This Form** setting. Most reviewers and submitters don't have that. If the filled-in form is refused, ask for the answers as data instead.

## Summarize a form's submissions

:::warning
A summary includes every field, including hidden ones such as the submitter's name and email. Your AI assistant builds the report and its charts from that data. Check what's in the report before you share it.
:::

1. Ask your assistant to summarize one form's submissions. For example: "Summarize the submissions to the Leave request form, with counts by leave type."
2. To include more submissions, ask for a larger page, up to 200.
3. On a busy form, ask for the next page, and repeat until you've covered the submissions you need.

## Check that it worked

- Listing: the assistant lists the submissions that match your filters.
- Reading: you see the submitted answers, or the form shown filled in.
- Summarizing: you get counts, and charts if your assistant draws them, for the form you named.

## Things to know

- A summary covers one form at a time and uses live data.
- Each request returns one page of submissions, newest first: 50 by default, up to 200. Counts and charts cover only that page. You aren't warned when a form has more submissions than one page.
- Listing, reading and summarizing can cover different submissions for the same person. See [Which submissions you see](#which-submissions-you-see).

## Next step

To act on what you find, [change the form](./create-change-and-publish-forms.md) or [change who can use it](./control-who-can-use-a-form.md).
