import { Button } from "@/components/ui/button"
import AlbumCover from "./AlbumCover";
import { useState } from "react";
import GuessInput from "./GuessInput.tsx"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "@/components/ui/dialog"



interface GameScreenProps {
    onBack: () => void;
    onResults: () => void;
    onScoreChange: (score: number) => void;
    onFail: (fail: boolean) => void;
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

const QUESTION: question = {      //-------SET QUESTION HERE-------\\
    imgSrc:"/Albums/question.jpg",             //ALBUM PICTURE
    answerID: [1276760743]                 //ALBUM ID - get from api search call
}


//const ANSWER_IDS = [1276760743] // The Miseducation of Lauryn Hill



    //const isCorrect = (album: Album) =>
    //ANSWER_IDS.includes(album.collectionId)

export default function GameScreen({ onResults, onScoreChange, onFail }: GameScreenProps) {

    const [guessNumber, setGuessNumber] = useState(0)
    const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null)
    const [correct, setCorrect] = useState(false)
    const [failed, setFailed] = useState(false)
    const [inputKey, setInputKey] = useState(0)   // used to reset the search box

    const gameOver = correct || failed

    const nextGuess = () => {
        if (guessNumber >= 5) {
            setFailed(true)
            onFail(true)
            onScoreChange(guessNumber)
        } else {
            setGuessNumber(prev => prev + 1)
        }
        setSelectedAlbum(null)
        setInputKey(k => k + 1)   // clears guess input
    }


    const handleSubmit = () => {
        if (!selectedAlbum || gameOver) return

        if (QUESTION.answerID.includes(selectedAlbum.collectionId)) {
            setCorrect(true)
            onScoreChange(guessNumber)   // set score to number of guesses
        } else {
            nextGuess()
        }
    }

    return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 relative z-10 min-h-screen">
    <h1 className="text-3xl font-bold">Guess The Album</h1>

    <div className="w-80">
        <AlbumCover
            imageSrc={QUESTION.imgSrc}
            guessNumber={guessNumber}
        />
    </div>

        <p>Guess {guessNumber + 1} of 6</p>
        <div className="flex flex-col items-center gap-4 w-full max-w-sm bg-card rounded-xl p-5 border">

            <div className="flex flex-col items-center justify-center">
                <GuessInput
                        key={inputKey}
                        onSelect={setSelectedAlbum}
                        disabled={gameOver}
                    />
            </div>

            <div className="inline-flex items-center justify-center gap-3 ">
                <Button
                    className="w-full"
                    onClick={handleSubmit}
                    disabled={!selectedAlbum || gameOver}
                    >
                    Submit Guess
                </Button>

                <Button
                    onClick={nextGuess}
                    disabled={gameOver}
                    variant="secondary"
                    >
                    Skip
                </Button>
            </div>
        </div>

    <Dialog open={gameOver}>
        <DialogContent showCloseButton={false}>
            <DialogHeader>
                <DialogTitle className="text-center font-heading">
                    {correct ? "BANG!" : "Game Over!"}
                </DialogTitle>

                <DialogDescription className="text-center">
                    {correct ?
                        `You got it in ${guessNumber + 1} attempts!`
                        :
                        "You Lose"}
                        <img
                            src={correct ? "/Albums/bang.avif" : "/Albums/lose.jpg"}
                            className="w-full rounded-lg"
                        />
                </DialogDescription>
            </DialogHeader>

            <DialogFooter>
                <Button
                    className="w-full"
                    onClick={onResults}
                >
                    See Results
                </Button>
            </DialogFooter>
        </DialogContent>
    </Dialog>


    </div>

    );
}
