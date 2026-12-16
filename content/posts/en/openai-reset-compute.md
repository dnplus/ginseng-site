---
title: "The truth behind OpenAI's reset frenzy: compute scheduling and rate limits"
date: 2026-08-22
summary: "The truth behind OpenAI's reset frenzy: a reset doesn't just hand out quota. It also changes everyone's usage rhythm."
tags: [AI Agent, AI tools]
cover: /blog/openai-reset-compute/cover.webp
translatedFrom: zh-TW
---

> 🔴 **The truth behind OpenAI's reset frenzy:** a reset doesn't just hand out quota. It also changes everyone's usage rhythm. The QR code on the video's end card points here.


## The one-line conclusion

Compute comes online in batches, while usage changes every day. **Queuing, routing and timing** keep the service running when it's packed. A reset for everyone at once rearranges the metering cycles, and may also have a huge number of users start running at the same moment.

[rate-limit-grid.html](/blog/openai-reset-compute/rate-limit-grid.html)

## First, understand the gap between supply and demand

| What changes | How it changes | What users feel |
| --- | --- | --- |
| Compute supply | Data centers, power, cooling and GPUs arrive in batches, so it grows in steps | Until new machines arrive, capacity doesn't grow smoothly day by day |
| Number of users | Keeps growing every day | Demand may outrun current capacity first |
| How people use it | From single questions and answers to agents working through projects, running tests and retrying for long stretches | The same user may consume far more compute |

## 1. Why do agents use more compute than chat?

A traditional chat is usually one question, one answer. An agent task may read files, search code, run tools and run tests in a row, then fix and retry on its own after a failure.

So the real pressure doesn't only come from "more users." It also comes from each user's workload getting heavier. The video compares the two kinds of use to a single light bulb and a whole factory.

## 2. Rate limits are the brakes in front of the service

If requests flood the model all at once at peak time, overload can spread to other machines. A rate limit holds requests that exceed current capacity at the door.

- Users run into waiting, slowdowns or usage limits.
- The back end avoids having every request hit the same machines at once.
- The cost is that an individual user may not get maximum throughput when they want it.

> This doesn't mean every rate limit is always reasonable. It explains the role rate limits play in keeping a system stable.

## 3. Three scheduling moves behind the scenes

1. **Queuing:** excess requests wait first, so the system doesn't get swamped in an instant.
2. **Routing:** work goes to machines that still have capacity. A service may also use different processing paths depending on the workload.
3. **Timing:** work that isn't urgent moves to quieter periods, lowering the peak.

All three share one goal: spread out short spikes in demand so existing capacity can serve more people.

## 4. A reasonable guess: subscription usage may fill the gaps

Long-term enterprise contracts may reserve some capacity. When enterprises aren't using it, letting those machines take other work raises overall utilization. That could explain why subscription plans usually don't promise a fixed amount of compute each month, and why speeds can differ at different times of day.

> ⚠️ This section is **a reasonable guess, not a scheduling policy OpenAI has confirmed**. The video labels it the same way and doesn't present the guess as fact.

## 5. What did Tibo's reset change at the same time?

The community turned resets by Tibo Sottiaux, who leads Codex, into a "Saint Tibo" religious meme. But from a systems point of view, a reset changes at least two things:

- Users get a fresh allowance or a banked reset.
- Metering cycles that used to be spread out get rearranged.

The side effect of resetting everyone at once is that a huge number of users may start running tasks again at the same moment. The machines didn't multiply at the same time, but demand spikes all at once, so users actually run into queues and slowdowns sooner.

Later approaches, like banking the allowance so users choose when to use it, or bringing back shorter usage windows, spread demand out again.

## 6. Four lines for understanding resets

- Machines do get added, but only one batch at a time.
- Users and agent workloads change every day.
- Queuing, routing and timing are the scheduling tools that keep the service running.
- **The reset button doesn't just hand out quota. It also reshapes traffic.**

## Further reading

- [WIRED: interview with OpenAI Codex lead Tibo Sottiaux](https://www.wired.com/story/model-behavior-interview-with-openai-codex-lead-tibo-sottiaux/)
- [Saint Tibo community meme site](https://codex-tibo.codes/)
- [Will Tibo Reset](https://quotareset.app/)
- [BleepingComputer: OpenAI temporarily relaxes Codex usage limits](https://www.bleepingcomputer.com/news/artificial-intelligence/openai-temporarily-relaxes-gpt-56-sol-usage-limits)
- [OpenAI Community: discussion of how resets affect usage cycles](https://community.openai.com/t/this-is-ridiculous-im-losing-usage-due-to-the-resets/1388195)
- [GitHub Issue #33017: community use cases while waiting for a reset](https://github.com/openai/codex/issues/33017)

---

Last updated: 2026-08-22
