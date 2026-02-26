import { useNavigate } from "react-router";
import { Phone, AlertTriangle, Package, Video } from "lucide-react";
import { AudioButton } from "../components/AudioButton";

const scenarios = [
  {
    id: "grandchild",
    icon: Phone,
    emoji: "📞",
    title: "Fake Grandchild Emergency Call",
    description: "Scammer pretends to be your grandchild, claiming they're in trouble and need money.",
    color: "red",
  },
  {
    id: "bank",
    icon: AlertTriangle,
    emoji: "🏦",
    title: "Fake Bank Security Call",
    description: "Scammer pretends to be from your bank, saying there's a problem with your account.",
    color: "blue",
  },
  {
    id: "package",
    icon: Package,
    emoji: "📦",
    title: "Fake Delivery Text Message",
    description: "Scammer sends a text saying you have an undelivered package and asks you to click a link.",
    color: "green",
  },
  {
    id: "deepfake",
    icon: Video,
    emoji: "🎥",
    title: "Fake Video Call (AI Deepfake)",
    description: "Scammer uses AI technology to pretend to be someone you know on a video call.",
    color: "purple",
  },
];

const colorClasses = {
  red: "border-red-300 hover:border-red-400 bg-red-50",
  blue: "border-blue-300 hover:border-blue-400 bg-blue-50",
  green: "border-green-300 hover:border-green-400 bg-green-50",
  purple: "border-purple-300 hover:border-purple-400 bg-purple-50",
};

export default function ScenarioSelectionPage() {
  const navigate = useNavigate();

  const pageText = `
    Choose a practice scenario.
    One. Fake Grandchild Emergency Call. Scammer pretends to be your grandchild, claiming they're in trouble and need money.
    Two. Fake Bank Security Call. Scammer pretends to be from your bank, saying there's a problem with your account.
    Three. Fake Delivery Text Message. Scammer sends a text saying you have an undelivered package and asks you to click a link.
    Four. Fake Video Call. Scammer uses AI technology to pretend to be someone you know on a video call.
    Take your time. Choose carefully.
  `;

  return (
    <div className="min-h-screen bg-amber-50 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Audio Button */}
        <div className="flex justify-end mb-6">
          <AudioButton text={pageText} autoPlay={true} />
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold text-gray-900 mb-6">
            Choose a Practice Scenario
          </h1>
          <div className="h-2 w-48 bg-amber-400 mx-auto rounded-full mb-8"></div>
          <p className="text-3xl text-gray-800 font-medium">
            Take your time. No rush 👇
          </p>
        </div>

        {/* Scenario Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          {scenarios.map((scenario) => {
            const Icon = scenario.icon;
            return (
              <div
                key={scenario.id}
                className={`bg-white rounded-3xl shadow-2xl p-10 border-4 ${colorClasses[scenario.color as keyof typeof colorClasses]} transition-all duration-200 hover:scale-105`}
              >
                <div className="text-center mb-8">
                  <div className="text-7xl mb-6">{scenario.emoji}</div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">
                    {scenario.title}
                  </h2>
                  <p className="text-2xl text-gray-800 leading-relaxed">
                    {scenario.description}
                  </p>
                </div>
                <button
                  onClick={() => navigate(`/simulation/${scenario.id}`)}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white text-3xl py-7 px-8 rounded-2xl shadow-lg transition-all duration-200 font-bold hover:scale-105"
                >
                  Start Practice
                </button>
              </div>
            );
          })}
        </div>

        {/* Back Button */}
        <div className="text-center">
          <button
            onClick={() => navigate("/")}
            className="bg-white hover:bg-gray-50 text-gray-900 text-2xl py-6 px-12 rounded-2xl border-4 border-gray-900 shadow-xl transition-all duration-200 font-bold hover:scale-105"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
