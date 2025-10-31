import { useState, useRef, useEffect } from 'react';

function useTimer() {
    const [timeElapsed, setTimeElapsed] = useState(0);
    const timerRef = useRef(null);

    const startTimer = () => {
        if (timerRef.current) {
            clearInterval(timerRef.current);
        }
        timerRef.current = setInterval(() => {
            setTimeElapsed((prev) => prev + 1);
        }, 1000);
    };

    const resetTimer = () => {
        setTimeElapsed(0);
        startTimer();
    };

    useEffect(() => {
        startTimer();
        return () => clearInterval(timerRef.current);
    }, []);

    return { timeElapsed, resetTimer };
}

export default useTimer;