import { useMemo, useState } from "react";
import "./App.css";

const questions = [
  {
    id: 1,
    text: "Mis on Statistikaameti peamine ülesanne?",
    options: [
      "Korraldada valimisi",
      "Koguda, töödelda ja avaldada ametlikku statistikat",
      "Väljastada passe",
    ],
    correctIndex: 1,
  },
  {
    id: 2,
    text: "Milline neist on Statistikaameti ametlik veebileht?",
    options: ["stat.ee", "eesti.ee", "emta.ee"],
    correctIndex: 0,
  },
  {
    id: 3,
    text: "Millise riigi ametlikku statistikat Statistikaamet peamiselt koondab?",
    options: ["Läti", "Soome", "Eesti"],
    correctIndex: 2,
  },
  {
    id: 4,
    text: "Milleks kasutatakse Statistikaameti andmeid kõige sagedamini?",
    options: [
      "Avaliku sektori ja ettevõtete otsuste tegemiseks",
      "Isiklike pangakontode haldamiseks",
      "Juhilubade väljastamiseks",
    ],
    correctIndex: 0,
  },
  {
    id: 5,
    text: "Mida tähendab „ametlik statistika?",
    options: [
      "Ainult paberkandjal",
      "Avalikes andmebaasides ja ülevaadetes",
      "Ainult sotsiaalmeedia postitustes",
    ],
    correctIndex: 1,
  },
];

function getMessage(score, total) {
  const ratio = score / total;
  if (ratio === 1) return "Suurepärane! Kõik vastused õiged 👏";
  if (ratio >= 0.67) return "Väga tubli! Sul on head teadmised.";
  if (ratio >= 0.34)
    return "Hea algus! Väikese harjutamisega läheb veel paremini.";
  return "Ära muretse — harjutamine teeb meistriks. Proovi uuesti!";
}

function App() {
  const [current, setCurrent] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [results, setResults] = useState([]);

  const currentQuestion = questions[current];
  const isLast = current === questions.length - 1;
  const quizFinished = current >= questions.length;

  const score = useMemo(
    () => results.filter((r) => r.isCorrect).length,
    [results],
  );

  const handleCheck = () => {
    if (selectedIndex == null || answered) return;
    const isCorrect = selectedIndex === currentQuestion.correctIndex;

    setResults((prev) => [
      ...prev,
      {
        question: currentQuestion.text,
        selected: currentQuestion.options[selectedIndex],
        isCorrect,
      },
    ]);
    setAnswered(true);
  };

  const handleNext = () => {
    if (!answered) return;
    setSelectedIndex(null);
    setAnswered(false);
    setCurrent((prev) => prev + 1);
  };

  const restartQuiz = () => {
    setCurrent(0);
    setSelectedIndex(null);
    setAnswered(false);
    setResults([]);
  };

  if (quizFinished) {
    return (
      <main className="page">
        <section className="card">
          <h1>Viktoriini tulemused</h1>
          <p className="score">
            Skoor: <strong>{score}</strong> / {questions.length}
          </p>
          <p className="message"> {getMessage(score, questions.length)}</p>

          <div className="tableWrap">
            <table>
              <thead>
                <tr>
                  <th>Küsimus</th>
                  <th>Sinu vastus</th>
                  <th>Tulemus</th>
                </tr>
              </thead>
              <tbody>
                {results.map((row, i) => (
                  <tr key={i}>
                    <td>{row.question}</td>
                    <td>{row.selected}</td>
                    <td>{row.isCorrect ? "Õige" : "Vale"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button className="btn primary" onClick={restartQuiz}>
            Alusta uuesti
          </button>
        </section>
      </main>
    );
  }

  const isCorrectNow = selectedIndex === currentQuestion.correctIndex;

  return (
    <main className="page">
      <section className="card">
        <p className="step">
          Küsimus {current + 1} / {questions.length}
        </p>
        <h1>{currentQuestion.text}</h1>

        <div className="options">
          {currentQuestion.options.map((opt, index) => (
            <label
              key={opt}
              className={`option ${selectedIndex === index ? "selected" : ""}`}
            >
              <input
                type="radio"
                name={`q-${currentQuestion.id}`}
                value={index}
                checked={selectedIndex === index}
                onChange={() => setSelectedIndex(index)}
                disabled={answered}
              />
              <span>{opt}</span>
            </label>
          ))}
        </div>

        {!answered ? (
          <button className="btn primary" onClick={handleCheck}>
            Kontrolli vastust
          </button>
        ) : (
          <>
            <p className={`feedback ${isCorrectNow ? "ok" : "bad"}`}>
              {isCorrectNow ? "Õige vastus! ✅" : "Vale vastus. ❌"}
            </p>
            <button className="btn" onClick={handleNext}>
              {isLast ? "Vaata tulemusi" : "Järgmine küsimus"}
            </button>
          </>
        )}
      </section>
    </main>
  );
}

export default App;
