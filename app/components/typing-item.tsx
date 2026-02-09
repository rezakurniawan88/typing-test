"use client"

import { JSX, useCallback, useEffect, useMemo, useRef, useState } from "react"
import { calculateWPM } from "../utils/typing";
import { getHighScore } from "../utils/score";
import { TEST_DURATION, TOTAL_LINES, WORD_LIST, WORDS_PER_LINE } from "../utils/config";
import Dialog from "./dialog";
import TypingInput from "./typing/typing-input";
import Link from "next/link";

export default function TypingItem() {
    const [words, setWords] = useState<string[]>([]);
    const [currentWordIndex, setCurrentWordIndex] = useState<number>(0);
    const [currentInput, setCurrentInput] = useState<string>("");
    const [timeLeft, setTimeLeft] = useState<number>(TEST_DURATION);
    const [started, setStarted] = useState<boolean>(false);
    const [finished, setFinished] = useState<boolean>(false);
    const [wpm, setWpm] = useState<number | null>(null);
    const [accuracy, setAccuracy] = useState<number>(0);
    const [highScore, setHighScore] = useState<number>(0);
    const [wordResults, setWordResults] = useState<boolean[]>([]);
    const [correctChars, setCorrectChars] = useState<number>(0);
    const [totalChars, setTotalChars] = useState<number>(0);
    const inputRef = useRef<HTMLInputElement>(null);

    const generateRandomWords = useCallback((count: number = 100) => {
        const randomWords: string[] = [];
        for (let i = 0; i < count; i++) {
            const randomIndex = Math.floor(Math.random() * WORD_LIST.length);
            randomWords.push(WORD_LIST[randomIndex]);
        };
        return randomWords;
    }, []);

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        if (finished) return;
        if (!started) setStarted(true);

        const value = e.target.value;

        if (value.endsWith(" ")) {
            handleWordComplete(value.trim());
            return;
        }
        setCurrentInput(value);
    }

    function handleWordComplete(typedWord: string) {
        const currentWord = words[currentWordIndex];
        const isCorrect = typedWord === currentWord;

        setWordResults(prev => [...prev, isCorrect]);

        if (isCorrect) {
            setCorrectChars(prev => prev + currentWord.length + 1);
        }
        setTotalChars(prev => prev + typedWord.length + 1);
        setCurrentWordIndex(prev => prev + 1);
        setCurrentInput("");
    }

    function finishTest() {
        const acc = totalChars === 0 ? 0 : Math.round((correctChars / totalChars) * 100);
        const speed = calculateWPM(correctChars, TEST_DURATION - timeLeft);

        setAccuracy(acc);
        setWpm(speed);
        setFinished(true);

        if (speed > highScore) {
            setHighScore(speed);
        }
    }

    function resetTest() {
        setWords(generateRandomWords(100));
        setCurrentWordIndex(0);
        setCurrentInput("");
        setTimeLeft(TEST_DURATION);
        setStarted(false);
        setFinished(false);
        setWpm(0);
        setAccuracy(0);
        setWordResults([]);
        setCorrectChars(0);
        setTotalChars(0);
        inputRef.current?.focus();
    }

    const visibleWords = useMemo(() => {
        const startLine = Math.floor(currentWordIndex / WORDS_PER_LINE);
        const startIndex = startLine * WORDS_PER_LINE;
        const endIndex = startIndex + (WORDS_PER_LINE * TOTAL_LINES);
        return words.slice(startIndex, endIndex);
    }, [words, currentWordIndex])

    useEffect(() => {
        setWords(generateRandomWords(100));
        setHighScore(getHighScore());
    }, [generateRandomWords])

    useEffect(() => {
        if (!started || finished) return;

        if (timeLeft === 0) {
            finishTest();
            return;
        }

        const interval = setInterval(() => {
            setTimeLeft((t) => t - 1);
        }, 1000);

        return () => clearInterval(interval);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [started, timeLeft, finished]);

    useEffect(() => {
        if (currentWordIndex > words.length - 20 && !finished) {
            setWords(prev => [...prev, ...generateRandomWords(50)]);
        }
    }, [currentWordIndex, words.length, finished, generateRandomWords]);

    const renderedWords = useMemo(() => {
        const startLine = Math.floor(currentWordIndex / WORDS_PER_LINE);
        const startIndex = startLine * WORDS_PER_LINE;

        return visibleWords.map((word, i) => {
            const actualIndex = startIndex + i;
            const isActive = actualIndex === currentWordIndex;
            const isPast = actualIndex < currentWordIndex;

            let colorClass = "text-gray-400";
            let bgClass = "";

            if (isPast) {
                const resultIndex = actualIndex;
                colorClass = wordResults[resultIndex] ? "text-green-500" : "text-red-500";
            } else if (isActive) {
                bgClass = "bg-gray-700 px-1 rounded";

                if (currentInput.length > 0) {
                    return (
                        <span key={actualIndex} className={`${bgClass} inline-block`}>
                            {word.split("").map((char, charIndex) => {
                                let charColor = "text-gray-400";
                                if (charIndex < currentInput.length) {
                                    charColor = currentInput[charIndex] === char ? "text-green-500" : "text-red-500";
                                }
                                return (
                                    <span key={charIndex} className={charColor}>{char}</span>
                                );
                            })}
                            {currentInput.length > word.length && (
                                <span className="text-red-500">
                                    {currentInput.substring(word.length)}
                                </span>
                            )}
                        </span>
                    );
                }
            }

            return (
                <span key={actualIndex} className={`${colorClass} ${bgClass}`}>
                    {word}
                </span>
            )
        })
    }, [visibleWords, currentWordIndex, currentInput, wordResults]);

    const renderedLines = useMemo(() => {
        const lines: JSX.Element[][] = [];
        for (let i = 0; i < renderedWords.length; i += WORDS_PER_LINE) {
            const lineWords = renderedWords.slice(i, i + WORDS_PER_LINE);
            lines.push(lineWords);
        }
        return lines;
    }, [renderedWords]);

    return (
        <div className="relative min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
            <div className="w-full max-w-3xl bg-gray-800 p-6 rounded-2xl shadow-lg space-y-8">
                <div className="flex justify-between items-center px-2">
                    <div className="flex flex-col items-center">
                        <p className="text-xs text-gray-400">Time</p>
                        <p className="text-xl font-bold">{timeLeft}</p>
                    </div>
                    <h1 className="text-2xl font-bold text-center pl-20">Typing Speed Test</h1>
                    <p className="text-center text-yellow-400 font-semibold">High Score: {highScore ?? 0} WPM</p>
                </div>

                <div className="text-xl leading-relaxed bg-gray-900 px-5 py-3 rounded font-mono overflow-hidden h-24">
                    {renderedLines.map((line, index) => (
                        <div key={index} className="mb-3">
                            {line.map((word, index) => (
                                <span key={index}>
                                    {word}
                                    {index < line.length - 1 && " "}
                                </span>
                            ))}
                        </div>
                    ))}
                </div>

                <div className="flex items-center gap-3">
                    <TypingInput
                        inputRef={inputRef}
                        finished={finished}
                        currentInput={currentInput}
                        handleChange={handleChange}
                    />
                    <button onClick={resetTest} className="bg-blue-600 hover:bg-blue-700 px-4 py-3 rounded font-semibold transition-colors cursor-pointer" title="Reset Test">
                        <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></svg>
                    </button>
                </div>
            </div>

            <Dialog
                finished={finished}
                wpm={wpm}
                accuracy={accuracy}
                correctChar={correctChars}
                totalChars={totalChars}
                highscore={highScore}
                resetTest={resetTest}
            />

            <footer className="text-xs text-center text-gray-500 absolute bottom-5">© {new Date().getFullYear()} <Link href="/" className="hover:underline">Typing Speed Test</Link></footer>
        </div>
    )
}
