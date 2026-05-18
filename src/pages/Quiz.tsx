import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Logoweb from "../assets/Logoweb.png";

const quizData = [
  {
    id: 1,
    question: "Quem escreveu Dom Casmurro?",
    options: [
      "Machado de Assis",
      "José de Alencar",
      "Clarice Lispector",
      "Graciliano Ramos"
    ],
    answer: "Machado de Assis"
  },

  {
    id: 2,
    question: "Qual a capital do Piauí?",
    options: [
      "Parnaíba",
      "Teresina",
      "Picos",
      "Piripiri"
    ],
    answer: "Teresina"
  },

  {
  id: 3,
  question: "Qual a capital do Brasil?",
  options: [
    "Rio de Janeiro",
    "São Paulo",
    "Brasília",
    "Salvador"
  ],
  answer: "Brasília"
}
]

function Quiz() {

  const [currentStep, setCurrentStep] = useState(0)
  const [score, setScore] = useState(0)

  const navigate = useNavigate()

  const currentQuiz = quizData[currentStep]

  console.log(currentStep)

  function handleAnswer(option: string) {

    let newScore = score

    if (option === currentQuiz.answer) {
      newScore = score + 1
      setScore(newScore)
    }

    const nextStep = currentStep + 1

    console.log(nextStep)

    if (nextStep < quizData.length) {
      setCurrentStep(nextStep)
    } else {
      navigate('/resultado', {
        state: {
          finalScore: newScore
        }
      })
    }
  }

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center px-4">

      <img
        src={Logoweb}
        alt="Logo Quiz"
        className="w-24 mb-8"
      />

      <div className="bg-purple-800 w-[350px] p-6 rounded-3xl shadow-2xl">

        <div className="bg-white rounded-full p-5 text-center text-lg font-semibold mb-14">
          {currentQuiz.question}
        </div>

        <div className="flex flex-col gap-6">

          {currentQuiz.options.map((option, index) => (

            <button
              key={index}
              onClick={() => handleAnswer(option)}
              className="
                w-full
                bg-white
                text-black
                py-4
                rounded-full
                font-semibold
                text-xl
                shadow-md
                hover:bg-yellow-300
                transition-all
                duration-300
                active:scale-95
                cursor-pointer
              "
            >
              {option}
            </button>

          ))}

        </div>

        <p className="text-white text-center mt-10 font-semibold">
          Pergunta {currentStep + 1} de {quizData.length}
        </p>

      </div>

    </div>
  )
}

export default Quiz