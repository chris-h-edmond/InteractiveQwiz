export type QuizQuestion = {
  question: string;
  options: string[];
  correct_answer: string;
};

export type Quiz = {
  title: string;
  set_type: "quiz";
  data: QuizQuestion[];
};

export const sampleQuiz: Quiz = {
  title: "The curious mind",
  set_type: "quiz",
  data: [
    {
      question: "Which planet has the most moons in our solar system?",
      options: ["Jupiter", "Saturn", "Neptune", "Uranus"],
      correct_answer: "Saturn",
    },
    {
      question: "What is the only mammal capable of true flight?",
      options: ["Flying squirrel", "Sugar glider", "Bat", "Colugo"],
      correct_answer: "Bat",
    },
    {
      question: "Which part of a plant cell captures energy from sunlight?",
      options: ["Mitochondrion", "Chloroplast", "Ribosome", "Nucleus"],
      correct_answer: "Chloroplast",
    },
    {
      question: "What is the smallest prime number?",
      options: ["0", "1", "2", "3"],
      correct_answer: "2",
    },
    {
      question: "Which ocean is the deepest?",
      options: ["Atlantic", "Indian", "Arctic", "Pacific"],
      correct_answer: "Pacific",
    },
  ],
};

export const templateQuiz: Quiz = {
  title: "My new quiz",
  set_type: "quiz",
  data: [
    {
      question: "Write your question here",
      options: ["First option", "Second option", "Third option"],
      correct_answer: "First option",
    },
  ],
};

export function validateQuizLocally(value: unknown): string[] {
  const errors: string[] = [];
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return ["Quiz must be a JSON object."];
  }
  const quiz = value as Record<string, unknown>;
  const allowed = ["title", "set_type", "data"];
  Object.keys(quiz).forEach((key) => {
    if (!allowed.includes(key)) errors.push(`Unexpected field “${key}”.`);
  });
  if (typeof quiz.title !== "string" || !quiz.title.trim()) errors.push("Title must be a non-empty string.");
  if (quiz.set_type !== "quiz") errors.push('set_type must be "quiz".');
  if (!Array.isArray(quiz.data) || quiz.data.length === 0) errors.push("Data must be a non-empty array of questions.");
  if (Array.isArray(quiz.data)) {
    quiz.data.forEach((raw, index) => {
      const label = `Question ${index + 1}`;
      if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
        errors.push(`${label} must be an object.`);
        return;
      }
      const question = raw as Record<string, unknown>;
      Object.keys(question).forEach((key) => {
        if (!["question", "options", "correct_answer"].includes(key)) errors.push(`${label} has unexpected field “${key}”.`);
      });
      if (typeof question.question !== "string" || !question.question.trim()) errors.push(`${label} needs a question.`);
      if (!Array.isArray(question.options) || question.options.length < 2 || question.options.some((option) => typeof option !== "string" || !option.trim())) {
        errors.push(`${label} needs at least two non-empty string options.`);
      } else {
        if (new Set(question.options).size !== question.options.length) errors.push(`${label} options must be unique.`);
        if (typeof question.correct_answer !== "string" || question.options.filter((option) => option === question.correct_answer).length !== 1) {
          errors.push(`${label} correct_answer must match exactly one option.`);
        }
      }
    });
  }
  return errors;
}
