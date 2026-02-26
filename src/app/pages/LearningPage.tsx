import { useParams, useNavigate } from "react-router";
import { AlertTriangle, ShieldCheck } from "lucide-react";
import { AudioButton } from "../components/AudioButton";

const learningData: Record<string, {
  title: string;
  warningSignsTitle: string;
  warningSigns: string[];
  whatToDoTitle: string;
  whatToDo: Array<{ step: string; description: string }>;
}> = {
  grandchild: {
    title: "Fake Grandchild Emergency Scam",
    warningSignsTitle: "Warning Signs of This Scam",
    warningSigns: [
      "They rush you and say hurry up",
      "They ask you to keep it secret from others",
      "They want money or a wire transfer",
      "The phone number is unfamiliar",
      "They sound desperate to make you feel sorry",
      "The voice sounds slightly different",
    ],
    whatToDoTitle: "What To Do If This Happens",
    whatToDo: [
      { step: "Step 1", description: "Hang up first. Don't rush" },
      { step: "Step 2", description: "Call your grandchild's regular number" },
      { step: "Step 3", description: "Ask questions only they would know" },
      { step: "Step 4", description: "Call other family members to check" },
      { step: "Step 5", description: "Never send money when rushed" },
      { step: "Step 6", description: "Report it to the police" },
    ],
  },
  bank: {
    title: "Fake Bank Security Scam",
    warningSignsTitle: "Warning Signs of This Scam",
    warningSigns: [
      "Unexpected call claiming to be from your bank",
      "They ask for your account number or social security number",
      "They threaten to freeze or close your account",
      "They pressure you to act immediately",
      "The caller ID shows a bank name (can be faked)",
      "They ask for information the bank already has",
    ],
    whatToDoTitle: "What To Do If This Happens",
    whatToDo: [
      { step: "Step 1", description: "Hang up immediately" },
      { step: "Step 2", description: "Call the bank using the number on your card" },
      { step: "Step 3", description: "Ask the bank if they really called you" },
      { step: "Step 4", description: "Never share passwords or verification codes" },
      { step: "Step 5", description: "Check your account on the official bank website" },
      { step: "Step 6", description: "Tell your bank about the scam attempt" },
    ],
  },
  package: {
    title: "Fake Delivery Notification Scam",
    warningSignsTitle: "Warning Signs of This Scam",
    warningSigns: [
      "Text from an unknown or strange number",
      "Contains a web link or shortened URL",
      "Has spelling or grammar mistakes",
      "Uses urgent language to pressure you",
      "You weren't expecting a package",
      "Says [Dear Customer] instead of your name",
    ],
    whatToDoTitle: "What To Do If This Happens",
    whatToDo: [
      { step: "Step 1", description: "Never click links in text messages" },
      { step: "Step 2", description: "Call the delivery company's official number" },
      { step: "Step 3", description: "Check if you ordered anything" },
      { step: "Step 4", description: "Delete the suspicious text" },
      { step: "Step 5", description: "Report the number as spam" },
      { step: "Step 6", description: "Warn family members about this scam" },
    ],
  },
  deepfake: {
    title: "AI Deepfake Video Scam",
    warningSignsTitle: "Warning Signs of This Scam",
    warningSigns: [
      "Unexpected video call from family or friends",
      "They immediately ask for money",
      "Audio and video don't quite match up",
      "They act or speak differently than usual",
      "They rush you without giving you time to think",
      "They want unusual payment methods",
    ],
    whatToDoTitle: "What To Do If This Happens",
    whatToDo: [
      { step: "Step 1", description: "End the call if something feels wrong" },
      { step: "Step 2", description: "Contact them another way (phone, text)" },
      { step: "Step 3", description: "Ask personal questions only they would know" },
      { step: "Step 4", description: "Watch for unnatural movements or audio sync issues" },
      { step: "Step 5", description: "Set up a secret [code word] with family" },
      { step: "Step 6", description: "Report AI impersonation to police" },
    ],
  },
  general: {
    title: "General Scam Awareness",
    warningSignsTitle: "Common Scam Warning Signs",
    warningSigns: [
      "High pressure to act immediately without time to think",
      "Requests for money through untraceable methods",
      "Using fear, urgency, or guilt to manipulate you",
      "Asking you to keep it secret from others",
      "Offers that sound too good to be true",
      "Poor grammar, spelling, or unprofessional communication",
    ],
    whatToDoTitle: "How to Protect Yourself",
    whatToDo: [
      { step: "Step 1", description: "Slow down. Take your time to think" },
      { step: "Step 2", description: "Verify by calling official numbers yourself" },
      { step: "Step 3", description: "Never share passwords or account numbers" },
      { step: "Step 4", description: "Trust your instincts. If it feels wrong, it probably is" },
      { step: "Step 5", description: "Talk to family or friends before taking action" },
      { step: "Step 6", description: "Report scams to police and the FTC" },
    ],
  },
};

