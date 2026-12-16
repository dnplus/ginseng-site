---
title: "The Notion AI meeting assistant in practice: from meetings all the way to assigned tasks"
date: 2026-08-20
summary: "There are all kinds of AI meeting assistants. I ended up choosing the Notion AI meeting assistant, because everything before, during and after the meeting, down to assigning tasks, stays in one workspace."
tags: [Notion, AI Agent, Getting started]
cover: /blog/notion-ai-meeting-assistant/cover.webp
translatedFrom: zh-TW
---

> 🎙️ There are all kinds of AI meeting assistants. I ended up choosing the **Notion AI meeting assistant**, because everything before, during and after the meeting, down to assigning tasks, stays in one workspace. The QR code on the video's end card points here.


## The one-line conclusion

Where an AI meeting assistant really saves time isn't just turning speech into text. It's letting **Calendar → Meeting Notes → transcript → summary → questions during the meeting → task assignment by a Custom Agent** all share the same context.

## Workflow overview

| Stage | What happens in Notion | The handoff it saves |
| --- | --- | --- |
| Before the meeting | The Calendar event prepares Meeting Notes | No scrambling to open a separate recorder and notes tool |
| During the meeting | The transcript, citations and Notion AI stay on the same page | When you miss something or hear an unfamiliar term, you don't leave the meeting's context |
| After the meeting | When the summary is done, a Custom Agent creates candidate tasks | No copying the summary into a to-do list by hand |

## 1. Calendar catches the meeting first

Notion Calendar can connect to Google Calendar, Apple iCloud and Microsoft Outlook.

- Set AI Meeting Notes to join new events automatically, and the notes are ready before the meeting starts.
- You can also use **Join and transcribe** directly from Calendar.
- In the desktop app, pressing **Start transcribing** captures both your microphone and system audio.
- When you stop, a summary is generated. Citations in the summary jump back to the original lines in the transcript.
- How it's shared depends on your workspace and AI Meeting Notes settings.

## 2. A bridge for a company CalDAV calendar

My company's calendar isn't a source Notion Calendar supports natively, so the setup I actually use is:

> **Company CalDAV → vdirsyncer → personal Google Calendar → Notion Calendar**

**vdirsyncer** is an open source command-line sync tool. Set up the accounts on both ends and the sync rules, then run it on a schedule, and company meetings flow through Google Calendar into the Meeting Notes process.

This is my personal bridge, not a built-in Notion setting. Check your company's calendar and data policies before using it.

## 3. Make the summary match how you work

Summaries don't have to look the same every time. You can use different instructions for different kinds of meetings:

- **Client intro / Sales Call:** client needs, questions, objections, next steps.
- **Internal meeting / Team Meeting:** decisions, key discussion points, action items.
- **Standup:** each person's progress, current blockers, what they're doing today.
- **Custom:** a fixed output format based on your team's own SOP.

You can edit the instructions yourself, or have Notion AI write a first version and then adjust it to your team's format. Set it once, and the same kind of meeting can reuse it from then on.

## 4. Ask Notion AI during the meeting

Once the transcript and your workspace knowledge are in the same place, I handle three kinds of questions right during the meeting:

1. **A term I've never heard:** have Notion AI explain it on the spot.
2. **A part I didn't catch:** find the matching section in the current meeting content.
3. **The other side mentions a product:** look it up together with what's already in the workspace.

The answers stay on the same page, so there's no moving them into the meeting notes afterward.

## 5. Hand off to a Custom Agent once the summary is done

Notion's Custom Agents can use **Meeting note summarized** as a trigger. My meeting to-do agent takes over once the summary is done:

1. It only picks out action items clearly assigned to our side.
2. When the owner or deadline is unclear, it marks the item as needing confirmation instead of guessing.
3. It reads the meeting source and writes to a specific Tasks database.
4. It keeps a link to the original meeting in each task, so the context behind decisions can be checked later.
5. Finally, a person reviews the tasks, owners and deadlines.

The agent organizes the content into candidate tasks. The final judgment is still made by a person.

## When is it most worth using?

- Your work already lives in Notion.
- You have a steady number of internal or client meetings each week.
- After meetings, you often need to write summaries, create tasks and track owners.
- Your team is willing to define summary formats, agent instructions and where the agent may write first.

If you only need plain transcription, there are plenty of options. If what hurts most is copying, pasting and reformatting between tools again and again, that's when this workflow really saves time.

## Setup checklist

- [ ] Calendar account connected and showing the right events
- [ ] AI Meeting Notes creation and sharing settings confirmed
- [ ] Summary format matches the meeting type
- [ ] Custom Agent trigger points to Meeting note summarized
- [ ] Agent only has the read and write access it needs
- [ ] Test tasks keep a link to the original meeting
- [ ] A person reviews the first few runs

## Materials and further reading

- [Notion Help: AI Meeting Notes](https://www.notion.com/help/ai-meeting-notes)
- [Notion Help: Create a Notion Calendar account](https://www.notion.com/help/create-a-notion-calendar-account)
- [Notion Release: AI Meeting Notes can trigger Custom Agents](https://www.notion.com/releases/2026-07-31)
- [vdirsyncer on GitHub](https://github.com/pimutils/vdirsyncer)

---

Last updated: 2026-08-22
