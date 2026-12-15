"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Braces, Check, CheckCircle2, Clipboard, FlaskConical, Github, Linkedin, Plus, RotateCcw, Sparkles, Trash2, X, XCircle } from "lucide-react";
import { useMemo, useState } from "react";
import { sampleQuiz, templateQuiz, validateQuizLocally, type Quiz } from "@/lib/quiz";

type Screen = "landing" | "edit" | "preview" | "play" | "results";
type CreatorMode = "json" | "builder";
type DraftQuestion = { question: string; options: string[]; correctIndex: number };
const pretty = (quiz: Quiz) => JSON.stringify(quiz, null, 2);
const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/your-linkedin-profile/", Icon: Linkedin },
  { label: "GitHub", href: "https://github.com/your-github-username", Icon: Github },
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
  const [source, setSource] = useState("");
  const [creatorMode, setCreatorMode] = useState<CreatorMode>("json");
  const [builderTitle, setBuilderTitle] = useState("");
  const [builderQuestions, setBuilderQuestions] = useState<DraftQuestion[]>([{ question: "", options: ["", ""], correctIndex: 0 }]);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [screen, setScreen] = useState<Screen>("landing");
  const [issues, setIssues] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>([]);
  const [copied, setCopied] = useState(false);
  const reducedMotion = useReducedMotion();
  const localIssues = useMemo(() => {
    if (!source.trim()) return [];
    try { return validateQuizLocally(JSON.parse(source) as unknown); }
    catch { return ["JSON syntax is invalid. Check commas, quotes, and brackets."]; }
  }, [source]);

  const question = quiz?.data[questionIndex];
  const answered = answers[questionIndex] !== null && answers[questionIndex] !== undefined;
  const correctCount = quiz ? answers.reduce((sum, answer, index) => sum + (answer === quiz.data[index]?.correct_answer ? 1 : 0), 0) : 0;
  const selected = answers[questionIndex];

  function loadQuiz(value: Quiz) {
    setSource(pretty(value));
    setCreatorMode("json");
    setBuilderTitle(value.title);
    setBuilderQuestions(value.data.map((question) => ({ question: question.question, options: [...question.options], correctIndex: Math.max(0, question.options.indexOf(question.correct_answer)) })));
    setIssues([]);
  }

  function validateAndPreview(input: unknown = source) {
    setIssues([]);
    setBusy(true);
    let parsed: unknown;
    try { parsed = typeof input === "string" ? JSON.parse(input) as unknown : input; }
    catch { setIssues(["That JSON needs a small fix. Check commas, quotes, and brackets."]); setBusy(false); return; }
    const frontIssues = validateQuizLocally(parsed);
    if (frontIssues.length) { setIssues(frontIssues); setBusy(false); return; }
    const readyQuiz = parsed as Quiz;
    setBuilderTitle(readyQuiz.title);
    setBuilderQuestions(readyQuiz.data.map((item) => ({ question: item.question, options: [...item.options], correctIndex: Math.max(0, item.options.indexOf(item.correct_answer)) })));
    setQuiz(readyQuiz);
    setBusy(false);
    setScreen("preview");
  }

  function createFromBuilder() {
    const value: Quiz = {
      title: builderTitle,
      set_type: "quiz",
      data: builderQuestions.map(({ question, options, correctIndex }) => ({ question, options, correct_answer: options[correctIndex] ?? "" })),
    };
    validateAndPreview(value);
  }

  function updateBuilderQuestion(index: number, update: (question: DraftQuestion) => DraftQuestion) {
    setBuilderQuestions((questions) => questions.map((question, questionIndex) => questionIndex === index ? update(question) : question));
  }

  function startQuiz() {
    if (!quiz) return;
    setAnswers(Array(quiz.data.length).fill(null));
    setQuestionIndex(0);
    setScreen("play");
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
      await navigator.clipboard.writeText(pretty(templateQuiz));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      loadQuiz(templateQuiz);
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
            <div className="landing-mark"><Sparkles size={19} /></div>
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
              <span className="panel-kicker"><Sparkles size={16} /> InteractiveQwizer</span>
              <h1>CREATE A QUIZ</h1>
              <p>Write your questions or import a quiz you already have.</p>
            </div>

            <div className="template-prompt">
              <p><strong>Need questions?</strong> Copy this template, paste it into GPT, and ask it to create a quiz on your topic.</p>
              <button type="button" className={`template-button ${copied ? "copied" : ""}`} onClick={copyTemplate}>{copied ? <CheckCircle2 size={15} /> : <Clipboard size={15} />}{copied ? "Template copied" : "Copy template"}</button>
            </div>

            <div className="creator-tabs" role="tablist" aria-label="Quiz creation method">
              <button type="button" role="tab" aria-selected={creatorMode === "json"} className={creatorMode === "json" ? "active" : ""} onClick={() => { setCreatorMode("json"); setIssues([]); }}><Braces size={14} /> Import JSON</button>
              <button type="button" role="tab" aria-selected={creatorMode === "builder"} className={creatorMode === "builder" ? "active" : ""} onClick={() => { setCreatorMode("builder"); setIssues([]); }}>Build a quiz</button>
            </div>

            {creatorMode === "builder" ? <div className="quiz-builder" role="tabpanel">
              <label className="field-label" htmlFor="quiz-title">Quiz title</label>
              <input id="quiz-title" className="builder-input title-input" value={builderTitle} placeholder="e.g. The solar system" onChange={(event) => setBuilderTitle(event.target.value)} />
              <div className="builder-section-heading"><div><h2>Your questions</h2><span>{builderQuestions.length} {builderQuestions.length === 1 ? "question" : "questions"}</span></div></div>
              <div className="builder-question-list">{builderQuestions.map((draft, questionIndex) => <section className="builder-question" key={questionIndex}>
                <div className="builder-question-head"><strong>Question {questionIndex + 1}</strong><button type="button" className="icon-button" aria-label={`Remove question ${questionIndex + 1}`} title="Remove question" disabled={builderQuestions.length === 1} onClick={() => setBuilderQuestions((questions) => questions.filter((_, index) => index !== questionIndex))}><Trash2 size={15} /></button></div>
                <label className="field-label" htmlFor={`question-${questionIndex}`}>Question text</label>
                <textarea id={`question-${questionIndex}`} className="builder-input question-input" value={draft.question} placeholder="Write your question" onChange={(event) => updateBuilderQuestion(questionIndex, (question) => ({ ...question, question: event.target.value }))} />
                <div className="options-heading"><span>Answer options</span><span>Choose the correct answer</span></div>
                <div className="builder-options">{draft.options.map((option, optionIndex) => <div className="builder-option-row" key={optionIndex}>
                  <input type="radio" name={`correct-${questionIndex}`} aria-label={`Mark option ${optionIndex + 1} as correct`} checked={draft.correctIndex === optionIndex} onChange={() => updateBuilderQuestion(questionIndex, (question) => ({ ...question, correctIndex: optionIndex }))} />
                  <input className="builder-input option-input" aria-label={`Question ${questionIndex + 1}, option ${optionIndex + 1}`} value={option} placeholder={`Option ${optionIndex + 1}`} onChange={(event) => updateBuilderQuestion(questionIndex, (question) => ({ ...question, options: question.options.map((value, index) => index === optionIndex ? event.target.value : value) }))} />
                  <button type="button" className="icon-button" aria-label={`Remove option ${optionIndex + 1}`} title="Remove option" disabled={draft.options.length <= 2} onClick={() => updateBuilderQuestion(questionIndex, (question) => ({ ...question, options: question.options.filter((_, index) => index !== optionIndex), correctIndex: question.correctIndex === optionIndex ? 0 : question.correctIndex > optionIndex ? question.correctIndex - 1 : question.correctIndex }))}><X size={15} /></button>
                </div>)}</div>
                <button type="button" className="add-option-button" onClick={() => updateBuilderQuestion(questionIndex, (question) => ({ ...question, options: [...question.options, ""] }))}><Plus size={14} /> Add answer option</button>
              </section>)}</div>
              <button type="button" className="add-question-button" onClick={() => setBuilderQuestions((questions) => [...questions, { question: "", options: ["", ""], correctIndex: 0 }])}><Plus size={16} /> Add question</button>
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
                {source.trim() && <span className={`validation-inline ${localIssues.length ? "invalid" : "valid"}`}>{localIssues.length ? <XCircle size={13} /> : <CheckCircle2 size={13} />}{localIssues.length ? "Check your JSON" : "Looks good"}</span>}
              </div>
            </div>}

            {issues.length > 0 && <div className="error-box" role="alert"><strong>Almost there</strong><ul>{issues.map((issue, index) => <li key={index}>{issue}</li>)}</ul></div>}

            <button className="primary-button create-button" onClick={creatorMode === "builder" ? createFromBuilder : () => validateAndPreview()} disabled={busy}>{busy ? "Checking your quiz…" : <>Create quiz <ArrowRight size={16} /></>}</button>
            <button className="sample-button" onClick={() => loadQuiz(sampleQuiz)}><FlaskConical size={14} /> Load a sample quiz</button>
          </motion.section>
        )}

        {screen === "preview" && quiz && (
          <motion.section className="subscreen" key="preview" {...motionVariants} transition={{ duration: reducedMotion ? 0 : .24 }}>
            <div className="screen-top"><button className="text-button" onClick={() => setScreen("edit")}><ArrowLeft size={15} /> {creatorMode === "builder" ? "Edit quiz" : "Edit JSON"}</button><span className="screen-brand"><Sparkles size={14} /> InteractiveQwizer</span></div>
            <div className="preview-head"><div><div className="eyebrow">ONE LAST LOOK</div><h1>Ready when you are.</h1><p className="intro">Here’s how your quiz will look before you begin.</p></div></div>
            <div className="preview-card">
              <div className="preview-title-row"><div><div className="eyebrow" style={{ fontSize: 9 }}>QUIZ PREVIEW</div><h2>{quiz.title}</h2></div><span className="count-label">{quiz.data.length} {quiz.data.length === 1 ? "question" : "questions"}</span></div>
              <div className="preview-list">{quiz.data.map((item, index) => <article key={`${index}-${item.question}`} className="preview-question"><span className="preview-index">{String(index + 1).padStart(2, "0")}</span><div><h3>{item.question}</h3><div className="preview-options">{item.options.map((option) => <span key={option} className="preview-option">{option}</span>)}</div></div></article>)}</div>
            </div>
            <div className="preview-footer"><span className="actions-hint">You’ll get feedback after each answer.</span><button className="primary-button" onClick={startQuiz}>Start quiz <ArrowRight size={15} /></button></div>
          </motion.section>
        )}

        {screen === "play" && quiz && question && (
          <motion.section className="subscreen quiz-shell" key="play" {...motionVariants} transition={{ duration: reducedMotion ? 0 : .24 }}>
            <div className="screen-top"><button className="text-button" onClick={() => setScreen("preview")}><ArrowLeft size={15} /> Leave quiz</button><span className="screen-brand"><Sparkles size={14} /> InteractiveQwizer</span></div>
            <div className="quiz-topline"><span className="eyebrow">{quiz.title}</span><span>{questionIndex + 1} of {quiz.data.length}</span></div>
            <div className="progress-track" role="progressbar" aria-valuenow={questionIndex + 1} aria-valuemin={0} aria-valuemax={quiz.data.length}><div className="progress-fill" style={{ width: `${((questionIndex + 1) / quiz.data.length) * 100}%` }} /></div>
            <AnimatePresence mode="wait" initial={false}><motion.div key={questionIndex} initial={reducedMotion ? false : { opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={reducedMotion ? undefined : { opacity: 0, x: -8 }} transition={{ duration: reducedMotion ? 0 : .2 }}>
              <div className="quiz-card"><div className="question-kicker">QUESTION {String(questionIndex + 1).padStart(2, "0")}</div><h2 className="question-title">{question.question}</h2>
                <div className="answer-list" role="group" aria-label="Answer options">{question.options.map((option, index) => {
                  const isCorrect = option === question.correct_answer;
                  const isSelected = selected === option;
                  const stateClass = answered ? isSelected && isCorrect ? "chosen-correct" : isSelected ? "chosen-wrong" : isCorrect ? "revealed-correct" : "" : "";
                  return <button key={option} aria-pressed={isSelected} disabled={answered} className={`answer-option ${stateClass}`} onClick={() => chooseAnswer(option)}><span className="answer-letter">{String.fromCharCode(65 + index)}</span><span className="answer-text">{option}</span><span className="answer-icon">{answered && isCorrect && <Check size={16} />}{answered && isSelected && !isCorrect && <X size={16} />}</span></button>;
                })}</div>
                {answered && <motion.div initial={reducedMotion ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className={`feedback ${selected === question.correct_answer ? "correct" : "incorrect"}`} role="status">{selected === question.correct_answer ? <CheckCircle2 size={16} /> : <XCircle size={16} />}<span>{selected === question.correct_answer ? "That’s right. Nicely done." : "Not quite. The correct answer is highlighted."}</span><small>{correctCount} correct so far</small></motion.div>}
              </div>
            </motion.div></AnimatePresence>
            <div className="quiz-controls"><button className="text-button" onClick={() => moveQuestion(-1)} disabled={questionIndex === 0}><ArrowLeft size={14} /> Previous</button><button className="primary-button" onClick={() => moveQuestion(1)} disabled={!answered}>{questionIndex === quiz.data.length - 1 ? "See results" : "Next question"} <ArrowRight size={14} /></button></div>
          </motion.section>
        )}

        {screen === "results" && quiz && (
          <motion.section className="subscreen results-wrap" key="results" {...motionVariants} transition={{ duration: reducedMotion ? 0 : .3 }}>
            <div className="screen-top"><button className="text-button" onClick={() => setScreen("edit")}><ArrowLeft size={15} /> New quiz</button><span className="screen-brand"><Sparkles size={14} /> InteractiveQwizer</span></div>
            <div className="eyebrow">QUIZ COMPLETE</div><h1>Look how far you got.</h1><p className="intro">Here’s how this round went.</p>
            <div className="result-card"><div className="result-hero"><div><h2>{correctCount === quiz.data.length ? "A perfect round." : correctCount >= quiz.data.length / 2 ? "Nicely done." : "Keep that curiosity."}</h2><p>You finished “{quiz.title}”</p></div><div className="score-ring" style={{ "--score-angle": `${(correctCount / quiz.data.length) * 360}deg` } as React.CSSProperties}><div className="score-inner"><strong>{Math.round((correctCount / quiz.data.length) * 100)}%</strong><span>ACCURACY</span></div></div></div>
              <div className="result-stats"><div className="stat"><strong>{correctCount}<span> / {quiz.data.length}</span></strong><span>Correct answers</span></div><div className="stat"><strong>{quiz.data.length - correctCount}</strong><span>To revisit</span></div><div className="stat"><strong>{quiz.data.length}</strong><span>Questions explored</span></div></div>
              <h3 className="review-title">Your answers</h3>{quiz.data.map((item, index) => { const right = answers[index] === item.correct_answer; return <div className="review-item" key={index}><span className={`review-mark ${right ? "" : "wrong"}`}>{right ? <Check size={12} /> : <X size={12} />}</span><div><p>{item.question}</p><small>Your answer: {answers[index] ?? "Not answered"}{!right && ` · Correct answer: ${item.correct_answer}`}</small></div><span className={`review-result ${right ? "" : "wrong"}`}>{right ? "Correct" : "Review"}</span></div>; })}
            </div><div className="result-actions"><button className="secondary-button" onClick={() => setScreen("edit")}><ArrowLeft size={14} /> Back to editor</button><button className="primary-button" onClick={startQuiz}><RotateCcw size={14} /> Try again</button></div>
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
