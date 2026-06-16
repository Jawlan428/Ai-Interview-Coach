import { useState, useRef, useCallback } from "react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyRecognition = any;

const getSpeechRecognition = (): AnyRecognition | null => {
  if (typeof window === "undefined") return null;
  const w = window as Record<string, AnyRecognition>;
  const SR = w["SpeechRecognition"] ?? w["webkitSpeechRecognition"] ?? null;
  return SR;
};

export const useVoiceInput = (onTranscript: (text: string) => void) => {
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const recognitionRef = useRef<AnyRecognition>(null);
  const baseTextRef = useRef("");
  const isSupported = !!getSpeechRecognition();

  const start = useCallback(
    (currentText: string) => {
      const SR = getSpeechRecognition();
      if (!SR) {
        setError("Voice input is not supported in this browser.");
        return;
      }

      try {
        const recognition = new SR();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = "en-US";

        baseTextRef.current = currentText.trim();

        recognition.onresult = (event: AnyRecognition) => {
          let interim = "";
          let finalText = "";
          for (let i = 0; i < event.results.length; i++) {
            const result = event.results[i];
            if (result.isFinal) finalText += result[0].transcript;
            else interim += result[0].transcript;
          }
          const base = baseTextRef.current;
          const separator = base ? " " : "";
          onTranscript(base + separator + finalText + interim);
          if (finalText) {
            baseTextRef.current = base + separator + finalText.trim();
          }
        };

        recognition.onerror = (event: AnyRecognition) => {
          console.error("Speech recognition error:", event.error);
          if (event.error === "not-allowed") {
            setError("Microphone permission denied. Please allow microphone access.");
          } else if (event.error === "no-speech") {
            setError("No speech detected. Try again.");
          } else {
            setError(`Voice error: ${event.error}`);
          }
          setIsListening(false);
        };

        recognition.onend = () => setIsListening(false);

        recognition.start();
        recognitionRef.current = recognition;
        setIsListening(true);
        setError(null);
      } catch (e) {
        console.error("Failed to start recognition:", e);
        setError("Failed to start voice input.");
      }
    },
    [onTranscript],
  );

  const stop = useCallback(() => {
    recognitionRef.current?.stop();
    recognitionRef.current = null;
    setIsListening(false);
  }, []);

  return { isListening, isSupported, error, start, stop };
};
