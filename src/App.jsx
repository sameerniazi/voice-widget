import React from "react";
import FloatingVoiceWidget from "./FloatingVoiceWidget";

function App() {
  return (
    <div>
      <h1 className="p-6 text-3xl">My Website</h1>
      {/* Pass agentId directly */}
      <FloatingVoiceWidget agentId="agent_9601k1ya50g4erc98rahnn5p18er" />
    </div>
  );
}

export default App;
