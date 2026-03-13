import React, { useState } from "react";

const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Tool Multi Language",
      "None"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "Which company developed React?",
    options: ["Google", "Facebook", "Microsoft", "Amazon"],
    answer: "Facebook"
  },
  {
    question: "What is CSS mainly used for?",
    options: ["Structure", "Styling", "Database", "Logic"],
    answer: "Styling"
  },
  {
    question: "JavaScript is a?",
    options: [
      "Programming Language",
      "Database",
      "Framework",
      "Server"
    ],
    answer: "Programming Language"
  },
  {
    question: "Which hook is used for state in React?",
    options: [
      "useFetch",
      "useState",
      "useData",
      "useReact"
    ],
    answer: "useState"
  }
];

const Quiz = () => {
  const [current,setCurrent] = useState(0)
  const [score,setScore] = useState(0)
  const [selected,setSelected] = useState(null)
  const [showResult,setShowResult] = useState(false)

  const progress = ((current) / questions.length) * 100

  const checkAnswer = (option) => {
    setSelected(option)
    if(option === questions[current].answer){
      setScore(score + 1)
    }
  }

  const nextQuestion = () => {
    const next = current + 1
    if(next < questions.length){
      setCurrent(next)
      setSelected(null)
    }else{
      setShowResult(true)
    }
  }

  const restartQuiz = () =>{
    setCurrent(0)
    setScore(0)
    setSelected(null)
    setShowResult(false)
  }

  return(
    <div className="min-h-screen flex items-center justify-center bg-gray-600 p-4">

      <div className="w-full max-w-md bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-6 sm:p-8 text-white">

        <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6">Quiz App</h1>

        {/* Progress Bar */}
        {!showResult && (
          <div className="w-full h-3 bg-white/30 rounded-full mb-6 overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-all duration-500"
              style={{width: `${progress}%`}}
            ></div>
          </div>
        )}

        {showResult ? (
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-bold">Your Score</h2>
            <h3 className="text-lg">{score} / {questions.length}</h3>
            <button
              onClick={restartQuiz}
              className="bg-white text-gray-800 font-medium px-6 py-2 rounded-xl hover:bg-gray-200 transition"
            >
              Restart Quiz
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-lg sm:text-xl mb-6 font-medium">{questions[current].question}</h2>

            <div className="flex flex-col gap-3">
              {questions[current].options.map((option,index)=>{

                let className = "px-4 py-2 rounded-xl text-left font-medium transition transform hover:scale-105 cursor-pointer";

                if(selected){
                  if(option === questions[current].answer){
                    className += " bg-green-500 text-white";
                  } else if(option === selected){
                    className += " bg-red-500 text-white";
                  } else {
                    className += " bg-white/20 text-white";
                  }
                } else {
                  className += " bg-white/20 text-white hover:bg-white/40";
                }

                return(
                  <button
                    key={index}
                    className={className}
                    onClick={()=>checkAnswer(option)}
                    disabled={selected}
                  >
                    {option}
                  </button>
                )

              })}
            </div>

            {selected && (
              <button
                onClick={nextQuestion}
                className="mt-6 w-full bg-blue-500 hover:bg-blue-600 py-2 rounded-xl font-medium transition"
              >
                Next Question
              </button>
            )}

            <p className="text-center mt-4 text-sm sm:text-base">
              Question {current+1} / {questions.length}
            </p>
          </>
        )}

      </div>

    </div>
  )
}

export default Quiz;