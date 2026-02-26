import { useNavigate } from "react-router";
import { AudioButton } from "../components/AudioButton";

export default function HomePage() {
  const navigate = useNavigate();

  const pageText = `
    Scam Practice Simulator.
    Learn to identify scammers in a safe place.
    Choose a scenario to practice.
    You will see simulated scam calls or messages.
    Take your time and learn at your own pace.
  `;

  return (
    <div className="min-h-screen bg-amber-50 flex items-center justify-center p-8">
      <div className="max-w-4xl w-full text-center space-y-12">
        {/* Audio Button - Top Right */}
        <div className="flex justify-end mb-4">
          <AudioButton text={pageText} autoPlay={true} />
        </div>

        {/* Title */}
        <div className="space-y-6">
          <h1 className="text-7xl font-bold text-gray-900 leading-tight">
            Scam Practice Simulator
          </h1>
          <div className="h-2 w-48 bg-amber-400 mx-auto rounded-full"></div>
        </div>

        {/* Description Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-12 border-4 border-amber-300">
          <p className="text-3xl text-gray-900 leading-loose font-medium mb-6">
            Learn to <span className="text-amber-600 font-bold">recognize scammers</span> in a safe place
          </p>
          <p className="text-2xl text-gray-800 leading-loose">
            📱 Practice with simulated scam calls and messages<br/>
            🤔 Take your time to think and make choices<br/>
            📚 Learn what warning signs to watch for
          </p>
        </div>

        {/* Large Buttons */}
        <div className="space-y-6">
          <button
            onClick={() => navigate("/scenarios")}
            className="w-full bg-amber-500 hover:bg-amber-600 text-white text-4xl py-10 px-12 rounded-3xl shadow-2xl transition-all duration-200 font-bold border-4 border-amber-600 hover:scale-105"
          >
            🎯 Start Practice
          </button>
          <button
            onClick={() => navigate("/learning/general")}
            className="w-full bg-white hover:bg-gray-50 text-gray-900 text-3xl py-8 px-12 rounded-3xl border-4 border-gray-900 shadow-xl transition-all duration-200 font-bold hover:scale-105"
          >
            📖 Learn More First
          </button>
        </div>
      </div>
    </div>
  );
}
