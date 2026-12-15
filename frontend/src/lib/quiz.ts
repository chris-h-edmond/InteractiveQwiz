export type QuizOption = { id: string; text: string; explanation: string };
export type QuizQuestion = { id: string; question: string; options: QuizOption[]; correctOptionId: string };
export type Quiz = { title: string; set_type: "quiz"; data: QuizQuestion[] };
export type QuizParseResult = { quiz: Quiz | null; errors: string[]; warnings: string[] };

const id = () => globalThis.crypto?.randomUUID?.() ?? `id-${Date.now()}-${Math.random().toString(36).slice(2)}`;
const option = (text: string, explanation = "") => ({ id: id(), text, explanation });
const question = (prompt: string, texts: string[], answer: string, explanations: string[] = []) => {
  const options = texts.map((text, index) => option(text, explanations[index] ?? ""));
  return { id: id(), question: prompt, options, correctOptionId: options.find((item) => item.text === answer)?.id ?? "" };
};

export const sampleQuiz: Quiz = {
  title: "The curious mind", set_type: "quiz", data: [
    question("Which planet is best known for its prominent rings?", ["Jupiter", "Saturn", "Neptune", "Uranus"], "Saturn", [
      "Jupiter has faint rings, but they are difficult to see.",
      "Saturn's broad, bright ring system is the most prominent in our solar system.",
      "Neptune has a faint ring system made of narrow arcs.",
      "Uranus has dark, faint rings that are much less visible than Saturn's.",
    ]),
    question("What is the only mammal capable of true flight?", ["Flying squirrel", "Sugar glider", "Bat", "Colugo"], "Bat", [
      "Flying squirrels glide between trees but cannot power their flight.",
      "Sugar gliders glide using a membrane; they do not fly under their own power.",
      "Bats generate lift and propel themselves with powered flight.",
      "Colugos glide between trees but cannot sustain powered flight.",
    ]),
    question("Which part of a plant cell captures energy from sunlight?", ["Mitochondrion", "Chloroplast", "Ribosome", "Nucleus"], "Chloroplast", [
      "Mitochondria release usable energy from food during cellular respiration.",
      "Chlorophyll in chloroplasts absorbs light for photosynthesis.",
      "Ribosomes assemble proteins; they do not capture sunlight.",
      "The nucleus stores DNA and helps direct cell activity.",
    ]),
    question("What is the smallest prime number?", ["0", "1", "2", "3"], "2", [
      "Zero is not prime because it has more than two divisors.",
      "One is not prime because a prime number must have exactly two positive divisors.",
      "Two is prime and is the smallest number with exactly two positive divisors.",
      "Three is prime, but it is larger than two.",
    ]),
    question("Which ocean contains the Mariana Trench, the deepest known ocean trench?", ["Atlantic", "Indian", "Arctic", "Pacific"], "Pacific", [
      "The Atlantic Ocean does not contain the Mariana Trench.",
      "The Indian Ocean does not contain the Mariana Trench.",
      "The Arctic Ocean does not contain the Mariana Trench.",
      "The Mariana Trench lies in the western Pacific Ocean.",
    ]),
  ],
};

export const templateQuiz = {
  title: "My new quiz", set_type: "quiz" as const,
  data: [{ question: "Write your question here", options: [
    { text: "First option", explanation: "Why this is correct or incorrect." },
    { text: "Second option", explanation: "Why this is correct or incorrect." },
    { text: "Third option", explanation: "Why this is correct or incorrect." },
  ], correct_answer: "First option" }],
};

/** Parses both supported JSON formats and normalizes to stable question/option IDs. */
export function parseAndValidateQuiz(json: string | unknown): QuizParseResult {
  let value: unknown = json;
  if (typeof json === "string") {
    try { value = JSON.parse(json) as unknown; }
    catch { return { quiz: null, errors: ["JSON syntax is invalid. Check commas, quotes, and brackets."], warnings: [] }; }
  }
  if (!value || typeof value !== "object" || Array.isArray(value)) return { quiz: null, errors: ["Quiz must be a JSON object."], warnings: [] };
  const raw = value as Record<string, unknown>;
  const errors: string[] = [];
  const warnings: string[] = [];
  if (typeof raw.title !== "string" || !raw.title.trim()) errors.push("Title is required.");
  if (raw.set_type !== "quiz") errors.push('set_type must be "quiz".');
  if (!Array.isArray(raw.data) || raw.data.length === 0) errors.push("Data must be a non-empty array of questions.");
  const normalized: QuizQuestion[] = [];
  if (Array.isArray(raw.data)) raw.data.forEach((entry, index) => {
    const label = `Question ${index + 1}`;
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) { errors.push(`${label} must be an object.`); return; }
    const item = entry as Record<string, unknown>;
    if (typeof item.question !== "string" || !item.question.trim()) errors.push(`${label}: question text is required.`);
    if (!Array.isArray(item.options)) { errors.push(`${label}: options must be an array.`); return; }
    if (item.options.length < 2) errors.push(`${label}: needs at least 2 options.`);
    const opts: QuizOption[] = [];
    item.options.forEach((rawOption) => {
      if (typeof rawOption === "string") opts.push(option(rawOption));
      else if (rawOption && typeof rawOption === "object" && !Array.isArray(rawOption)) {
        const obj = rawOption as Record<string, unknown>;
        if (typeof obj.text !== "string" || !obj.text.trim()) errors.push(`${label}: each option needs non-empty text.`);
        if (obj.explanation !== undefined && typeof obj.explanation !== "string") errors.push(`${label}: option explanation must be text.`);
        opts.push(option(typeof obj.text === "string" ? obj.text : "", typeof obj.explanation === "string" ? obj.explanation : ""));
      } else { errors.push(`${label}: each option needs non-empty text.`); opts.push(option("")); }
    });
    if (opts.some((item) => !item.text.trim())) errors.push(`${label}: each option needs non-empty text.`);
    const texts = opts.map((item) => item.text);
    if (new Set(texts).size !== texts.length) errors.push(`${label}: option texts must be unique.`);
    const answer = item.correct_answer;
    if (typeof answer !== "string" || opts.filter((item) => item.text === answer).length !== 1) {
      errors.push(`${label}: correct_answer '${String(answer ?? "")}' doesn't match any option.`);
    }
    const missing = opts.filter((item) => !item.explanation.trim()).length;
    if (missing) warnings.push(`${missing} ${missing === 1 ? "option has" : "options have"} no explanation${missing === 1 ? "" : "s"} (Question ${index + 1}).`);
    normalized.push({ id: id(), question: typeof item.question === "string" ? item.question : "", options: opts, correctOptionId: opts.find((item) => item.text === answer)?.id ?? "" });
  });
  return { quiz: errors.length ? null : { title: raw.title as string, set_type: "quiz", data: normalized }, errors, warnings };
}

export function exportQuiz(quiz: Quiz) {
  return { title: quiz.title, set_type: "quiz" as const, data: quiz.data.map((item) => ({
    question: item.question,
    options: item.options.map(({ text, explanation }) => ({ text, explanation })),
    correct_answer: item.options.find((option) => option.id === item.correctOptionId)?.text ?? "",
  })) };
}

export function validateQuizLocally(value: unknown): string[] { return parseAndValidateQuiz(value).errors; }
