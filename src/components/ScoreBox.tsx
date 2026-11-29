import { useEffect, useRef, useState } from "react";
import "./GameScreen.css"

interface ScoreBoxProps {
    label: string;
    value: number;
}

interface ScorePopup {
    id: number;
    amount: number;
}

/**
 * Általános pontjelző (használható jelenlegi és rekord pontra is) kártya felugró +pont animációval.
 */
export function ScoreBox({label, value}: ScoreBoxProps) {
    const [popups, setPopups] = useState<ScorePopup[]>([]);
    const prevValueRef = useRef<number>(value);
    const nextIdRef = useRef<number>(0);
    useEffect(() => {
        const diff = value - prevValueRef.current;
        prevValueRef.current = value;

        if (diff > 0) {
            const id = nextIdRef.current++;
            setPopups((prev) => [...prev, {id, amount: diff}]);
        }
    }, [value]);

    const removePopup = (id: number) => {
        setPopups((prev) => prev.filter((item) => item.id !== id));
    };

    return (
        <div className="score-box">
            <span className="score-label">{label}</span>
            <strong className="score-value">{value}</strong>
            {popups.map((popup) => (
                <span
                  key={popup.id}
                  className="score-addition"
                  onAnimationEnd={() => removePopup(popup.id)}
                >
                  +{popup.amount}
                </span>
            ))}
        </div>
    );
}