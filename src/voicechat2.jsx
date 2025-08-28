import { useState } from "react";
import { useConversation } from "@elevenlabs/react";

export default function App() {
  const [started, setStarted] = useState(false);

  const conversation = useConversation({
    onConnect: () => console.log("✅ Connected to ElevenLabs"),
    onDisconnect: () => console.log("❌ Disconnected"),
    onError: (err) => console.error("❗ SDK Error:", err),
  });

  const start = async () => {
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      await conversation.startSession({
        agentId: "agent_6001k3fk39q1eq3b157ej88njxtc",
        connectionType: "webrtc",
      });
      setStarted(true);
    } catch (err) {
      console.error(err);
      alert("Failed to start voice agent.");
    }
  };

  const stop = async () => {
    await conversation.endSession();
    setStarted(false);
  };

  return (
    <div style={{ padding: 20 }}>
      <button onClick={start} disabled={started}>
        Start Voice Agent
      </button>
      <button onClick={stop} disabled={!started} style={{ marginLeft: 10 }}>
        Close
      </button>
    </div>
  );
}