import { useNavigate } from "react-router-dom";
import Logoweb from "../assets/Logoweb.png";

function Home() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center px-6">

      <img
        src={Logoweb}
        alt="Logo Quiz"
        className="w-60 mb-10"
      />

      <p
        className="text-yellow-400 text-center font-bold text-lg max-w-xs mb-12">
        Vamu vê se tu é bom memu!
      </p>

      <button
        onClick={() => navigate('/quiz')}
        className="bg-purple-700 px-10 py-4 rounded-full cursor-pointer">
        começar
      </button>

    </div>
  )
}

export default Home