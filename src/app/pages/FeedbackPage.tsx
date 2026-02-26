import { useParams, useNavigate } from "react-router";
import { CheckCircle, XCircle } from "lucide-react";
import { AudioButton } from "../components/AudioButton";

const feedbackData: Record<string, {
  correct: {
    title: string;
    explanation: string;
  };
  incorrect: {
    title: string;
    explanation: string;
  };
}> = {
  grandchild: {
    correct: {
      title: "Good Choice! ✓",
      explanation: "You hung up and called your grandchild's regular number. They confirmed they were safe and fine. The original caller was a scammer! Scammers want you to panic so you don't have time to think before sending money.",
    },
    incorrect: {
      title: "Be Careful",
      explanation: "Scammers love to say things like [hurry] and [no time] to make you panic. Next time, don't rush. Hang up and call your grandchild's regular number to check. If it's real, a few minutes won't matter.",
    },
  },
  bank: {
    correct: {
      title: "Good Choice! ✓",
      explanation: "You hung up and called your bank using the official number on your bank card. The bank said there was no problem with your account and they never called you. Real banks never ask for your full account number or social security number over the phone.",
    },
    incorrect: {
      title: "Be Careful",
      explanation: "Real banks will never call and ask for your account number, password, or social security number. Scammers try to scare you by saying your account has a problem. Next time, hang up and call the official number on your bank card yourself.",
    },
  },
  package: {
    correct: {
      title: "Good Choice! ✓",
      explanation: "You didn't click the link. Instead, you called the delivery company directly using their official number. They confirmed they never sent you that text message and you have no package. That text was from a scammer. Clicking the link could have let them steal your information or control your phone.",
    },
    incorrect: {
      title: "Be Careful",
      explanation: "Never click links in text messages! Scammers send fake links that can install viruses or take you to fake websites that steal your information. If you really have a package, the delivery person will call you. When in doubt, call the company directly using their official number.",
    },
  },
  deepfake: {
    correct: {
      title: "Good Choice! ✓",
      explanation: "You ended the video call and contacted them using a different method. They said they never made that video call to you. The scammer used AI computer technology to make a fake video that looked and sounded like them! Scammers can now make very realistic fake videos.",
    },
    incorrect: {
      title: "Be Careful",
      explanation: "Scammers now use AI computer technology to create fake videos that look and sound like real people. Even if the video looks like someone you know, be careful. If they suddenly ask for money, don't give it. Hang up and contact them another way to verify it's really them.",
    },
  },
};

export default function FeedbackPage() {
  const { scenarioId, correct } = useParams<{ scenarioId: string; correct: string }>();
  const navigate = useNavigate();

  const feedback = scenarioId ? feedbackData[scenarioId] : null;
  const isCorrect = correct === "correct";

  if (!feedback) {
    return (
      <div className="min-h-screen bg-amber-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Feedback not found</h1>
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

  const currentFeedback = isCorrect ? feedback.correct : feedback.incorrect;

  const pageText = `
    ${currentFeedback.title}
    ${currentFeedback.explanation}
  `;

  return (
    <div className="min-h-screen bg-amber-50 p-8 flex items-center justify-center">
      <div className="max-w-4xl w-full">
        {/* Audio Button */}
        <div className="flex justify-end mb-6">
          <AudioButton text={pageText} autoPlay={true} />
        </div>

        {/* Feedback Card */}
        <div className={`bg-white rounded-3xl shadow-2xl p-12 md:p-16 border-8 ${isCorrect ? "border-green-400" : "border-orange-400"}`}>
          {/* Icon and Title */}
          <div className="flex flex-col items-center text-center mb-10">
            {isCorrect ? (
              <CheckCircle className="w-32 h-32 text-green-600 mb-6" strokeWidth={2.5} />
            ) : (
              <XCircle className="w-32 h-32 text-orange-600 mb-6" strokeWidth={2.5} />
            )}
            <h1 className={`text-6xl font-bold mb-8 ${isCorrect ? "text-green-700" : "text-orange-700"}`}>
              {currentFeedback.title}
            </h1>
          </div>

          {/* Explanation */}
          <div className={`${isCorrect ? "bg-green-50 border-green-300" : "bg-orange-50 border-orange-300"} border-4 rounded-2xl p-10 mb-10`}>
            <p className="text-3xl text-gray-900 leading-loose font-medium">
              {currentFeedback.explanation}
            </p>
          </div>

          {/* Buttons */}
          <div className="space-y-6">
            <button
              onClick={() => navigate(`/learning/${scenarioId}`)}
              className="w-full bg-amber-500 hover:bg-amber-600 text-white text-3xl py-8 px-10 rounded-2xl shadow-2xl transition-all duration-200 font-bold hover:scale-105"
            >
              📚 Learn How to Protect Yourself
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <button
                onClick={() => navigate("/scenarios")}
                className="w-full bg-white hover:bg-gray-50 text-gray-900 text-2xl py-7 px-8 rounded-2xl border-4 border-gray-900 shadow-xl transition-all duration-200 font-bold hover:scale-105"
              >
                Try Another Scenario
              </button>
              <button
                onClick={() => navigate(`/simulation/${scenarioId}`)}
                className="w-full bg-white hover:bg-gray-50 text-amber-600 text-2xl py-7 px-8 rounded-2xl border-4 border-amber-600 shadow-xl transition-all duration-200 font-bold hover:scale-105"
              >
                Practice Again
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
