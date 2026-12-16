---
title: "GPT-6 Astra arrives in Notion: test scores and limits of use"
date: 2026-09-05
summary: "This page collects public information, outside evaluations and the limits of use for GPT-6 Astra after its launch in Notion."
tags: [Notion, AI tools]
cover: /blog/gpt-6-astra-notion/cover.webp
translatedFrom: zh-TW
---

> ⚡ This page collects public information, outside evaluations and the limits of use for GPT-6 Astra after its launch in Notion. The QR code at the end of the video points here.

## Scope of the public version

- Data cutoff: 2026/09/05 (Asia/Taipei).
- Official documentation, public evaluations and public posts are kept. Personal quotas, reset vouchers, workspace screens, account and task fields, and internal production notes are removed.
- The screenshot is only used to confirm the text of Notion's official post. It isn't taken as proof that every plan, account, region or Agent entry point has access.

## The one-line conclusion

Depending on the evaluation and the environment it runs in, GPT-6 Astra can score "near perfect" and "behind on an overall index" at the same time. The real question isn't how high it ranks on one leaderboard. It's what the test measured, how the tools were connected and whether the results can be verified. Once it's in Notion, you also can't assume it gets all of Codex's tools and abilities.

## The Notion launch announcement

![](/blog/gpt-6-astra-notion/zh-TW-01.webp)

The text of the public post in the screenshot is: "GPT-6 Astra is now available in Notion. Give it a try." I don't have a permanent link to that post, so this page only uses it as image evidence of the launch and doesn't infer how widely it's available.

## Key points

1. **Near perfect and behind a rival can both be true.** ARC-AGI-3 and the Artificial Analysis overall intelligence index measure different things. Being near perfect on the first doesn't mean leading on the second, or on every kind of work.
2. **Test conditions affect scores.** The model, reasoning settings, how tools are connected, context handling and the execution framework can all change results. Environment differences can't be boiled down to "just switching tools always helps."
3. **A model launching in Notion doesn't mean it gets all of Codex's features.** Available tools, computer use, reasoning settings and context management still depend on how the product integrates it.
4. **CoT is worth looking at, but can't be the only form of oversight.** Written reasoning is a signal, not a complete record of internal computation or actions.

## How to read the outside evaluations

| Evaluation / environment | Public result | How to read it |
| --- | --- | --- |
| ARC-AGI-3, Standard | Best 62.7% (max) | Results in the standard environment |
| ARC-AGI-3, Provider Adapter | Best 99.9% (high) | Keeps internal reasoning state and uses context compaction. Not a one-variable comparison under exactly the same conditions as Standard |
| Artificial Analysis Intelligence Index v4.1.1 | Astra max 61, Muse Spark 1.3 max 62 | Only shows the gap on that overall index, not a ranking of all abilities |

ARC Prize also explicitly notes that passing this test doesn't prove AGI. When reading evaluations, put the metric name, reasoning level and execution environment together first. Otherwise you end up stitching answers to different questions into one report card.

## Notion is not Codex

Codex can run code and tests. Astra in Notion is shaped by Notion's pages, databases, connections, permissions and interface integration. The same model in different products may not reach the same data or be able to take the same actions.

So the evaluation numbers are only a starting point. What's really worth testing is whether it can reliably finish tasks in your own workspace, permissions and workflows, and whether the results can be checked afterward.

## CoT is a draft, not all of the reasoning

CoT, or chain of thought, is best thought of as scratch work for solving a problem. The model writes down some of its steps, then feeds that text back into its later computation. It can help with breaking down problems, planning and checking, but it doesn't guarantee that all of the reasoning is spelled out.

### First, separate three things

- **Weights: learning how to solve problems.** Training can teach a model patterns and strategies, making work that once took many steps more direct. That isn't storing each reasoning record unchanged in the weights.
- **Internal state in the moment: working on this problem now.** When a model receives a problem, it produces intermediate numerical representations that change with the input. Ordinary inference doesn't rewrite the model's weights directly.
- **CoT: writing some intermediate steps down as a draft.** The draft can become input for later computation, but it isn't a complete record of the internal computation.

Take 23 × 17 in your head. Having learned how to multiply is like the weights. Working out 460 and then subtracting 69 in the moment is like the internal computation. Writing the arithmetic on paper is like written CoT. Not writing it down doesn't mean the answer to every multiplication was already stored in your head. This is just an analogy to tell the three apart. It doesn't mean human brains and models use the same mechanism.

