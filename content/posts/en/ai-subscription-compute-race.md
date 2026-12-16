---
title: "AI subscriptions aren't a fixed product: US$20, resets and the race for compute"
date: 2026-09-10
summary: "You pay the same US$20 a month, so why can you sometimes use AI all day and sometimes hit a limit fast?"
youtube: ECqfhUoR-B4
tags: [Industry analysis, Business strategy]
translatedFrom: zh-TW
---

You pay the same US$20 a month, so why can you sometimes use AI all day and sometimes hit a limit fast?

The answer may not be as simple as "the plan got smaller." An AI subscription is more like buying a tier of **rights to use compute**. The plan decides your priority, which models you can use and how much compute you get when resources are tight. The allowance you can actually use also shifts with supply and demand.

## Usage limits are only the surface

In ordinary software, the cost of each action doesn't vary much. AI is completely different. A simple question, a deep research run and a coding agent working for half an hour can consume very different amounts of compute.

When a new model launches, demand can double within hours. GPUs, data centers and power can't double along with it. Model companies can only queue requests, throttle them, lower the allowance on some plans, route work to other models or ask users to come back later.

What we see is a usage allowance. What the platform is actually handling is **compute allocation**: who should get the limited compute right now?

## A reset is more like a compute option

The banked reset that appeared during the Codex/Astra launch looks like a free extra reset. Seen from a market angle, it gives users the right to get a block of compute back at some point in the future.

So it isn't like a futures contract with a fixed delivery date. It's closer to a **compute option**.

A reset has another effect: it moves demand around. If everyone hits the limit at 8 p.m. and everyone resets at exactly 8, they all come back at 8:01. The peak doesn't go away. Letting each person choose when to redeem spreads demand across tonight, tomorrow or the weekend. That also regulates demand.

## AI companies are fighting two wars at once

Upstream, they compete for compute supply: GPUs, data centers, power, HBM, networking equipment and cloud compute.

Downstream, they compete for compute demand: how much of their daily work users are willing to hand to which company's model.

Models sit between the two markets, turning compute into AI capabilities they can sell to users. That also explains why usage allowances shift with supply. Anthropic has directly tied a new compute partnership to higher Claude usage limits. [\[1\]](https://www.anthropic.com/news/higher-limits-spacex)

## OpenAI: from compute buyer to architecture designer

Stargate addresses whether there will be enough compute to sell in the future. OpenAI is also building a more resilient mix of compute through Cerebras, sending different workloads to the hardware that suits them. [\[2\]](https://openai.com/index/five-new-stargate-sites) [\[3\]](https://openai.com/index/cerebras-partnership/)

Further down, OpenAI and Broadcom are developing their own inference chip, Jalapeño. The key is getting directly involved in the cost of every unit of AI capability. If the cost drops from 100 to 70, the savings can go to lower API prices, looser allowances, more resets or subsidizing Codex. [\[4\]](https://openai.com/index/jalapeno-first-results)

## SpaceXAI: turning build speed into a product capability

With SpaceX and xAI combined, models, data centers, power and large-scale engineering sit in one system. What's most notable about Colossus isn't just its scale but how fast it was built. [\[5\]](https://x.ai/colossus)

Once SpaceXAI's compute can supply Anthropic, its role shifts from compute buyer toward compute supplier. The line between model companies and compute suppliers starts to disappear. [\[6\]](https://x.ai/news/anthropic-compute-partnership)

Terafab extends the ambition further, into chip manufacturing. But for now it should be treated as a plan, not a mature production capability. A chip fab's yields, processes and supply chain are on a completely different level of difficulty from building data centers.

## Google: the most complete full-stack player

If you only look at Gemini's answers, it's easy to underestimate Google.

Google holds power and data centers, TPUs, Google Cloud, Gemini, Veo and Imagen, XLA and JAX, plus huge product entry points like Search, Workspace, Android and YouTube. In the compute market comparison, it's like owning the mine, the refinery, the trading platform and the retail stores all at once.

The eighth-generation TPU is split further into the 8t, aimed at model training, and the 8i, aimed at inference and low-latency agent workloads. Different compute needs get handled by different chips. [\[7\]](https://cloud.google.com/blog/products/compute/tpu-8t-and-tpu-8i-technical-deep-dive)

TPUs don't only serve Google's own models either. Work for Gemini, Veo, Imagen and Claude may all run on Google's infrastructure. Google is a user, a buyer and a supplier at the same time. [\[8\]](https://cloud.google.com/blog/products/compute/ironwood-tpus-and-new-axion-based-vms-for-your-ai-workloads)

The supply chain reaches all the way down to power. Google's AI infrastructure investment in Finland and its long-term energy arrangements show that the giants aren't competing for individual GPUs anymore. They're competing for the whole AI compute supply chain, from power, data centers, networks and chips to models and products. [\[9\]](https://blog.google/innovation-and-ai/infrastructure-and-cloud/global-network/google-ai-commitment-to-finland/)

## The next dimension of competition: compute allocation

The first stage of AI was a competition on capability, and then on price. A third dimension will matter more and more: **compute allocation**.

Who can secure future compute earlier? Who can produce AI capability more cheaply? Who can predict demand? Who can fit demand across different models, hardware, times and priorities into the compute pool most efficiently? And who can take spare compute, when there is some, and use it to win new users and market share?

Stock markets have had smart order routing for a long time. AI may end up with a similar role. An agent submits a task, and a router looks at compute, congestion, cost, latency, SLAs, task intensity, deadlines and hardware all at once to decide where this compute order should be filled right now.

Today we call it a model router. In the future it may look more like **smart order routing** for the AI world.

---

Usage limits are only the surface. The next AI war isn't only about whether models are smart enough. It's also about who controls more compute and puts every unit of it where it's worth the most.
