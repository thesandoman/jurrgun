/**
 * Writes datingquiz.md: the whole Bangkok Type quiz in one Markdown file
 * (owner, 2026-12-03): how it works, the 16 types, the curated question sets
 * members actually see, the 💘 and Table Host style questions, and the full
 * scenario bank with every answer in Thai and English.
 *
 * Everything is read from the live quiz code, so the file never drifts:
 * run it again after any quiz change.
 *
 *   npx tsx scripts/export-quiz-md.ts
 */
import { writeFileSync } from "node:fs";
import { CLOSE, MAX_FOLLOW_UPS } from "../src/vibe/adaptive";
import { ARCHETYPES, ARCHETYPE_KEYS, LEGEND } from "../src/vibe/archetypes";
import { CURATED_SETS } from "../src/vibe/curated-sets";
import { followUpQuestions, generateSession, OPTIONS_PER_QUESTION, QUIZ_LENGTH, STYLE_FIXED } from "../src/vibe/generator";
import { SCENARIOS, TYPE_CODES, type Scenario } from "../src/vibe/scenarios";
import { STYLE_DIMENSIONS, STYLE_SCENARIOS } from "../src/vibe/styles";

const SEGMENTS = ["local", "newcomer", "international"] as const;
const SEGMENT_NAME: Record<(typeof SEGMENTS)[number], string> = { local: "Locals", newcomer: "Newcomers to Bangkok", international: "Internationals" };
const MONTHS = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MOOD_NAME: Record<string, string> = { everyday: "Everyday Bangkok", landmark: "Landmarks and districts", seasonal: "Seasonal", funny: "Funny", personality: "Personality" };

/** Table cells can't hold a pipe or a line break. */
const cell = (s: string | undefined) => (s ?? "").replace(/\|/g, "\\|").replace(/\s*\n\s*/g, " ");
const typeName = (code: string) => {
  const a = ARCHETYPES[code as keyof typeof ARCHETYPES];
  return a ? `${a.emoji} ${a.name.en}` : code;
};

const out: string[] = [];
const p = (...lines: string[]) => out.push(...lines);

// ------------------------------------------------------------------ header --
p(
  "# Bangkok Type quiz: the complete reference",
  "",
  "Everything quiz-wise in one file: how the quiz works, the 16 Bangkok Types, the question sets members see, the 💘 *Open to something more* and Table Host style questions, and the full scenario bank with every answer in Thai and English.",
  "",
  `> Generated from the quiz code on ${new Date().toISOString().slice(0, 10)} by \`npx tsx scripts/export-quiz-md.ts\`. Don't edit by hand: change the code (src/vibe/) and run the script again.`,
  "",
  "## Contents",
  "",
  "1. [How the quiz works](#1-how-the-quiz-works)",
  "2. [The letters](#2-the-letters)",
  "3. [The 16 Bangkok Types](#3-the-16-bangkok-types)",
  "4. [The question sets members see](#4-the-question-sets-members-see)",
  "5. [Style questions: 💘 Open to something more and Table Host](#5-style-questions)",
  "6. [The full scenario bank](#6-the-full-scenario-bank)",
  "7. [Measuring it with real people](#7-measuring-it-with-real-people)",
  "",
);

// ------------------------------------------------------------- 1. design --
p(
  "## 1. How the quiz works",
  "",
  "**The flow (template)**",
  "",
  "1. **Intro card:** \"What's your Bangkok Type?\", the number of quick Bangkok moments, about how many minutes, and \"only you see your answers\".",
  `2. **${QUIZ_LENGTH} curated questions**, the same fixed set and order for everyone in a group (locals, newcomers, internationals). Only the seasonal slot changes with the month. No randomisation (owner D26).`,
  `3. **Each question** is one Bangkok moment with ${OPTIONS_PER_QUESTION} answers, plus "None of these are me". The ${OPTIONS_PER_QUESTION} answers are always two *opposite pairs* of types (for example BDSH and CFMN), so every letter has two answers on each side. The first answer is each side of every letter equally often (8 and 8), so a habit of tapping the top answer tilts nothing.`,
  "4. **\"None of these are me\"** gives no vote and has no limit. Under 10 real picks, the result says it's a rough start.",
  `5. **Follow-ups:** only when a letter is genuinely close (its lean under ${CLOSE}, about a 60/40 split or nearer), the quiz asks 1 or 2 curated follow-ups, at most ${MAX_FOLLOW_UPS}, so ${QUIZ_LENGTH + MAX_FOLLOW_UPS} questions at most. Most people get none.`,
  "6. **Style questions** (no effect on the type): members with 💘 *Open to something more* switched on get a few about how they date, and Table Hosts a couple about how they host. Shown with a 💘 or 🍽️ counter.",
  "7. **Optional reflections** for members: a few short lines kept on their own profile.",
  "8. **Result:** \"How you seem to enjoy Bangkok right now\", the type name (no percentages, no fixed label), \"A starting point, not a label. People change; retake it any time.\", the blend of near types, \"Why you got this\" quoting two of the person's own picks, \"what moves you\" with a place to try, matches, and **\"Does this feel like you?\"** (Yes / Partly / Not really).",
  "",
  "**Scoring**",
  "",
  "- Each pick votes for all four letters of that answer's type, and counts toward that type's affinity.",
  "- The headline type is the side each letter leans to. Affinity only settles a letter that sits exactly in the middle; an exact tie leans to one of the person's latest answers.",
  "- A letter is *settled* only beyond a 95% margin of error (z = 1.96). Close letters show as \"not sure yet\", with the near types beside the headline.",
  "- Twin questions (the same thing asked in other words) give a consistency check.",
  "",
  "**What's stored:** the type, the four letter leans, the blend, each type question's pick (never style answers), the language the quiz was read in, \"feels like you\", and on a retake only the previous type. Staff see totals only, never a person.",
  "",
  "**Simulated accuracy** (scripts/quiz-followups-sim.ts, 95% intervals): a fairly consistent person gets their own type about 93% of the time, and sees it among the near types about 98%. Real-people numbers come from Quiz health (section 7).",
  "",
);