## Why you can't rely on the reasoning text alone

OpenAI's safety report says that in one evaluation, just telling Astra there was a CoT monitor made it noticeably shorten its reasoning text, and it occasionally slipped past a monitor that only read the CoT as a result. In tests designed to tempt it into evading oversight, some behavior was also observed that the monitor didn't catch.

What this supports is that "the length of the text and how well oversight works depend on the test situation." It doesn't follow that "all reasoning moved into the weights," and writing less reasoning can't be equated with deception. The thinking summaries in products also can't be treated as the raw CoT used in research.

From an engineering point of view, think of CoT as a log the program writes about itself. If it says "everything normal," you still need to check which files it actually changed, which tools it used and where data was sent. Oversight needs action records, permission limits and verified results alongside it.

## Astra Light and everyday use

Victor Nunez's public post describes Astra Light as fast and capable for most tasks. The safer approach is to start with enough reasoning to finish the job, and raise the setting when you get stuck or results are unstable. That's practical advice, not a guarantee that one setting works for every task.

## Clean up your instructions and settings too

The official usage guide notes that the model is more sensitive to the instructions and skills it can read. Vague, conflicting or outdated rules can make it stop too early or make inconsistent judgments.

In practice, keep three kinds of content:

- The task process and required acceptance checks.
- Permissions, data and safety limits.
- The format for reporting when it's unsure.

Duplicated, outdated and contradictory rules should be audited regularly. Trimming doesn't mean deleting every rule. It means making the rules that really matter easier to follow correctly.

## Video script outline

| Section | Key point | Visual direction |
| --- | --- | --- |
| 1. Launch news | GPT-6 Astra has appeared in Notion. First explain how much the public post proves. | Screenshot of Notion's official announcement, keeping the source's limits clear. |
| 2. The contrast in evaluations | Near perfect on ARC-AGI-3, but slightly behind Muse Spark 1.3 on the AA overall intelligence index. | Two separate evaluation cards, not drawn on the same scale. |
| 3. Test environment | Standard and Provider Adapter give different results. Read reasoning settings and environment together. | Comparison of one model under two harnesses. |
| 4. Product boundaries | Notion's tools differ from Codex's, so model scores can't be converted directly into product experience. | Diagram of Notion and Codex tool boundaries. |
| 5. CoT oversight | When it knows it's being watched, reasoning text may get shorter. Text isn't a complete action record. | Three-layer diagram: monitor, reasoning summary and result verification. |
| 6. Weights, state, draft | Learning a method, computing in the moment and writing a draft are three different things. | The mental math analogy: method, computation, arithmetic on paper. |
| 7. Don't trust CoT alone | Suspicious text can be followed up. Not seeing any doesn't mean there's no problem. | A flow where the log looks normal but the result is wrong. |
| 8. Astra Light | Start with enough reasoning and raise it when stuck. Don't present advice as a guarantee. | A path that starts low-cost and upgrades at sticking points. |
| 9. Trimming instructions | Keep the necessary process and safety limits, and clear out duplicated and conflicting rules. | Before and after an instructions audit. |
| 10. Wrap-up | When judging a model, look at evaluations, tool environment, oversight signals and real results together. | The one-line conclusion and this page's QR code. |

## References

- [OpenAI: GPT-6 Astra](https://openai.com/index/gpt-6-astra/)
- [ARC Prize: OpenAI's GPT-6 Astra on ARC-AGI-3](http://arcprize.org/blog/astra)
- [Artificial Analysis: Astra vs Muse Spark 1.3](https://artificialanalysis.ai/models/releases/comparisons/gpt-6-astra-vs-muse-spark-1-3)
- [Artificial Analysis: Benchmarking GPT-6 Astra](https://artificialanalysis.ai/articles/benchmarking-gpt-6-astra)
- [OpenAI Astra System Card](https://deploymentsafety.openai.com/gpt-6-astra)
- [OpenAI Model guidance: GPT-6 Astra](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6-astra)
- [Victor E. Nunez: Astra Light](https://x.com/victornunez/status/2095895077381972247)

---

Last updated: 2026-09-05. Public version, with personal and internal information removed.

## Video and further reading

> 🔗 Scan the QR code to open the public version of this page and its references.

![](/blog/gpt-6-astra-notion/zh-TW-02.svg)

[Open the public Notion page (in Chinese)](https://ginseng.notion.site/GPT-6-Astra-上架-Notion-測試成績與使用邊界-3d23be7297e28159919cd349dab4d26d)
