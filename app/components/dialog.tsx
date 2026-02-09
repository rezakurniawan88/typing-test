interface DialogProps {
    finished: boolean;
    wpm: number | null;
    accuracy: number;
    correctChar: number;
    totalChars: number;
    highscore: number;
    resetTest: () => void;
}

export default function Dialog({ finished, wpm, accuracy, correctChar, totalChars, highscore, resetTest }: DialogProps) {
    return (
        <div>
            {finished ? (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
                    <div className="relative bg-gray-800 rounded-2xl p-7 max-w-sm w-full mx-4 border border-gray-700 duration-300">
                        <h2 className="text-xl font-bold text-center text-white mb-6">Test Complete! 🎉</h2>
                        <button onClick={resetTest} className="absolute top-4 right-4 text-gray-400 hover:text-white">
                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide-x-icon"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                        </button>

                        <div className="grid grid-cols-2 gap-4 mb-6">
                            <div className="bg-gray-900 px-6 py-4 rounded-lg text-center">
                                <p className="text-sm text-gray-400 mb-2">WPM</p>
                                <p className="text-xl font-bold text-blue-400 mb-2">{wpm}</p>
                            </div>
                            <div className="bg-gray-900 px-6 py-4 rounded-lg text-center">
                                <p className="text-sm text-gray-400 mb-2">Accuracy</p>
                                <p className="text-xl font-bold text-blue-400 mb-2">{accuracy}%</p>
                            </div>
                            <div className="bg-gray-900 px-6 py-4 rounded-lg text-center">
                                <p className="text-sm text-gray-400 mb-2">Characters</p>
                                <p className="text-xl font-bold text-blue-400 mb-2">{correctChar} / {totalChars}</p>
                            </div>
                            <div className="bg-gray-900 px-6 py-4 rounded-lg text-center">
                                <p className="text-sm text-gray-400 mb-2">High Score</p>
                                <p className="text-xl font-bold text-blue-400 mb-2">{highscore} WPM</p>
                            </div>
                        </div>

                        {wpm && wpm > highscore ? (
                            <div className="bg-yellow-900 border border-yellow-500 rounded-lg p-3 mb-6 text-center">
                                <p className="text-yellow-300 font-semibold">🌟 New Personal Best!</p>
                            </div>
                        ) : null}

                        <button onClick={resetTest} className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 py-2.5 rounded-lg font-semibold text-xs transition-colors text-white">Try Again</button>
                    </div>
                </div>
            ) : null}
        </div>
    )
}
