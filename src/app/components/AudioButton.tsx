import { Volume2, VolumeX } from "lucide-react";
import { useState, useEffect } from "react";

interface AudioButtonProps {
  text: string;
  autoPlay?: boolean;
}

export function AudioButton({ text, autoPlay = false }: AudioButtonProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    if (autoPlay) {
      speakText();
    }
  }, [autoPlay, text]);

  const speakText = () => {
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.75; // Slower speed for elderly
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  return (
    <button
      onClick={isSpeaking ? stopSpeaking : speakText}
      className="bg-amber-500 hover:bg-amber-600 text-white p-4 rounded-2xl shadow-lg transition-colors duration-200 flex items-center justify-center min-w-[80px] min-h-[80px]"
      aria-label={isSpeaking ? "Stop reading" : "Click to read aloud"}
    >
      {isSpeaking ? (
        <VolumeX className="w-10 h-10" strokeWidth={2.5} />
      ) : (
        <Volume2 className="w-10 h-10" strokeWidth={2.5} />
      )}
    </button>
  );
}
