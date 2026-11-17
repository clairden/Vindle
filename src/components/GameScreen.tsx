import { Button } from "@/components/ui/button"
import AlbumCover from "./AlbumCover";
import { useState } from "react";
import GuessInput from "./GuessInput.tsx"


interface GameScreenProps {
    onBack: () => void;
    onResults: () => void;
    onScoreChange: (score: number) => void;
}

interface Album {
    collectionId: number
    collectionName: string
    artistName: string
    trackCount: number
}

export default function GameScreen({ onBack, onResults, onScoreChange, }: GameScreenProps) {
    const [guessNumber, setGuessNumber] = useState(0);
    const correct: boolean = false
    const answer: string = ""
    return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6">
    <h1 className="text-3xl font-bold">Guess The Album</h1>

    <div className="w-80">
        <AlbumCover
          imageSrc="/Albums/ColoringBook.jpg" //input picture source destination
            guessNumber={guessNumber}
        />
    </div>

    <p>Guess {guessNumber + 1} of 6</p>

    <div className="flex flex-col items-center justify-center">
        <GuessInput />
    </div>

    <Button
        className="w-full"
        //disabled={!selectedAlbum}
        //onClick={() => {if (selectedAlbum) {onGuess(selectedAlbum)}}}
        >
        Submit Guess
    </Button>

    <Button
        className="w-full"
        onClick={() => setGuessNumber((prev) => Math.min(prev + 1, 5))}
        disabled={guessNumber >= 5}
        variant="secondary"
        >
        Skip Guess
    </Button>

    {(guessNumber == 5 || correct) ?  (
        
        <Button
        className="w-full"
        variant="secondary"
        onClick={onResults}
        >
            See results
        </Button>
    ):null }

    </div>

    );
}
