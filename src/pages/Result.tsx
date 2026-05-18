import { useLocation, useNavigate } from 'react-router-dom'

function Result() {
  const location = useLocation()
  const navigate = useNavigate()

  const score = location.state?.finalScore || 0

  return (
    <div className="min-h-screen bg-purple-900 flex flex-col items-center justify-center text-white p-6">

      <h1 className="text-5xl font-black mb-8">
        Resultado
      </h1>

      <p className="text-3xl mb-10">
        {score === 0
          ? `man, isso é uma vergonha pra sociedade. vc acertou ${score} questão!`
          : `Aeeee poha, pelo menos ${score} né, Você acertou ${score} questões!`
        }
      </p>

      <button
        onClick={() => navigate('/')}
        className="bg-white text-black px-8 py-4 rounded-full font-bold have : cursor-pointer"
      >
        Voltar
      </button>

    </div>
  )
}

export default Result