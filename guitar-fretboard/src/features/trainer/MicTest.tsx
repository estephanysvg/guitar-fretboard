import React, { useEffect, useState } from "react";
import { useMicrophone } from "../../audio/useMicrophone";

interface MicTestProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MicTest: React.FC<MicTestProps> = ({ isOpen, onClose }) => {
  const { isActive, start, stop, error } = useMicrophone();
  const [currentNote, setCurrentNote] = useState<string | null>(null);

  // Cuando se cierra el popup, detenemos el micrófono
  useEffect(() => {
    if (!isOpen) {
      stop();
      setCurrentNote(null);
    }
  }, [isOpen, stop]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-base-100 p-6 rounded-xl shadow-lg w-96 text-center">
        <h3 className="text-xl font-bold mb-4">🎤 Test de Micrófono</h3>

        {error && <p className="text-error mb-2">{error}</p>}

        <div className="flex justify-center gap-2 mb-4">
          <button
            className="btn btn-primary"
            onClick={start}
            disabled={isActive}
          >
            Activar
          </button>
          <button
            className="btn btn-secondary"
            onClick={stop}
            disabled={!isActive}
          >
            Detener
          </button>
        </div>

        <p className="mb-2">
          Estado: <span className="font-semibold">{isActive ? "Escuchando" : "Inactivo"}</span>
        </p>
        <p className="mb-4">
          Nota detectada: <span className="font-semibold">{currentNote || "–"}</span>
        </p>

        <button className="btn btn-outline btn-sm" onClick={onClose}>
          Cerrar
        </button>
      </div>
    </div>
  );
};