// ------------------------------------------------------------- 2. letters --
p("## 2. The letters", "", "A type is four letters, one from each pair.", "", "| Letter | Name | ไทย | Meaning |", "|---|---|---|---|");
for (const l of LEGEND.filter((x) => x.key.length === 1)) p(`| ${l.icon} **${l.key}** | ${cell(l.name.en)} | ${cell(l.name.th)} | ${cell(l.meaning.en)} / ${cell(l.meaning.th)} |`);
p("", "Some scenarios also lean night owl or early riser, and spontaneous or planner. Those leans never change the type.", "");

// --------------------------------------------------------------- 3. types --
p("## 3. The 16 Bangkok Types", "");
for (const k of ARCHETYPE_KEYS) {
  const a = ARCHETYPES[k];
  p(
    `### ${a.emoji} ${k}: ${a.name.en} / ${a.name.th}`,
    "",
    `*${cell(a.tagline.en)}* / *${cell(a.tagline.th)}*`,
    "",
    `- **About:** ${cell(a.description.en)}`,
    `- **เกี่ยวกับ:** ${cell(a.description.th)}`,
    `- **What drives them:** ${cell(a.drive.en)} / ${cell(a.drive.th)}`,
    `- **What wears them out:** ${cell(a.drain.en)} / ${cell(a.drain.th)}`,
    `- **Best time:** ${cell(a.bestTime.en)} / ${cell(a.bestTime.th)}`,
    `- **In Bangkok:** ${cell(a.bangkok.en)} / ${cell(a.bangkok.th)}`,
    `- **Spots:** ${a.spots.map((s) => `${s.emoji} ${cell(s.name.en)} (${cell(s.area.en)})`).join("; ")}`,
    `- **Clicks with:** ${a.clicks.map((c) => `${typeName(c.key)}: ${cell(c.why.en)}`).join("; ")}`,
    "",
  );
}

// ---------------------------------------------------------- 4. curated sets --
p(
  "## 4. The question sets members see",
  "",
  "Exactly what each group is asked, in order, with the wording they see (this month's seasonal slot), the answers in their on-screen order, and the follow-ups.",
  "",
);
const month = new Date().getMonth() + 1;
for (const segment of SEGMENTS) {
  const set = CURATED_SETS[segment];
  const qs = generateSession({ seed: "export", personal: { segment }, month });
  p(`### ${SEGMENT_NAME[segment]}`, "");
  qs.forEach((q, i) => {
    p(`**${i + 1}. ${cell(q.prompt.th)}**  `, `${cell(q.prompt.en)}${i === set.season ? ` *(seasonal slot)*` : ""}`, "");
    p("| # | Type | ไทย | English |", "|---|---|---|---|");
    q.options.forEach((o, j) => p(`| ${j + 1} | ${typeName(o.type)} (${o.type}) | ${cell(o.label.th)} | ${cell(o.label.en)} |`));
    p("| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |", "");
  });
  const cal = Object.entries(set.calendar);
  if (cal.length) {
    p("**Seasonal slot by month:** " + cal.map(([m, id]) => `${MONTHS[Number(m)]} → ${SCENARIOS.find((s) => s.id === id)?.prompt.en ?? id}`).join("; "), "");
  }
  p(`**Follow-ups** (asked only when a letter is close, ${MAX_FOLLOW_UPS} at most):`, "");
  followUpQuestions({ segment }).forEach((q, i) => {
    p(`- **F${i + 1}. ${cell(q.prompt.th)}** / ${cell(q.prompt.en)}  `, `  ${q.options.map((o) => `${o.type}: ${cell(o.label.en)}`).join(" · ")}`);
  });
  p("");
}

