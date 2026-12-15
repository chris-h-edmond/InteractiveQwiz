"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Braces, Check, CheckCircle2, ChevronRight, Clipboard, FlaskConical, Github, Linkedin, Plus, RotateCcw, Sparkles, Trash2, X, XCircle } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { exportQuiz, parseAndValidateQuiz, sampleQuiz, templateQuiz, type Quiz, type QuizOption } from "@/lib/quiz";

type Screen = "landing" | "edit" | "preview" | "play" | "results";
type CreatorMode = "json" | "builder";
type DraftQuestion = { id: string; question: string; options: QuizOption[]; correctOptionId: string };
const makeDraft = (question = "", options: QuizOption[] = [{ id: crypto.randomUUID(), text: "", explanation: "" }, { id: crypto.randomUUID(), text: "", explanation: "" }], correctOptionId = options[0]?.id ?? "", id = crypto.randomUUID()): DraftQuestion => ({ id, question, options, correctOptionId });
const normalizeDraft = (value: unknown): DraftQuestion => {
  const item = value && typeof value === "object" ? value as Record<string, unknown> : {};
  const options = Array.isArray(item.options) ? item.options.map((raw): QuizOption => {
    const option = raw && typeof raw === "object" ? raw as Record<string, unknown> : {};
    return { id: typeof option.id === "string" && option.id ? option.id : crypto.randomUUID(), text: typeof option.text === "string" ? option.text : "", explanation: typeof option.explanation === "string" ? option.explanation : "" };
  }) : [];
  while (options.length < 2) options.push({ id: crypto.randomUUID(), text: "", explanation: "" });
  return { id: typeof item.id === "string" && item.id ? item.id : crypto.randomUUID(), question: typeof item.question === "string" ? item.question : "", options, correctOptionId: typeof item.correctOptionId === "string" ? item.correctOptionId : options[0].id };
};
const pretty = (quiz: Quiz) => JSON.stringify(exportQuiz(quiz), null, 2);
const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/chrisharrisedmond/", Icon: Linkedin },
  { label: "GitHub", href: "https://github.com/chris-h-edmond/InteractiveQwiz", Icon: Github },
];
const particles = Array.from({ length: 86 }, (_, index) => ({
  x: (index * 47 + 9) % 99,
  y: (index * 71 + 17) % 97,
  delay: -((index * 13) % 83) / 10,
  duration: 4 + ((index * 7) % 70) / 10,
}));

