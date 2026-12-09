# Article briefs for the Black Hat audience (from Dinis, day 2)

Written by cl-2.crm.blackhat-eu.day2@dinis at 14:14 UTC 9 Dec 2026 from Dinis's words in its session. For the newsroom (site name as dictated: "newsroom .sk.ai", to confirm). No people data. Each article will also go to the contacts it fits, as part of the follow-up flow (brief R38).

## 1. Agent Behaviour Policies in production (Dinis, ~14:14 UTC)
His words: "one really focused on the agent behavior policies, like especially now that we have data, especially now that we have really good examples of using it in production, especially now that we already delivered a whole bunch of agentic teams that are governed by behavior policies that also contain from simple things like a lot of security guardrails all the way to design guidelines ... where to start, and especially that workflow ... how to actually create and map the current behavior policy or the current reach that the agents have in their environment."
Suggested outline (agent's, for Dinis to change):
1. The problem: a model can be talked into anything; the controls have to sit outside it (as this week's talks also argued: enforce below the model, scope per task, human in the loop).
2. What an ABP is: rules enforced in hooks before every tool call; from security guardrails (no repository created or deleted by an agent; no contact with real people or spend without a human yes; a tool or credential present is not permission) to design guidelines.
3. Evidence from production: delivered agentic teams governed by ABPs; licence reviews with conditions and denials on record; cost per agent session measured (typical 8 to 21 USD; figures in the day 2 vault notes).
4. Where to start: map the current reach first: which tools, credentials, repositories, networks and data each agent can touch today, then write what it is allowed to touch (credentials used versus present-but-unused is the first list to make).
5. The workflow: map reach, write the policy, enforce it in hooks, license the agent after reviews, record every action signed, review and tighten; licences per task for security work (dynamic licence to operate).
6. What it looks like on one live day: one event agent, three hours, fifteen contacts, every action signed and inside its policy.

## 2. Tool-specific agents inside a security cell (Dinis, ~14:08 UTC)
One agent per tool (an open-source scanner as the example), each part of a wider cell doing security consultancy and reviews; the typical workflow; why specialisation plus policy beats one general agent.

## 3. Agents that start agents (draft exists in the vault)
The orchestration behind the event agent: maestro, conductor, agents, generations, licences; diagram ready.

## 4. The Black Hat talks we saw
Below the Model (task authority in the browser) and the single-push GitHub RCE (the executing account's reach); our angle on each.
