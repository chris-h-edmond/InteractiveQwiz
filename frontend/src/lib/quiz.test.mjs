import test from "node:test";
import assert from "node:assert/strict";
import { parseAndValidateQuiz, exportQuiz, sampleQuiz } from "./quiz.ts";

const newQuiz = {
  title: "Solar system", set_type: "quiz",
  data: [{ question: "Closest to the Sun?", options: [
    { text: "Mercury", explanation: "It orbits nearest the Sun." },
    { text: "Mars", explanation: "Mars is farther away." },
  ], correct_answer: "Mercury" }],
};

test("accepts new object option format and normalizes stable IDs", () => {
  const result = parseAndValidateQuiz(newQuiz);
  assert.deepEqual(result.errors, []);
  assert.ok(result.quiz?.data[0].id);
  assert.ok(result.quiz?.data[0].options.every((option) => option.id));
  assert.equal(result.quiz?.data[0].options.find((option) => option.id === result.quiz?.data[0].correctOptionId)?.text, "Mercury");
  assert.deepEqual(exportQuiz(result.quiz), newQuiz);
});

test("accepts legacy string options with empty explanations", () => {
  const legacy = { ...newQuiz, data: [{ question: "Binary?", options: ["True", "False"], correct_answer: "True" }] };
  const result = parseAndValidateQuiz(legacy);
  assert.deepEqual(result.errors, []);
  assert.equal(result.quiz?.data[0].options[0].explanation, "");
  assert.deepEqual(exportQuiz(result.quiz).data[0].options, [{ text: "True", explanation: "" }, { text: "False", explanation: "" }]);
});

test("missing explanation is a soft warning, not an error", () => {
  const result = parseAndValidateQuiz({ ...newQuiz, data: [{ ...newQuiz.data[0], options: [{ text: "Mercury" }, { text: "Mars", explanation: "" }] }] });
  assert.deepEqual(result.errors, []);
  assert.match(result.warnings[0], /2 options have no explanations/);
});

test("reports a human-readable correct answer mismatch", () => {
  const result = parseAndValidateQuiz({ ...newQuiz, data: [{ ...newQuiz.data[0], correct_answer: "Venus" }] });
  assert.match(result.errors.join(" "), /Question 1: correct_answer 'Venus' doesn't match any option/);
});

test("rejects duplicate option text", () => {
  const result = parseAndValidateQuiz({ ...newQuiz, data: [{ ...newQuiz.data[0], options: [{ text: "Mercury" }, { text: "Mercury" }] }] });
  assert.match(result.errors.join(" "), /Question 1: option texts must be unique/);
});

test("rejects empty data", () => {
  const result = parseAndValidateQuiz({ ...newQuiz, data: [] });
  assert.match(result.errors.join(" "), /Data must be a non-empty array/);
});

test("the loadable sample quiz has an explanation for every option and round-trips", () => {
  const exported = exportQuiz(sampleQuiz);
  assert.ok(exported.data.every((item) => item.options.every((option) => option.explanation.trim())));
  const imported = parseAndValidateQuiz(exported);
  assert.deepEqual(imported.errors, []);
  assert.deepEqual(imported.warnings, []);
  assert.deepEqual(exportQuiz(imported.quiz), exported);
});
