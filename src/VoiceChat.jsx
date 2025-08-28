import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PhoneCall, Headphones } from "lucide-react";
import { useConversation } from "@elevenlabs/react";

const VoiceAgent = () => {
  const [agentId, setAgentId] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // ✅ Get agentId from URL query param (iframe src)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("agentId");
    if (id) {
      setAgentId(id);
    } else {
      setErrorMsg("Agent ID missing in URL");
    }
  }, []);

  const conversation = useConversation({
    onConnect: () => console.log("✅ Connected to ElevenLabs"),
    onDisconnect: () => console.log("❌ Disconnected"),
    onMessage: (msg) => console.log("📩 Message:", msg),
    onError: (err) => {
      console.error("❗ SDK Error:", err);
      setErrorMsg(err.message || "Connection error occurred");
    },
  });

  const getVoiceState = () => {
    if (errorMsg) return "error";
    switch (conversation.status) {
      case "disconnected":
        return "idle";
      case "connecting":
        return "connecting";
      case "connected":
        return conversation.isSpeaking ? "speaking" : "listening";
      default:
        return "idle";
    }
  };

  const state = getVoiceState();

  const handleStartCall = async () => {
    try {
      setErrorMsg("");
      await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!agentId) throw new Error("Agent ID is required");
      await conversation.startSession({
        agentId: agentId,
        connectionType: "webrtc",
      });
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const handleEndCall = async () => {
    try {
      await conversation.endSession();
      setErrorMsg("");
    } catch (err) {
      console.error("Error ending session:", err);
    }
  };

  const LoadingDots = () => (
    <div className="flex space-x-1">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-2 h-2 bg-blue-500 rounded-full"
          animate={{ scale: [0, 1, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
    </div>
  );

  return (
    <div className="flex justify-center mt-10 w-full">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white shadow-xl rounded-2xl p-6 text-center space-y-6 max-w-md w-full border border-gray-200"
      >
        {/* Header */}
        <h1 className="text-2xl font-bold text-gray-800">AI Voice Assistant</h1>
        <p className="text-gray-600 text-lg">
          Talk in real-time with your AI Assistant
        </p>

        {/* Error Message */}
        {errorMsg && (
          <div className="p-3 bg-red-100 text-red-700 rounded-lg text-sm">
            {errorMsg}
          </div>
        )}

        {/* State Buttons */}
        <AnimatePresence>
          {state === "idle" && (
            <div className="flex justify-center">
              <motion.button
                onClick={handleStartCall}
                className="w-64 h-14 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold text-lg rounded-xl shadow-md hover:shadow-xl transition-all duration-300 flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Headphones className="w-5 h-5 mr-2" />
                Talk to AI Assistant
              </motion.button>
            </div>
          )}

          {state === "connecting" && (
            <div className="w-64 h-14 mx-auto bg-blue-100 border border-blue-300 rounded-xl flex items-center justify-center space-x-3 shadow-inner">
              <LoadingDots />
              <span className="text-blue-700 font-medium">Connecting...</span>
            </div>
          )}

          {(state === "listening" || state === "speaking") && (
            <div className="space-y-4">
              <div className="text-lg font-medium text-green-600">
                {state === "listening"
                  ? "Listening..."
                  : "Assistant is Speaking"}
              </div>
              <motion.button
                onClick={handleEndCall}
                className="w-14 h-14 bg-red-500 text-white rounded-full flex items-center justify-center shadow-md hover:shadow-xl transition-all duration-300 mx-auto"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <PhoneCall className="w-5 h-5" />
              </motion.button>
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default VoiceAgent;