function ScienceBackdrop() {
  return (
    <div className="science-backdrop" aria-hidden="true">
      <div className="particle-cloud">{particles.map((particle, index) => <i key={index} style={{ left: `${particle.x}%`, top: `${particle.y}%`, animationDelay: `${particle.delay}s`, animationDuration: `${particle.duration}s` }} />)}</div>
      <svg className="science-mark math-mark" viewBox="0 0 48 48" fill="none"><path d="M11 13h27L19 36h19M11 24h9" /><circle cx="12" cy="13" r="1.5" /><circle cx="38" cy="36" r="1.5" /></svg>
      <svg className="science-mark molecule-mark" viewBox="0 0 56 56" fill="none"><path d="m15 17 14 8 13-8M29 25v16m0-16L15 34" /><circle cx="15" cy="17" r="5" /><circle cx="42" cy="17" r="5" /><circle cx="29" cy="25" r="5" /><circle cx="15" cy="34" r="5" /><circle cx="29" cy="41" r="5" /></svg>
      <svg className="science-mark flask-mark" viewBox="0 0 48 48" fill="none"><path d="M18 8h12M21 8v13L11 38a3 3 0 0 0 3 4h20a3 3 0 0 0 3-4L27 21V8M16 33h17M20 28h10" /><path d="m19 37 4-3 4 3 4-2" /></svg>
      <svg className="science-mark atom-mark" viewBox="0 0 56 56" fill="none"><ellipse cx="28" cy="28" rx="22" ry="9" /><ellipse cx="28" cy="28" rx="22" ry="9" transform="rotate(60 28 28)" /><ellipse cx="28" cy="28" rx="22" ry="9" transform="rotate(120 28 28)" /><circle cx="28" cy="28" r="3" fill="currentColor" /></svg>
      <svg className="science-mark pi-mark" viewBox="0 0 48 48" fill="none"><path d="M10 15h28M20 15v20c0 3 2 5 5 5M32 15v25" /><circle cx="20" cy="15" r="2" /><circle cx="32" cy="15" r="2" /></svg>
      <svg className="science-mark atom-small" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="4" /><ellipse cx="24" cy="24" rx="19" ry="8" transform="rotate(35 24 24)" /><ellipse cx="24" cy="24" rx="19" ry="8" transform="rotate(-35 24 24)" /></svg>
      <svg className="science-mark dna-mark" viewBox="0 0 56 56" fill="none"><path d="M15 8c27 10 0 30 27 40M42 8C15 18 42 38 15 48M20 13h16M18 21h20M18 34h20M20 43h16" /></svg>
      <svg className="science-mark beaker-mark" viewBox="0 0 48 48" fill="none"><path d="M17 8h14M20 8v13L11 37a3 3 0 0 0 3 4h20a3 3 0 0 0 3-4l-9-16V8M16 32h16" /><circle cx="21" cy="28" r="1" /><circle cx="27" cy="35" r="1.4" /></svg>
      <svg className="science-mark graph-mark" viewBox="0 0 56 56" fill="none"><path d="M9 46h39M13 43V11M14 39l10-12 8 5 14-18" /><circle cx="24" cy="27" r="2.5" /><circle cx="32" cy="32" r="2.5" /><circle cx="46" cy="14" r="2.5" /></svg>
      <svg className="science-mark hex-mark" viewBox="0 0 56 56" fill="none"><path d="m18 8 12 7v14l-12 7-12-7V15l12-7Zm22 12 10 6v12l-10 6-10-6" /><circle cx="18" cy="22" r="3" /><circle cx="40" cy="34" r="3" /></svg>
      <svg className="science-mark orbit-mark" viewBox="0 0 56 56" fill="none"><circle cx="28" cy="28" r="3" fill="currentColor" /><ellipse cx="28" cy="28" rx="22" ry="8" transform="rotate(26 28 28)" /><ellipse cx="28" cy="28" rx="22" ry="8" transform="rotate(-26 28 28)" /><circle cx="11" cy="20" r="2" fill="currentColor" /></svg>
      <svg className="science-mark spark-mark" viewBox="0 0 56 56" fill="none"><path d="M28 5v18m0 10v18M5 28h18m10 0h18M12 12l12 12m8 8 12 12m0-32L32 24m-8 8L12 44" /><circle cx="28" cy="28" r="5" /></svg>
      <svg className="science-mark wave-mark" viewBox="0 0 56 56" fill="none"><path d="M6 30c8 0 8-17 16-17s8 30 16 30 8-17 12-17" /><path d="M6 45h44" /></svg>
      <svg className="science-mark compass-mark" viewBox="0 0 56 56" fill="none"><circle cx="28" cy="28" r="20" /><path d="m36 19-5 12-12 6 5-12 12-6Z" /><circle cx="28" cy="28" r="2" /></svg>
      <svg className="science-mark tiny-molecule" viewBox="0 0 48 48" fill="none"><path d="m12 14 12 8 12-7M24 22l-2 14m2-14 11 13" /><circle cx="12" cy="14" r="4" /><circle cx="36" cy="15" r="4" /><circle cx="24" cy="22" r="4" /><circle cx="22" cy="36" r="4" /><circle cx="35" cy="35" r="4" /></svg>
    </div>
  );
}

