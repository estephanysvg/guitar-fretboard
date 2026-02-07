import { useState, useEffect, useRef } from "react"; 

export const useMicrophone = () => {
    const [isActive, setIsActive] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const audioContextRef = useRef<AudioContext | null>(null);
    const mediaStreamRef = useRef<MediaStream | null>(null);
    const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);


    const start = async () => {

        try{

            const stream = await navigator.mediaDevices.getUserMedia({audio: true});
            mediaStreamRef.current = stream;
    
            const audioContext = new AudioContext();
            audioContextRef.current = audioContext;
    
            const source = audioContext.createMediaStreamSource(stream);
            sourceRef.current = source;
    
            setIsActive(true);

        }catch(error: any){
            setError(error.message || "No se pudo acceder al micrófono");
            setIsActive(false);
        }
    }

    const stop = () => {
        mediaStreamRef.current?.getTracks().forEach(track => track.stop());
        audioContextRef.current?.close();
        mediaStreamRef.current = null;
        audioContextRef.current = null;
        sourceRef.current = null;
        setIsActive(false);
    }

    return {isActive, start, stop, error, audioContextRef, sourceRef};
}