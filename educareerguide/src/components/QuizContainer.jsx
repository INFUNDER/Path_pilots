import React, { useState } from "react";
import quizData from '../data/quiz.json'; // or '../data/quizData.js'

function QuizContainer() {
  const [stage, setStage] = useState("initial");  // "initial", "stream", "aptitude", "complete"
  const [classSelected, setClassSelected] = useState(null);
  const [streamAnswers, setStreamAnswers] = useState([]);
  const [aptitudeAnswers, setAptitudeAnswers] = useState([]);
  const [result, setResult] = useState(null);

  // Handle initial class question
  if (stage === "initial") {
    return (
      <div className="quiz-block">
        <h2>{quizData.initial.question}</h2>
        <div className="quiz-options">
          {quizData.initial.options.map(opt => (
            <button key={opt.value}
              onClick={() => {
                setClassSelected(opt.value);
                setStage("stream");
              }}>
              {opt.text}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Stream Decision Quiz
  const streamQuizKey = classSelected === "10" ? "streamDecisionQuiz" : "degreeDecisionQuiz";
  const streamQuiz = quizData.quizzes[classSelected][streamQuizKey];

  if (stage === "stream") {
    const qIdx = streamAnswers.length;
    const question = streamQuiz[qIdx];

    if (qIdx >= streamQuiz.length) {
      // Proceed to aptitude test
      setStage("aptitude");
      return null;
    }

    return (
      <div className="quiz-block">
        <h2>{question.question}</h2>
        <div className="quiz-options">
          {question.options.map((opt, i) => (
            <button key={i} onClick={() => setStreamAnswers([...streamAnswers, opt.code || opt.text])}>
              {opt.text}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Aptitude Test
  const aptitudeTest = quizData.quizzes[classSelected].aptitudeTest;
  if (stage === "aptitude") {
    const qIdx = aptitudeAnswers.length;
    const question = aptitudeTest[qIdx];

    if (qIdx >= aptitudeTest.length) {
      // Calculate result here...
      setStage("complete");
      // Example: count correct answers
      const score = aptitudeAnswers.filter(a => a === true).length;
      setResult({ stream: streamAnswers, score });
      return null;
    }

    return (
      <div className="quiz-block">
        <h2>{question.question}</h2>
        <div className="quiz-options">
          {question.options.map((opt, i) => (
            <button key={i}
              onClick={() => setAptitudeAnswers([...aptitudeAnswers, opt.correct])}>
              {opt.text}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Final result
  if (stage === "complete") {
    return (
      <div>
        <h2>Quiz Completed!</h2>
        <p>Stream Decision: {JSON.stringify(result.stream)}</p>
        <p>Aptitude Score: {result.score} / {aptitudeTest.length}</p>
        <button onClick={() => {
          setStage("initial");
          setClassSelected(null);
          setStreamAnswers([]);
          setAptitudeAnswers([]);
          setResult(null);
        }}>Restart</button>
      </div>
    );
  }

  return null;
}

export default QuizContainer;
