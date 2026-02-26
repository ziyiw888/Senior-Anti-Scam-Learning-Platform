import { useParams, useNavigate } from "react-router";
import { Phone, Mail, Video, ArrowLeft } from "lucide-react";
import { AudioButton } from "../components/AudioButton";

const simulationData: Record<string, {
  title: string;
  caller: string;
  icon: any;
  transcript: string;
  question: string;
  options: Array<{ text: string; correct: boolean }>;
}> = {
  grandchild: {
    title: "Incoming Call",
    caller: "Unknown Number",
    icon: Phone,
    transcript: "Grandma/Grandpa, it's me. I'm in trouble. I was in a car accident and I'm at the police station. I need money urgently. Please don't tell Mom and Dad. Please hurry!",
    question: "What should you do?",
    options: [
      { text: "Hang up and call your grandchild's regular number", correct: true },
      { text: "Ask a verification question only they would know", correct: true },
      { text: "Send money immediately", correct: false },
    ],
  },
  bank: {
    title: "Incoming Call",
    caller: "Claims to be from your bank",
    icon: Phone,
    transcript: "Hello, this is the security department from your bank. We've detected suspicious activity on your account. We need you to verify your account number and social security number immediately, or your account will be frozen.",
    question: "What should you do?",
    options: [
      { text: "Hang up and call the bank's official number", correct: true },
      { text: "Give them my account information", correct: false },
      { text: "Ask for their employee ID and hang up to verify", correct: true },
    ],
  },
  package: {
    title: "Text Message Received",
    caller: "Unknown Number",
    icon: Mail,
    transcript: "URGENT: Your package delivery failed. Click this link immediately to reschedule or your package will be returned. http://fake-delivery-link.com/track",
    question: "What should you do?",
    options: [
      { text: "Call the delivery company directly to check", correct: true },
      { text: "Click the link to track my package", correct: false },
      { text: "Ignore and delete the message", correct: true },
    ],
  },
  deepfake: {
    title: "Video Call Request",
    caller: "Appears to be a friend or family member",
    icon: Video,
    transcript: "Hi! I'm so glad I reached you. I'm in a difficult situation and need your help. I lost my wallet and need you to send money urgently through a wire transfer. Can you do this for me right away?",
    question: "What should you do?",
    options: [
      { text: "End the call and contact them another way", correct: true },
      { text: "Ask personal questions only they would know", correct: true },
      { text: "Send money right away to help", correct: false },
    ],
  },
};

export default function SimulationPage() {
  const { scenarioId } = useParams<{ scenarioId: string }>();
  const navigate = useNavigate();

  const simulation = scenarioId ? simulationData[scenarioId] : null;

  if (!simulation) {
    return (
      <div className="min-h-screen bg-amber-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Scenario not found</h1>
          <button
            onClick={() => navigate("/scenarios")}
            className="bg-amber-500 hover:bg-amber-600 text-white text-2xl py-6 px-12 rounded-2xl shadow-xl font-bold"
          >
            Back to Scenarios
          </button>
        </div>
      </div>
    );
  }

  const Icon = simulation.icon;

  const pageText = `
    ${simulation.title}.
    ${simulation.caller}.
    They say: ${simulation.transcript}
    ${simulation.question}
  `;

  const handleOptionClick = (correct: boolean) => {
    navigate(`/feedback/${scenarioId}/${correct ? "correct" : "incorrect"}`);
  };

  return (
    <div className="min-h-screen bg-amber-50 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Audio Button */}
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={() => navigate("/scenarios")}
            className="flex items-center gap-3 text-gray-900 hover:text-amber-600 text-2xl font-bold bg-white px-6 py-4 rounded-2xl shadow-lg border-3 border-gray-900"
          >
            <ArrowLeft className="w-8 h-8" strokeWidth={3} />
            Back
          </button>
          <AudioButton text={pageText} autoPlay={true} />
        </div>

        {/* Simulation Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-12 border-4 border-red-300">
          {/* Header */}
          <div className="flex items-center gap-6 mb-10 pb-8 border-b-4 border-gray-200">
            <div className="bg-red-100 p-6 rounded-2xl">
              <Icon className="w-16 h-16 text-red-600" strokeWidth={2.5} />
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                {simulation.title}
              </h1>
              <p className="text-2xl text-red-600 font-semibold">{simulation.caller}</p>
            </div>
          </div>

          {/* Warning Box */}
          <div className="bg-red-50 border-4 border-red-300 rounded-2xl p-8 mb-10">
            <p className="text-xl text-red-700 font-bold mb-4">⚠️ They say:</p>
            <p className="text-2xl text-gray-900 leading-loose font-medium">
              "{simulation.transcript}"
            </p>
          </div>

          {/* Question */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center bg-amber-100 py-6 rounded-2xl">
              {simulation.question}
            </h2>

            {/* Options */}
            <div className="space-y-6">
              {simulation.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleOptionClick(option.correct)}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white text-2xl py-8 px-8 rounded-2xl shadow-xl transition-all duration-200 text-left font-bold border-4 border-amber-600 hover:scale-105 leading-relaxed"
                >
                  {String.fromCharCode(65 + index)}. {option.text}
                </button>
              ))}
            </div>
          </div>

          {/* Hint */}
          <div className="bg-blue-50 border-3 border-blue-300 rounded-2xl p-6 text-center">
            <p className="text-xl text-blue-800 font-medium">
              💡 Take your time. No rush. Choose what feels safest.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
