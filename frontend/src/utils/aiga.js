import React, { useEffect, useRef, useState } from "react";

export default function AigaAssistant() {
  const [speaking, setSpeaking] = useState(false);
  const synthRef = useRef(window.speechSynthesis);
  const recognitionRef = useRef(null);

  useEffect(() => {
    if (!("webkitSpeechRecognition" in window)) {
      alert("Speech recognition not supported in this browser.");
      return;
    }

    const SpeechRecognition = window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = true;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const transcript = event.results[event.results.length - 1][0].transcript.trim().toLowerCase();
      console.log("Heard:", transcript);

      if (transcript.includes("aiga")) {
        handleWakeWord();
      }
    };

    recognition.onerror = (e) => console.error("Recognition error:", e);
    recognition.onend = () => recognition.start(); // restart if it stops

    recognition.start();
    recognitionRef.current = recognition;

    return () => recognition.stop();
  }, []);

  const handleWakeWord = () => {
    const synth = synthRef.current;
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      console.log("Aiga interrupted.");
    } else {
      const utter = new SpeechSynthesisUtterance("Hello, I’m Aiga. How can I help you?");
      utter.onstart = () => setSpeaking(true);
      utter.onend = () => setSpeaking(false);
      synth.speak(utter);
      console.log("Aiga speaking...");
    }
  };

  return (
    <div style={{ padding: 20, textAlign: "center" }}>
      <h2>👂 Aiga Assistant</h2>
      <p>Say <b>“Aiga”</b> to make it speak or stop.</p>
      <p>Status: {speaking ? "🗣️ Speaking..." : "🎧 Listening..."}</p>
    </div>
  );
}
