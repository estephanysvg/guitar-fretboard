import React, { useState } from "react";
import { MicTest } from "./MicTest";

export const NoteTrainer: React.FC = () => {
  const [isMicOpen, setIsMicOpen] = useState(false);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Fretboard Game 🎸</h2>

      <button
        className="btn btn-accent mb-4"
        onClick={() => setIsMicOpen(true)}
      >
        Abrir Test de Micrófono
      </button>

      {/* Aquí iría tu Fretboard y lógica del juego */}
      <div className="mb-6">
        <p>💡 Juega tocando la nota que aparece en pantalla</p>
      </div>

      {/* Popup MicTest */}
      <MicTest isOpen={isMicOpen} onClose={() => setIsMicOpen(false)} />
    </div>
  );
};
