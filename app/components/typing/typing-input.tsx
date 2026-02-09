interface TypingInputProps {
    inputRef: React.RefObject<HTMLInputElement | null>;
    finished: boolean;
    currentInput: string;
    handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function TypingInput({ inputRef, finished, currentInput, handleChange }: TypingInputProps) {
    return (
        <input
            ref={inputRef}
            disabled={finished}
            value={currentInput}
            onChange={handleChange}
            placeholder="Start typing..."
            autoFocus
            className="w-full p-3 rounded bg-gray-700 outline-none focus:ring-2 focus:ring-blue-500 text-lg"
        />
    )
}
