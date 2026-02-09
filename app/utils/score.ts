export function getHighScore() {
    if(typeof window === "undefined") return 0;
    return Number(localStorage.getItem("highScore") || 0);
}

export function setHighScore(score: number) {
    localStorage.setItem("highScore", score.toString());
}