export default function Home() {
  const draftIdPrefix = useId();
  const [source, setSource] = useState("");
  const [creatorMode, setCreatorMode] = useState<CreatorMode>("json");
  const [builderTitle, setBuilderTitle] = useState("");
  const [builderQuestions, setBuilderQuestions] = useState<DraftQuestion[]>([makeDraft("", undefined, undefined, `${draftIdPrefix}-question-1`)]);
  const [openQuestionId, setOpenQuestionId] = useState<string | null>(`${draftIdPrefix}-question-1`);
  const [undoQuestion, setUndoQuestion] = useState<{ question: DraftQuestion; index: number } | null>(null);
  const [toast, setToast] = useState("");
  const questionRefs = useRef<Record<string, HTMLElement | null>>({});
  const textareaRefs = useRef<Record<string, HTMLTextAreaElement | null>>({});
  const [restored, setRestored] = useState(false);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [screen, setScreen] = useState<Screen>("landing");
  const [issues, setIssues] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>([]);
  const [copied, setCopied] = useState(false);
  const reducedMotion = useReducedMotion();
  const parseResult = useMemo(() => source.trim() ? parseAndValidateQuiz(source) : { quiz: null, errors: [], warnings: [] }, [source]);
  const localIssues = parseResult.errors;
  const questionProblems = (draft: DraftQuestion) => {
    const problems: string[] = [];
    const questionText = typeof draft?.question === "string" ? draft.question : "";
    const options = Array.isArray(draft?.options) ? draft.options : [];
    if (!questionText.trim()) problems.push("Question text is empty");
    if (options.filter((option) => typeof option?.text === "string" && option.text.trim()).length < 2) problems.push("Add at least two non-empty options");
    if (!options.some((option) => option?.id === draft.correctOptionId && typeof option.text === "string" && option.text.trim())) problems.push("Select a non-empty correct answer");
    const seen = new Set<string>();
    if (options.some((option) => { const value = typeof option?.text === "string" ? option.text.trim() : ""; if (!value) return false; if (seen.has(value)) return true; seen.add(value); return false; })) problems.push("Option text must be unique");
    return problems;
  };
  const invalidCount = builderQuestions.filter((draft) => questionProblems(draft).length).length;

  useEffect(() => {
    try {
      const saved = localStorage.getItem("interactiveqwizer-draft");
      if (saved) {
        const draft = JSON.parse(saved) as { title?: string; questions?: DraftQuestion[]; mode?: CreatorMode; source?: string };
        if (Array.isArray(draft.questions) && draft.questions.length) {
          const restoredQuestions = draft.questions.map(normalizeDraft);
          setBuilderQuestions(restoredQuestions);
          setOpenQuestionId(restoredQuestions[0].id);
        }
        if (typeof draft.title === "string") setBuilderTitle(draft.title);
        if (typeof draft.source === "string") setSource(draft.source);
        if (draft.mode === "json" || draft.mode === "builder") setCreatorMode(draft.mode);
      }
    } catch { /* Ignore malformed local drafts. */ }
    setRestored(true);
  }, []);
  useEffect(() => {
    if (!restored || (screen !== "play" && screen !== "results")) return;
    const timer = window.setTimeout(() => { try { localStorage.setItem("interactiveqwizer-draft", JSON.stringify({ title: builderTitle, questions: builderQuestions, mode: creatorMode, source })); } catch { /* Storage may be unavailable or full. */ } }, 350);
    return () => window.clearTimeout(timer);
  }, [builderTitle, builderQuestions, creatorMode, source, restored]);
  useEffect(() => {
    if (creatorMode !== "builder") return;
    setSource(pretty({ title: builderTitle, set_type: "quiz", data: builderQuestions.map(({ id, question, options, correctOptionId }) => ({ id, question, options, correctOptionId })) }));
  }, [builderTitle, builderQuestions, creatorMode]);
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 5000);
    return () => window.clearTimeout(timer);
  }, [toast]);
  useEffect(() => {
    if (!restored) return;
    try { localStorage.setItem("interactiveqwizer-progress", JSON.stringify({ quiz, questionIndex, answers, screen })); } catch { /* Storage may be unavailable or full. */ }
  }, [quiz, questionIndex, answers, screen, restored]);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("interactiveqwizer-progress");
      if (!saved) return;
      const progress = JSON.parse(saved) as { quiz?: Quiz; questionIndex?: number; answers?: (string | null)[]; screen?: Screen };
      if (progress.quiz && Array.isArray(progress.quiz.data) && (progress.screen === "play" || progress.screen === "results")) {
        setQuiz(progress.quiz); setQuestionIndex(Math.min(progress.questionIndex ?? 0, progress.quiz.data.length - 1));
        setAnswers(Array.isArray(progress.answers) ? progress.answers : Array(progress.quiz.data.length).fill(null)); setScreen(progress.screen);
      }
    } catch { /* Ignore malformed saved progress. */ }
  }, []);

  const question = quiz?.data[questionIndex];
  const answered = answers[questionIndex] !== null && answers[questionIndex] !== undefined;
  const correctCount = quiz ? answers.reduce((sum, answer, index) => sum + (answer === quiz.data[index]?.correctOptionId ? 1 : 0), 0) : 0;
  const selected = answers[questionIndex];

  useEffect(() => {
    if (screen !== "play" || !quiz) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || (event.target instanceof HTMLElement && (event.target.isContentEditable || ["INPUT", "TEXTAREA", "BUTTON", "SELECT"].includes(event.target.tagName)))) return;
      if (!answered && /^[1-4a-d]$/i.test(event.key)) {
        const idx = /^\d$/.test(event.key) ? Number(event.key) - 1 : event.key.toLowerCase().charCodeAt(0) - 97;
        const option = question?.options[idx]; if (option) { event.preventDefault(); chooseAnswer(option.id); }
      } else if (answered && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); moveQuestion(1); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [screen, quiz, questionIndex, answered, question]);

  function loadQuiz(value: Quiz) {
    setSource(pretty(value));
    setCreatorMode("json");
    setBuilderTitle(value.title);
    setBuilderQuestions(value.data.map((question) => {
      const options = question.options.map((item) => ({ ...item, id: crypto.randomUUID() }));
      const answerText = question.options.find((item) => item.id === question.correctOptionId)?.text;
      return makeDraft(question.question, options, options.find((item) => item.text === answerText)?.id, question.id);
    }));
    setIssues([]);
  }

  function validateAndPreview(input: unknown = source) {
    setIssues([]);
    setBusy(true);
    const result = parseAndValidateQuiz(input);
    if (result.errors.length || !result.quiz) { setIssues(result.errors); setBusy(false); return; }
    const readyQuiz = result.quiz;
    setBuilderTitle(readyQuiz.title);
    setBuilderQuestions(readyQuiz.data.map((item) => makeDraft(item.question, item.options.map((option) => ({ ...option })), item.correctOptionId, item.id)));
    setQuiz(readyQuiz);
    setBusy(false);
    setScreen("preview");
  }

  function createFromBuilder() {
    const value: Quiz = { title: builderTitle, set_type: "quiz", data: builderQuestions.map(({ id, question, options, correctOptionId }) => ({ id, question, options, correctOptionId })) };
    validateAndPreview(exportQuiz(value));
  }

  function updateBuilderQuestion(id: string, update: (question: DraftQuestion) => DraftQuestion) {
    setBuilderQuestions((questions) => questions.map((question) => question.id === id ? update(question) : question));
  }

  function openQuestion(id: string, focus = false) {
    setOpenQuestionId(id);
    requestAnimationFrame(() => {
      questionRefs.current[id]?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "nearest" });
      if (focus) textareaRefs.current[id]?.focus({ preventScroll: true });
    });
  }

  function addQuestion() {
    const next = makeDraft();
    setBuilderQuestions((questions) => [...questions, next]);
    openQuestion(next.id, true);
  }

  function deleteQuestion(id: string) {
    const index = builderQuestions.findIndex((item) => item.id === id);
    if (index < 0 || builderQuestions.length <= 1) return;
    const removed = builderQuestions[index];
    setBuilderQuestions((questions) => questions.filter((item) => item.id !== id));
    if (openQuestionId === id) setOpenQuestionId(null);
    setUndoQuestion({ question: removed, index });
    setToast("Question deleted");
  }

  function undoDelete() {
    if (!undoQuestion) return;
    const { question, index } = undoQuestion;
    setBuilderQuestions((questions) => [...questions.slice(0, index), question, ...questions.slice(index)]);
    setUndoQuestion(null);
    setToast("");
    openQuestion(question.id, true);
  }

  function duplicateQuestion(id: string) {
    const index = builderQuestions.findIndex((item) => item.id === id);
    if (index < 0) return;
    const copyOptions = builderQuestions[index].options.map((item) => ({ ...item, id: crypto.randomUUID() }));
    const copy = makeDraft(builderQuestions[index].question, copyOptions, copyOptions.find((item) => item.text === builderQuestions[index].options.find((opt) => opt.id === builderQuestions[index].correctOptionId)?.text)?.id);
    setBuilderQuestions((questions) => [...questions.slice(0, index + 1), copy, ...questions.slice(index + 1)]);
    openQuestion(copy.id, true);
  }

  function syncFromJson() {
    try {
      const parsed = parseAndValidateQuiz(source).quiz;
      if (parsed) setBuilderQuestions(parsed.data.map((item) => makeDraft(item.question, item.options.map((option) => ({ ...option })), item.correctOptionId, item.id)));
    } catch { /* Keep the current builder draft while JSON is incomplete. */ }
  }

  function startQuiz() {
    if (!quiz) return;
    setAnswers(Array(quiz.data.length).fill(null));
    setQuestionIndex(0);
    setScreen("play");
  }

  function retryWrongAnswers() {
    if (!quiz) return;
    const wrong = quiz.data.filter((item, index) => answers[index] !== item.correctOptionId);
    if (!wrong.length) return;
    setQuiz({ ...quiz, data: wrong }); setAnswers(Array(wrong.length).fill(null)); setQuestionIndex(0); setScreen("play");
  }

  function chooseAnswer(answer: string) {
    if (!quiz || answers[questionIndex] !== null && answers[questionIndex] !== undefined) return;
    const updated = [...answers];
    updated[questionIndex] = answer;
    setAnswers(updated);
  }

  function moveQuestion(delta: number) {
    if (!quiz) return;
    const next = questionIndex + delta;
    if (next >= quiz.data.length) setScreen("results");
    else setQuestionIndex(Math.max(0, next));
  }

  async function copyTemplate() {
    try {
      await navigator.clipboard.writeText(JSON.stringify(templateQuiz, null, 2));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const parsed = parseAndValidateQuiz(templateQuiz);
      if (parsed.quiz) loadQuiz(parsed.quiz);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  }

  const motionVariants = reducedMotion ? {} : { initial: { opacity: 0, y: 9 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -6 } };

  return (
    <main className="app-shell">
      <ScienceBackdrop />
      <AnimatePresence mode="wait" initial={false}>
        {screen === "landing" && (
          <motion.section className="landing-panel" key="landing" {...motionVariants} transition={{ duration: reducedMotion ? 0 : .3 }}>
            <div className="landing-mark"><Image src="/interactiveqwizer-logo.png" alt="InteractiveQwizer logo" width={1254} height={1254} priority /></div>
            <span className="landing-overline">INTERACTIVE QUIZ STUDIO</span>
            <h1>Interactive<span>Qwizer</span></h1>
            <p>Start qwizing yourself now.</p>
            <button type="button" className="primary-button landing-button" onClick={() => { setCreatorMode("json"); setScreen("edit"); }}>
              Start qwizing <ArrowRight size={17} />
            </button>
          </motion.section>
        )}

        {screen === "edit" && (
          <motion.section className="editor-panel" key="edit" {...motionVariants} transition={{ duration: reducedMotion ? 0 : .25 }}>
            <div className="panel-heading">
              <span className="panel-kicker"><Image className="brand-image" src="/interactiveqwizer-logo.png" alt="" width={28} height={28} /> InteractiveQwizer</span>
              <h1>CREATE A QUIZ</h1>
              <p>Write your questions or import a quiz you already have.</p>
            </div>

            <div className="creator-tabs" role="tablist" aria-label="Quiz creation method">
              <button type="button" role="tab" aria-selected={creatorMode === "json"} className={creatorMode === "json" ? "active" : ""} onClick={() => { setCreatorMode("json"); setIssues([]); }}><Braces size={14} /> Import JSON</button>
              <button type="button" role="tab" aria-selected={creatorMode === "builder"} className={creatorMode === "builder" ? "active" : ""} onClick={() => { syncFromJson(); setCreatorMode("builder"); setIssues([]); }}>Build a quiz</button>
            </div>

            {creatorMode === "json" && <div className="template-prompt">
              <p><strong>Need questions?</strong> Copy this template, paste it into GPT, and ask it to create a quiz on your topic.</p>
              <button type="button" className={`template-button ${copied ? "copied" : ""}`} onClick={copyTemplate}>{copied ? <CheckCircle2 size={15} /> : <Clipboard size={15} />}{copied ? "Template copied" : "Copy template"}</button>
            </div>}

            {creatorMode === "builder" ? <div className="quiz-builder" role="tabpanel">
              <label className="field-label" htmlFor="quiz-title">Quiz title</label>
              <input id="quiz-title" className="builder-input title-input" value={builderTitle} placeholder="e.g. The solar system" onChange={(event) => setBuilderTitle(event.target.value)} />
              <div className="builder-section-heading"><div><h2>Your questions</h2><span>{builderQuestions.length} {builderQuestions.length === 1 ? "question" : "questions"} · {invalidCount ? `${invalidCount} needs attention` : "All ready"}</span><span className="explanation-summary">{builderQuestions.reduce((sum, draft) => sum + draft.options.filter((item) => !item.explanation.trim()).length, 0)} without explanations</span></div><div className="builder-bulk-actions"><button type="button" onClick={() => setOpenQuestionId("all")}>Expand all</button><button type="button" onClick={() => setOpenQuestionId(null)}>Collapse all</button></div></div>
              <div className="builder-question-list">{builderQuestions.map((draft, questionIndex) => {
                const expanded = openQuestionId === "all" || openQuestionId === draft.id;
                const problems = questionProblems(draft);
                const optionsCount = draft.options.filter((item) => item.text.trim()).length;
                const panelId = `question-panel-${draft.id}`;
                return <section className={`builder-question ${expanded ? "expanded" : "collapsed"}`} key={draft.id} ref={(node) => { questionRefs.current[draft.id] = node; }}>
                  <div className="builder-question-head">
                    <button id={`question-header-${draft.id}`} type="button" className="question-toggle" aria-expanded={expanded} aria-controls={panelId} onClick={() => openQuestion(expanded && openQuestionId !== "all" ? "" : draft.id)}>
                      <span className={`question-chevron ${expanded ? "open" : ""}`} aria-hidden="true"><ChevronRight size={15} strokeWidth={2.5} /></span><strong>Question {questionIndex + 1}</strong><span className="question-summary-text">{draft.question.trim() || "Untitled question"}</span><span className="option-count">{optionsCount} {optionsCount === 1 ? "option" : "options"}</span>
                      <span className={`question-status ${problems.length ? "invalid" : "valid"}`} title={problems.join("; ") || "Question is valid"} aria-label={problems.length ? `Needs attention: ${problems.join(", ")}` : "Valid question"}>{problems.length ? <><XCircle size={15} /><span className="sr-only">Needs attention: {problems.join(", ")}</span></> : <><CheckCircle2 size={15} /><span className="sr-only">Valid</span></>}</span>
                    </button>
                    <div className="question-head-actions"><button type="button" className="icon-button" aria-label={`Duplicate question ${questionIndex + 1}`} title="Duplicate question" onClick={() => duplicateQuestion(draft.id)}><Clipboard size={14} /></button><button type="button" className="icon-button" aria-label={`Delete question ${questionIndex + 1}`} title="Delete question" disabled={builderQuestions.length === 1} onClick={() => deleteQuestion(draft.id)}><Trash2 size={15} /></button></div>
                  </div>
                  <div id={panelId} className="question-panel" role="region" aria-labelledby={`question-header-${draft.id}`} aria-hidden={!expanded} inert={!expanded}>
                    <div className="question-panel-inner">
                      <label className="field-label" htmlFor={`question-${draft.id}`}>Question text</label>
                      <textarea ref={(node) => { textareaRefs.current[draft.id] = node; }} id={`question-${draft.id}`} rows={2} className="builder-input question-input" value={draft.question} placeholder="Write your question" onFocus={(event) => { event.currentTarget.style.height = "auto"; event.currentTarget.style.height = `${event.currentTarget.scrollHeight}px`; }} onChange={(event) => { const area = event.currentTarget; area.style.height = "auto"; area.style.height = `${area.scrollHeight}px`; updateBuilderQuestion(draft.id, (question) => ({ ...question, question: area.value })); }} />
                      {problems.length > 0 && <p className="question-problems" role="note">{problems.join(" · ")}</p>}
                      {!problems.length && draft.options.some((item) => !item.explanation.trim()) && <p className="question-soft-hint" role="note">Some options have no explanation. Add them if you’d like to give feedback after answering.</p>}
                      <div className="options-heading"><span>Answer options</span><span>Choose the correct answer</span></div>
                      <div className="builder-options">{draft.options.map((option, optionIndex) => <div className="builder-option-row" key={option.id}>
                        <input type="radio" name={`correct-${draft.id}`} aria-label={`Mark option ${optionIndex + 1} as correct`} checked={draft.correctOptionId === option.id} onChange={() => updateBuilderQuestion(draft.id, (item) => ({ ...item, correctOptionId: option.id }))} />
                        <div className="option-editor-fields"><input className="builder-input option-input" aria-label={`Question ${questionIndex + 1}, option ${optionIndex + 1}`} value={option.text} placeholder={`Option ${optionIndex + 1}`} onKeyDown={(event) => {
                          if (event.key === "Enter" && optionIndex === draft.options.length - 1) { event.preventDefault(); const added = { id: crypto.randomUUID(), text: "", explanation: "" }; updateBuilderQuestion(draft.id, (item) => ({ ...item, options: [...item.options, added] })); requestAnimationFrame(() => document.querySelector<HTMLInputElement>(`[aria-label="Question ${questionIndex + 1}, option ${optionIndex + 2}"]`)?.focus()); }
                          if (event.key === "Backspace" && !option.text.trim() && draft.options.length > 2) { event.preventDefault(); updateBuilderQuestion(draft.id, (item) => ({ ...item, options: item.options.filter((entry) => entry.id !== option.id), correctOptionId: item.correctOptionId === option.id ? item.options.find((entry) => entry.id !== option.id)?.id ?? "" : item.correctOptionId })); requestAnimationFrame(() => document.querySelector<HTMLInputElement>(`[aria-label="Question ${questionIndex + 1}, option ${Math.max(1, optionIndex)}"]`)?.focus()); }
                        }} onChange={(event) => updateBuilderQuestion(draft.id, (item) => ({ ...item, options: item.options.map((entry) => entry.id === option.id ? { ...entry, text: event.target.value } : entry) }))} />
                        <label className="explanation-field">Explanation (shown after answering)<textarea className="builder-input explanation-input" rows={1} aria-label={`Question ${questionIndex + 1}, option ${optionIndex + 1} explanation`} value={option.explanation} placeholder="Add an explanation (optional)" onFocus={(event) => { const area = event.currentTarget; area.style.height = "auto"; area.style.height = `${area.scrollHeight}px`; }} onChange={(event) => { const area = event.currentTarget; area.style.height = "auto"; area.style.height = `${area.scrollHeight}px`; updateBuilderQuestion(draft.id, (item) => ({ ...item, options: item.options.map((entry) => entry.id === option.id ? { ...entry, explanation: area.value } : entry) })); }} /></label></div>
                        <button type="button" className="icon-button" aria-label={`Remove option ${optionIndex + 1}`} title="Remove option" disabled={draft.options.length <= 2} onClick={() => updateBuilderQuestion(draft.id, (item) => ({ ...item, options: item.options.filter((entry) => entry.id !== option.id), correctOptionId: item.correctOptionId === option.id ? item.options.find((entry) => entry.id !== option.id)?.id ?? "" : item.correctOptionId }))}><X size={15} /></button>
                      </div>)}</div>
                      <button type="button" className="add-option-button" onClick={() => updateBuilderQuestion(draft.id, (item) => ({ ...item, options: [...item.options, { id: crypto.randomUUID(), text: "", explanation: "" }] }))}><Plus size={14} /> Add answer option</button>
                      <button type="button" className="convert-boolean" onClick={() => { const options = [{ id: crypto.randomUUID(), text: "True", explanation: "" }, { id: crypto.randomUUID(), text: "False", explanation: "" }]; updateBuilderQuestion(draft.id, (item) => ({ ...item, options, correctOptionId: options[0].id })); }}>Convert to True/False</button>
                    </div>
                  </div>
                </section>;
              })}</div>
              <div className="builder-sticky-bar"><button type="button" className="secondary-button" onClick={addQuestion}><Plus size={15} /> Add question</button><button type="button" className="primary-button" aria-disabled={invalidCount > 0} onClick={() => { const firstInvalid = builderQuestions.find((item) => questionProblems(item).length); if (firstInvalid) { setOpenQuestionId(firstInvalid.id); openQuestion(firstInvalid.id); return; } createFromBuilder(); }} title={invalidCount ? "Complete all questions to start the quiz" : "Start quiz"}>Start quiz <ArrowRight size={15} /></button></div>
              {toast && <div className="undo-toast" role="status">{toast}{undoQuestion && <button type="button" onClick={undoDelete}>Undo</button>}</div>}
            </div> : <div className="json-import" role="tabpanel">
              <label className="field-label" htmlFor="quiz-json">Paste quiz JSON</label>
              <textarea id="quiz-json" className="quiz-input" aria-label="Paste quiz JSON" spellCheck={false} value={source} placeholder={'{\n  "title": "My quiz",\n  "set_type": "quiz",\n  "data": [...]\n}'} onChange={(event) => { setSource(event.target.value); setIssues([]); }} onKeyDown={(event) => {
                if (event.key === "Tab") {
                  event.preventDefault();
                  const area = event.currentTarget;
                  const { selectionStart, selectionEnd } = area;
                  setSource(`${source.slice(0, selectionStart)}  ${source.slice(selectionEnd)}`);
                  requestAnimationFrame(() => { area.selectionStart = area.selectionEnd = selectionStart + 2; });
                }
              }} />
              <div className="input-status" aria-live="polite">
                {source.trim() && <><span className={`validation-inline ${localIssues.length ? "invalid" : "valid"}`}>{localIssues.length ? <XCircle size={13} /> : <CheckCircle2 size={13} />}{localIssues.length ? "Check your JSON" : "Looks good"}</span>{localIssues.length > 0 && <ul className="json-validation-errors">{localIssues.map((issue) => <li key={issue}>{issue}</li>)}</ul>}{!localIssues.length && parseResult.warnings.length > 0 && <span className="json-soft-warning">{parseResult.warnings.length === 1 ? parseResult.warnings[0] : `${parseResult.warnings.length} questions have options without explanations.`}</span>}</>}
              </div>
            </div>}

            {issues.length > 0 && <div className="error-box" role="alert"><strong>Almost there</strong><ul>{issues.map((issue, index) => <li key={index}>{issue}</li>)}</ul></div>}

            <button className="primary-button create-button" onClick={creatorMode === "builder" ? createFromBuilder : () => validateAndPreview()} disabled={busy}>{busy ? "Checking your quiz…" : <>Create quiz <ArrowRight size={16} /></>}</button>
            <button className="sample-button" onClick={() => loadQuiz(sampleQuiz)}><FlaskConical size={14} /> Load a sample quiz</button>
          </motion.section>
        )}

        {screen === "preview" && quiz && (
          <motion.section className="subscreen" key="preview" {...motionVariants} transition={{ duration: reducedMotion ? 0 : .24 }}>
            <div className="screen-top"><button className="text-button" onClick={() => setScreen("edit")}><ArrowLeft size={15} /> {creatorMode === "builder" ? "Edit quiz" : "Edit JSON"}</button><span className="screen-brand"><Image className="brand-image" src="/interactiveqwizer-logo.png" alt="" width={20} height={20} /> InteractiveQwizer</span></div>
            <div className="preview-head"><div><div className="eyebrow">ONE LAST LOOK</div><h1>Ready when you are.</h1><p className="intro">Here’s how your quiz will look before you begin.</p></div></div>
            <div className="preview-card">
              <div className="preview-title-row"><div><div className="eyebrow" style={{ fontSize: 9 }}>QUIZ PREVIEW</div><h2>{quiz.title}</h2></div><span className="count-label">{quiz.data.length} {quiz.data.length === 1 ? "question" : "questions"}</span></div>
              <div className="preview-list">{quiz.data.map((item, index) => <article key={item.id} className="preview-question"><span className="preview-index">{String(index + 1).padStart(2, "0")}</span><div><h3>{item.question}</h3><div className="preview-options">{item.options.map((option) => <span key={option.id} className="preview-option">{option.text}</span>)}</div></div></article>)}</div>
            </div>
            <div className="preview-footer"><span className="actions-hint">You’ll get feedback after each answer.</span><button className="primary-button" onClick={startQuiz}>Start quiz <ArrowRight size={15} /></button></div>
          </motion.section>
        )}

        {screen === "play" && quiz && question && (
          <motion.section className="subscreen quiz-shell" key="play" {...motionVariants} transition={{ duration: reducedMotion ? 0 : .24 }}>
            <div className="screen-top"><button className="text-button" onClick={() => setScreen("preview")}><ArrowLeft size={15} /> Leave quiz</button><span className="screen-brand"><Image className="brand-image" src="/interactiveqwizer-logo.png" alt="" width={20} height={20} /> InteractiveQwizer</span></div>
            <div className="quiz-topline"><span className="eyebrow">{quiz.title}</span><span>{questionIndex + 1} of {quiz.data.length}</span></div>
            <div className="progress-track" role="progressbar" aria-valuenow={questionIndex + 1} aria-valuemin={0} aria-valuemax={quiz.data.length}><div className="progress-fill" style={{ width: `${((questionIndex + 1) / quiz.data.length) * 100}%` }} /></div>
            <AnimatePresence mode="wait" initial={false}><motion.div key={questionIndex} initial={reducedMotion ? false : { opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={reducedMotion ? undefined : { opacity: 0, x: -8 }} transition={{ duration: reducedMotion ? 0 : .2 }}>
              <div className="quiz-card"><div className="question-kicker">QUESTION {String(questionIndex + 1).padStart(2, "0")}</div><h2 className="question-title">{question.question}</h2>
                {!answered && <div className="answer-list" role="group" aria-label="Answer options">{question.options.map((option, index) => <button key={option.id} aria-pressed={selected === option.id} className="answer-option" onClick={() => chooseAnswer(option.id)}><span className="answer-letter">{String.fromCharCode(65 + index)}</span><span className="answer-text">{option.text}</span><span className="answer-icon" /></button>)}</div>}
                {answered && <motion.div initial={reducedMotion ? false : { opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : .18 }} className="answer-feedback-region" aria-live="polite">
                  <p className={`feedback-status ${selected === question.correctOptionId ? "correct" : "incorrect"}`}>{selected === question.correctOptionId ? "Correct!" : "Not quite"}</p>
                  <div className="feedback-list">{question.options.map((option) => {
                    const correct = option.id === question.correctOptionId; const picked = option.id === selected;
                    const style = correct ? "correct" : picked ? "picked-wrong" : "muted-wrong";
                    return <div key={option.id} className={`feedback-option ${style}`}><span className="feedback-option-icon" aria-hidden="true">{correct ? <Check size={15} /> : <X size={15} />}</span><span className="sr-only">{correct ? "Correct answer" : picked ? "Your answer, incorrect" : "Incorrect"}</span><div><span className="feedback-option-text">{option.text}</span>{option.explanation.trim() && <p className="feedback-explanation">{option.explanation}</p>}</div></div>;
                  })}</div>
                </motion.div>}
              </div>
            </motion.div></AnimatePresence>
            <div className="quiz-controls"><button className="text-button" onClick={() => moveQuestion(-1)} disabled={questionIndex === 0}><ArrowLeft size={14} /> Previous</button><div className="next-control"><button className="primary-button" onClick={() => moveQuestion(1)} disabled={!answered}>{questionIndex === quiz.data.length - 1 ? "See results" : "Next question"} <ArrowRight size={14} /></button>{!answered && <small>Select an answer to continue.</small>}</div></div>
          </motion.section>
        )}

        {screen === "results" && quiz && (
          <motion.section className="subscreen results-wrap" key="results" {...motionVariants} transition={{ duration: reducedMotion ? 0 : .3 }}>
            <div className="screen-top"><button className="text-button" onClick={() => setScreen("edit")}><ArrowLeft size={15} /> New quiz</button><span className="screen-brand"><Image className="brand-image" src="/interactiveqwizer-logo.png" alt="" width={20} height={20} /> InteractiveQwizer</span></div>
            <div className="eyebrow">QUIZ COMPLETE</div><h1>Look how far you got.</h1><p className="intro">Here’s how this round went.</p>
            <div className="result-card"><div className="result-hero"><div><h2>{correctCount === quiz.data.length ? "A perfect round." : correctCount >= quiz.data.length / 2 ? "Nicely done." : "Keep that curiosity."}</h2><p>You finished “{quiz.title}”</p></div><div className="score-ring" style={{ "--score-angle": `${(correctCount / quiz.data.length) * 360}deg` } as React.CSSProperties}><div className="score-inner"><strong>{Math.round((correctCount / quiz.data.length) * 100)}%</strong><span>ACCURACY</span></div></div></div>
              <div className="result-stats"><div className="stat"><strong>{correctCount}<span> / {quiz.data.length}</span></strong><span>Correct answers</span></div><div className="stat"><strong>{quiz.data.length - correctCount}</strong><span>To revisit</span></div><div className="stat"><strong>{quiz.data.length}</strong><span>Questions explored</span></div></div>
              <h3 className="review-title">Your answers</h3>{quiz.data.map((item, index) => { const right = answers[index] === item.correctOptionId; const answerText = item.options.find((option) => option.id === answers[index])?.text ?? "Not answered"; const correctText = item.options.find((option) => option.id === item.correctOptionId)?.text ?? ""; return <div className="review-item" key={item.id}><span className={`review-mark ${right ? "" : "wrong"}`}>{right ? <Check size={12} /> : <X size={12} />}</span><div><p>{item.question}</p><small>Your answer: {answerText}{!right && ` · Correct answer: ${correctText}`}</small></div><button className="review-open-button" onClick={() => { setQuestionIndex(index); setScreen("play"); }}>Review</button></div>; })}
            </div><div className="result-actions"><button className="secondary-button" onClick={() => setScreen("edit")}><ArrowLeft size={14} /> Back to editor</button>{correctCount < quiz.data.length && <button className="secondary-button" onClick={retryWrongAnswers}>Retry wrong answers</button>}<button className="primary-button" onClick={startQuiz}><RotateCcw size={14} /> Try again</button></div>
          </motion.section>
        )}
      </AnimatePresence>
      <footer className="social-footer" aria-label="Social links">
        {socialLinks.map(({ label, href, Icon }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={`${label} profile placeholder`}>
            <Icon size={15} aria-hidden="true" />
            <span>{label}</span>
          </a>
        ))}
      </footer>
    </main>
  );
}