export default function LearningPage() {
  const { scenarioId } = useParams<{ scenarioId: string }>();
  const navigate = useNavigate();

  const learning = scenarioId ? learningData[scenarioId] : null;

  if (!learning) {
    return (
      <div className="min-h-screen bg-amber-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Learning content not found</h1>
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

  const pageText = `
    ${learning.title}.
    ${learning.warningSignsTitle}: ${learning.warningSigns.join(", ")}.
    ${learning.whatToDoTitle}: ${learning.whatToDo.map(item => `${item.step}, ${item.description}`).join(". ")}.
  `;

  return (
    <div className="min-h-screen bg-amber-50 p-8">
      <div className="max-w-5xl mx-auto">
        {/* Audio Button */}
        <div className="flex justify-end mb-8">
          <AudioButton text={pageText} autoPlay={true} />
        </div>

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            {learning.title}
          </h1>
          <div className="h-2 w-48 bg-amber-400 mx-auto rounded-full"></div>
        </div>

        {/* Warning Signs Section */}
        <div className="bg-white rounded-3xl shadow-2xl p-10 mb-8 border-4 border-red-300">
          <div className="flex items-center gap-4 mb-8 pb-6 border-b-4 border-gray-200">
            <AlertTriangle className="w-14 h-14 text-red-600" strokeWidth={2.5} />
            <h2 className="text-4xl font-bold text-red-700">
              {learning.warningSignsTitle}
            </h2>
          </div>
          <div className="space-y-6">
            {learning.warningSigns.map((sign, index) => (
              <div key={index} className="flex items-start gap-4 bg-red-50 p-6 rounded-2xl border-3 border-red-200">
                <div className="bg-red-500 text-white rounded-full w-12 h-12 flex items-center justify-center text-2xl font-bold flex-shrink-0 mt-1">
                  {index + 1}
                </div>
                <p className="text-2xl text-gray-900 flex-1 leading-relaxed font-medium">{sign}</p>
              </div>
            ))}
          </div>
        </div>

        {/* What To Do Section */}
        <div className="bg-white rounded-3xl shadow-2xl p-10 mb-10 border-4 border-green-300">
          <div className="flex items-center gap-4 mb-8 pb-6 border-b-4 border-gray-200">
            <ShieldCheck className="w-14 h-14 text-green-600" strokeWidth={2.5} />
            <h2 className="text-4xl font-bold text-green-700">
              {learning.whatToDoTitle}
            </h2>
          </div>
          <div className="space-y-6">
            {learning.whatToDo.map((item, index) => (
              <div key={index} className="bg-green-50 p-6 rounded-2xl border-3 border-green-200">
                <div className="flex items-start gap-4">
                  <div className="bg-green-500 text-white rounded-2xl px-6 py-3 min-w-fit">
                    <span className="text-2xl font-bold">{item.step}</span>
                  </div>
                  <div className="flex-1 pt-2">
                    <p className="text-2xl text-gray-900 leading-relaxed font-medium">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="space-y-6">
          {scenarioId !== "general" && (
            <button
              onClick={() => navigate(`/simulation/${scenarioId}`)}
              className="w-full bg-amber-500 hover:bg-amber-600 text-white text-3xl py-8 px-10 rounded-2xl shadow-2xl transition-all duration-200 font-bold hover:scale-105"
            >
              🎯 Practice This Scenario
            </button>
          )}
          <button
            onClick={() => navigate("/scenarios")}
            className="w-full bg-white hover:bg-gray-50 text-gray-900 text-3xl py-7 px-10 rounded-2xl border-4 border-gray-900 shadow-xl transition-all duration-200 font-bold hover:scale-105"
          >
            {scenarioId === "general" ? "Start Practice" : "Try Another Scenario"}
          </button>
          <button
            onClick={() => navigate("/")}
            className="w-full bg-white hover:bg-gray-50 text-gray-700 text-2xl py-6 px-8 rounded-2xl border-4 border-gray-400 shadow-xl transition-all duration-200 font-bold hover:scale-105"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
