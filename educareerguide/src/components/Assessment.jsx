// src/components/Assessment.jsx

import React, { useState, useEffect } from "react";
import quizData from "../data/quiz.json";
import "./Assessment.css";

function Assessment() {
  const [stage, setStage] = useState("initial"); // stages: initial, stream, aptitude, complete
  const [classSelected, setClassSelected] = useState(null);
  const [streamAnswers, setStreamAnswers] = useState([]);
  const [aptitudeAnswers, setAptitudeAnswers] = useState([]);
  const [result, setResult] = useState(null);

  // Reset handler
  const restartQuiz = () => {
    setStage("initial");
    setClassSelected(null);
    setStreamAnswers([]);
    setAptitudeAnswers([]);
    setResult(null);
  };

  // Handle stage transitions without violating rules of hooks
  useEffect(() => {
    if (!classSelected) return;

    if (stage === "stream") {
      const totalStreamQuestions =
        classSelected === "10"
          ? quizData.quizzes[classSelected].streamDecisionQuiz.length
          : quizData.quizzes[classSelected].degreeDecisionQuiz.length;

      if (streamAnswers.length >= totalStreamQuestions) {
        setStage("aptitude");
      }
    }

    if (stage === "aptitude") {
      const totalAptitudeQuestions = quizData.quizzes[classSelected].aptitudeTest.length;

      if (aptitudeAnswers.length >= totalAptitudeQuestions) {
        setStage("complete");
      }
    }
  }, [stage, streamAnswers, aptitudeAnswers, classSelected]);

  // Evaluate results when quiz completes
  useEffect(() => {
    if (stage === "complete" && streamAnswers.length > 0) {
      // Count scores per stream from streamAnswers
      const scores = streamAnswers.reduce((acc, code) => {
        if (!code) return acc;
        acc[code] = (acc[code] || 0) + 1;
        return acc;
      }, {});
      setResult({ scores });
    }
  }, [stage, streamAnswers]);

  // Calculate progress as percentage
  const calcProgressPercent = () => {
    if (stage === "initial") return 0;
    if (stage === "stream") {
      const totalStreamQuestions =
        classSelected === "10"
          ? quizData.quizzes[classSelected].streamDecisionQuiz.length
          : quizData.quizzes[classSelected].degreeDecisionQuiz.length;

      return (streamAnswers.length / totalStreamQuestions) * 50;
    }
    if (stage === "aptitude") {
      const totalAptitudeQuestions = quizData.quizzes[classSelected].aptitudeTest.length;
      return 50 + (aptitudeAnswers.length / totalAptitudeQuestions) * 50;
    }
    if (stage === "complete") return 100;
    return 0;
  };

  // Initial question: select class
  if (stage === "initial") {
    return (
      <section className="quiz-block">
        <h2>{quizData.initial.question}</h2>
        <div className="quiz-options">
          {quizData.initial.options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => {
                setClassSelected(opt.value);
                setStage("stream");
              }}
              type="button"
            >
              {opt.text}
            </button>
          ))}
        </div>
      </section>
    );
  }

  // Stream Decision Quiz
  if (stage === "stream") {
    const streamQuizKey = classSelected === "10" ? "streamDecisionQuiz" : "degreeDecisionQuiz";
    const streamQuiz = quizData.quizzes[classSelected][streamQuizKey];
    const qIdx = streamAnswers.length;
    const question = streamQuiz[qIdx];

    if (!question) return null;

    return (
      <section className="quiz-block">
        <ProgressBar percent={calcProgressPercent()} />
        <h2>{question.question}</h2>
        <div className="quiz-options">
          {question.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => setStreamAnswers([...streamAnswers, opt.code || ""])}
              type="button"
            >
              {opt.text}
            </button>
          ))}
        </div>
      </section>
    );
  }

  // Aptitude Test Quiz
  if (stage === "aptitude") {
    const aptitudeTest = quizData.quizzes[classSelected].aptitudeTest;
    const qIdx = aptitudeAnswers.length;
    const question = aptitudeTest[qIdx];

    if (!question) return null;

    return (
      <section className="quiz-block">
        <ProgressBar percent={calcProgressPercent()} />
        <h2>{question.question}</h2>
        <div className="quiz-options">
          {question.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => setAptitudeAnswers([...aptitudeAnswers, !!opt.correct])}
              type="button"
            >
              {opt.text}
            </button>
          ))}
        </div>
      </section>
    );
  }

  // Final Result
  if (stage === "complete" && result) {
    const streamScoreEntries = Object.entries(result.scores);
    if (streamScoreEntries.length === 0) {
      return (
        <section className="quiz-block">
          <h2>Quiz Completed!</h2>
          <p>No stream data available.</p>
          <button className="btn btn--primary restart-btn" onClick={restartQuiz} type="button">
            Retake Quiz
          </button>
        </section>
      );
    }

    // Find recommended stream (highest score)
    const recommendedStream = streamScoreEntries.reduce(
      (maxEntry, curr) => (curr[1] > maxEntry[1] ? curr : maxEntry),
      ["None", 0]
    )[0];

    return (
      <section className="quiz-block">
        <h2>Quiz Completed!</h2>

        <p>
          Your recommended career stream is:{" "}
          <span className="recommended-stream">{recommendedStream}</span>
        </p>

        {/* Aptitude Score Summary */}
        <div className="aptitude-score-summary">
          <h3>Aptitude Test Score</h3>
          <p>
            You answered <strong>{aptitudeAnswers.filter((a) => a).length}</strong> out of{" "}
            <strong>{aptitudeAnswers.length}</strong> questions correctly.
          </p>
        </div>

        {/* Stream Scores */}
        <table className="score-table">
          <thead>
            <tr>
              <th>Stream</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {streamScoreEntries.map(([stream, score]) => (
              <tr key={stream} className={stream === recommendedStream ? "highlight-row" : undefined}>
                <td>{stream}</td>
                <td>{score}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <button className="btn btn--primary restart-btn" onClick={restartQuiz} type="button">
          Retake Quiz
        </button>
      </section>
    );
  }

  return null;
}

// Progress Bar Component
function ProgressBar({ percent }) {
  return (
    <div className="progress-wrapper" aria-label="Quiz progress">
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${percent}%` }}
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          role="progressbar"
        />
      </div>
      <span className="progress-text">{Math.round(percent)}% completed</span>
    </div>
  );
}

export default Assessment;
