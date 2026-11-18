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

interface question {
    imgSrc: string
    answerID: number[]
}

const QUESTION: question = {
    imgSrc:"/Albums/ColoringBook.jpg",
    answerID: [1659935873]
}


const ANSWER_IDS = [1659935873] //coloring book - chance the rapper



    const isCorrect = (album: Album) =>
    ANSWER_IDS.includes(album.collectionId)

export default function GameScreen({ onBack, onResults, onScoreChange, }: GameScreenProps) {
    const [guessNumber, setGuessNumber] = useState(0)
    const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null)
    const [correct, setCorrect] = useState(false)
    const [failed, setFailed] = useState(false)
    const [inputKey, setInputKey] = useState(0)   // used to reset the search box

    const gameOver = correct || failed

    const nextGuess = () => {
        if (guessNumber >= 5) {
            setFailed(true)
        } else {
            setGuessNumber(prev => prev + 1)
        }
        setSelectedAlbum(null)
        setInputKey(k => k + 1)   // remounts GuessInput -> clears it
    }


    const handleSubmit = () => {
        if (!selectedAlbum || gameOver) return

        if (QUESTION.answerID.includes(selectedAlbum.collectionId)) {
            setCorrect(true)
            onScoreChange(6 - guessNumber)   // fewer guesses = higher score
        } else {
            nextGuess()
        }
    }

    return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6">
    <h1 className="text-3xl font-bold">Guess The Album</h1>

    <div className="w-80">
        <AlbumCover
          imageSrc={QUESTION.imgSrc} //input picture source destination
            guessNumber={guessNumber}
        />
    </div>

    <p>Guess {guessNumber + 1} of 6</p>

    <div className="flex flex-col items-center justify-center">
        <GuessInput
                key={inputKey}
                onSelect={setSelectedAlbum}
                disabled={gameOver}
            />
    </div>

    <Button
        className="w-full"
        onClick={handleSubmit}
        disabled={!selectedAlbum || gameOver}
        >
        Submit Guess
    </Button>

    <Button
        className="w-full"
        onClick={nextGuess}
        disabled={gameOver}
        variant="secondary"
        >
        Skip Guess
    </Button>

    {gameOver && (
                <Button 
                className="w-full" 
                variant="secondary" 
                onClick={onResults}>
                    See results
                </Button>
            )}

    </div>

    );
}