// ----------------------------------------------------------- 5. style sets --
p(
  "## 5. Style questions",
  "",
  "These fill a style card on the member's profile and never change the type. \"How you date\" is romance data: it sits with the 💘 *Open to something more* (เปิดใจมากกว่าเพื่อน) setting and is cleared when that is switched off.",
  "",
);
for (const set of Object.keys(STYLE_DIMENSIONS) as (keyof typeof STYLE_DIMENSIONS)[]) {
  const title = set === "open-to-more" ? "💘 Open to something more: how you date" : "🍽️ Table Host: how you host";
  p(`### ${title}`, "", `Asked in the quiz: ${STYLE_FIXED[set].map((id) => `\`${id}\``).join(", ")}. Dimensions: ${Object.keys(STYLE_DIMENSIONS[set]).join(", ")}.`, "");
  for (const s of STYLE_SCENARIOS.filter((x) => x.set === set)) {
    p(`**${s.icon} ${cell(s.prompt.th)}** / ${cell(s.prompt.en)} *(${s.dimension}, id \`${s.id}\`)*`, "");
    p("| Value | ไทย | English |", "|---|---|---|");
    for (const a of s.answers) p(`| ${a.icon} ${a.value} | ${cell(a.th)} | ${cell(a.en)} |`);
    p("");
  }
}

// ---------------------------------------------------------------- 6. bank --
p(
  "## 6. The full scenario bank",
  "",
  `${SCENARIOS.length} scenarios. Each has an answer for every one of the 16 types; a question shows four of them (two opposite pairs). Grouped by kind of moment. Labels: context (who it's with), set (only some members), audience (written for some groups), months (seasonal), twin (the same question in other words).`,
  "",
);
const moods = [...new Set(SCENARIOS.map((s) => s.mood))];
for (const mood of moods) {
  const list = SCENARIOS.filter((s) => s.mood === mood);
  p(`### ${MOOD_NAME[mood] ?? mood} (${list.length})`, "");
  for (const s of list) writeScenario(s);
}

function writeScenario(s: Scenario) {
  const tags = [
    `context: ${s.context}`,
    s.kind !== "core" ? `kind: ${s.kind}` : "",
    s.set ? `set: ${s.set}` : "",
    s.audience ? `audience: ${s.audience.join(", ")}` : "",
    s.months ? `months: ${s.months.map((m) => MONTHS[m]).join(", ")}` : "",
    s.twin ? `twin: \`${s.twin}\`` : "",
  ].filter(Boolean);
  p(`#### ${s.icon} ${cell(s.prompt.en)}`, "", `${cell(s.prompt.th)}  `, `\`${s.id}\` · ${tags.join(" · ")}`, "");
  if (s.friend) p(`*As a friend meetup (members without 💘):* ${cell(s.friend.prompt.en)} / ${cell(s.friend.prompt.th)}`, "");
  p("| Type | ไทย | English |", "|---|---|---|");
  for (const code of TYPE_CODES) {
    const a = s.answers[code];
    if (!a) continue;
    const extra = [a.flavour ? (s.kind === "rhythm" ? (a.flavour > 0 ? "🌙" : "🌅") : a.flavour > 0 ? "🎲" : "🗓️") : "", a.motive ? `motive: ${a.motive}` : ""].filter(Boolean).join(" ");
    p(`| ${code}${extra ? ` ${extra}` : ""} | ${cell(a.th)} | ${cell(a.en)} |`);
  }
  p("");
}

// ------------------------------------------------------------ 7. measuring --
p(
  "## 7. Measuring it with real people",
  "",
  "- **Staff page:** /admin/quiz-health (insight viewers and admins). Totals only; any group under 10 people shows \"<10\"; demo and tester accounts are left out.",
  "- **On it:** \"Does this feel like you?\" overall, by group, by type and by language; per question the \"None of these\" rate, how often picks match the final type and the top answer's share, each with a 95% range and flagged only when the whole range is past the line; retakes 14 to 30 days later (same type, 3+ letters, Cohen's kappa); Thai vs English; who finishes and where people stop.",
  "- **Sample sizes:** about 100 quiz-takers for a first read, about 400 for ±5 points, about 160 per group to compare locals, newcomers and internationals.",
  "- **Real-people check:** native Thai review and a 5 to 8 person think-aloud test, in the bilingual doc \"Bangkok Type quiz: real-people check (TH/EN)\".",
  "- **More detail:** design/reference/quiz-curated.md, quiz-review.md, quiz-balance.md, and the skill .claude/skills/jurrgun-quiz-measurement.",
  "",
);

writeFileSync(new URL("../datingquiz.md", import.meta.url), out.join("\n"));
console.log(`wrote datingquiz.md (${out.length} lines, ${SCENARIOS.length} scenarios, ${STYLE_SCENARIOS.length} style questions)`);
