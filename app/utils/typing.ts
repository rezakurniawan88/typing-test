export function calculateWPM(charsTyped: number, seconds: number) {
    if (seconds === 0) return 0;
    const words = charsTyped / 5;
    const minutes = seconds / 60;
    return Math.round(words / minutes);
}