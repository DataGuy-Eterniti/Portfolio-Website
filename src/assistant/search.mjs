// Finds the entries that best match a question. Runs in the browser and in the
// Netlify function, so both choose from the same facts.
const STOP = new Set('a an and any are as at be been by can could did do does for from give had has have he him his how i in is it its me my of on or our please she so some that the their them then there they this to us was we were what when which will with would you your yours elijah about tell know explain describe more give say anything something want get much many built won win capital'.split(' '));
const stem = (w) => (w.length > 3 ? w.replace(/(ing|ies|es|s|ed)$/, '') : w);
export const words = (text) => (text.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9]+(?:[-.][a-z0-9]+)*/g) ?? []).flatMap((w) => (w.includes('-') ? [w, ...w.split('-')] : [w])).filter((w) => w.length > 1);

export function createSearch(entries) {
  const docs = entries.map((e) => {
    const weights = new Map();
    // Common words still count in `keys`, so "who are you" can match.
    const add = (text, weight, all) => words(text).forEach((w) => { if (all || !STOP.has(w)) { const s = stem(w); weights.set(s, Math.max(weights.get(s) ?? 0, weight)); } });
    add(e.text, 1); add(e.keys ?? '', 3); add(e.title, 4);
    return { entry: e, weights };
  });
  const seen = new Map();
  docs.forEach((d) => d.weights.forEach((_, w) => seen.set(w, (seen.get(w) ?? 0) + 1)));
  const rarity = (w) => Math.log(1 + docs.length / (seen.get(w) ?? docs.length));

  /** Returns [{ entry, score }], best first. `score` is 0 to 1: how much of the question was matched. */
  return (question, limit = 5) => {
    const asked = [...new Set(words(question).filter((w) => !STOP.has(w)).map(stem))];
    if (!asked.length) return [];
    const known = asked.filter((w) => seen.has(w));
    const total = known.reduce((n, w) => n + rarity(w), 0) * 4 + (asked.length - known.length) * 8;
    return docs.map(({ entry, weights }) => ({ entry, score: known.reduce((n, w) => n + (weights.get(w) ?? 0) * rarity(w), 0) / total }))
      .filter((r) => r.score > 0).sort((a, b) => b.score - a.score).slice(0, limit);
  };
}

const PHRASES = [
  [/^who (are|r) (you|u)\b|about (yourself|you)\W*$|introduce yourself|what do (you|u) do\W*$/, 'eterniti'],
  [/^who('s|’s| is) (elijah|adeniji|he|she|this)\b|about (elijah|adeniji|him|her|them)( adeniji)?\W*$|what does (he|she|elijah) do\W*$/, 'who'],
  [/are (you|u) (a |an )?(real|human|ai|bot|robot|person|chatbot)|what is eterniti|who is eterniti|(is|are) (this|you) (really )?elijah/, 'eterniti'],
  [/(work|collaborate|partner) with (you|u|him|her|elijah)|hire (you|u|him|her|elijah)|(are|is) (you|u|he|she|elijah) (available|open)/, 'hire'],
  [/(work|working|employed) (for|at|with) (nvidia|amd)|(nvidia|amd) (employee|staff|partner)/, 'employer'],
  [/diagnos|(am|is) (i|he|she|my \w+) (sick|ill)|treat (me|my)/, 'medical'],
  [/how old|(your|his|her|elijah['’]s) age|when (were|was) \w+ born/, 'private'],
  [/where (are|do) (you|u)|where (is|does) (he|she|elijah)/, 'location'],
  [/^(thanks|thank you|thx)\b/, 'thanks'],
  [/best (known|at|work)|proud|famous/, 'known'],
];
/** The single best built-in entry, or null when nothing fits well enough. */
export function best(search, entries, question, floor = 0.48) {
  const q = question.toLowerCase().trim();
  const phrase = PHRASES.find(([re]) => re.test(q));
  if (phrase) return entries.find((e) => e.id === phrase[1]) ?? null;
  const [top] = search(question, 1);
  return top && top.score >= floor ? top.entry : null;
}
