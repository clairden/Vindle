import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { useState } from "react";
import GameScreen from "./components/GameScreen";
import Result from "./components/Result";



function App() {
  const [score, setScore] = useState(0);
  const [failed, setFailed] = useState(false);
  const [screen, setScreen] =
    useState<"home" | "game" | "results">("home");

    function startGame() {
        setScore(0)
        setFailed(false)
        setScreen("game")
    }
    
  return (
    <main className="min-h-screen flex items-center justify-center p-6">

      {screen === "home" && (
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="font-heading text-2xl">
              Vindle
            </CardTitle>

            <CardDescription>
              Guess the album.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <Button
              className="w-full"
              onClick={startGame}
            >
              Start Game
            </Button>
          </CardContent>
        </Card>
      )}

      {screen === "game" && (
        <GameScreen
          onBack={() => setScreen("home")}
          onResults={() => setScreen("results")}
          onScoreChange={setScore}
          onFail={setFailed}
        />
      )}

      {screen === "results" && (
        <Result
        score={score}
        failed={failed}
          onHome={() => setScreen("home")}
        />
      )}

    </main>
  );
}


export default App
