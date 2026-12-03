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

import { Beams } from "@/components/ui/beams";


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
  <div className="relative min-h-screen">

    
      <main className="min-h-screen flex items-center justify-center p-6 relative z-10 min-h-screen">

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
        <div className="fixed inset-0 w-screen h-screen z-0 pointer-events-none">
            <Beams
            className="w-full h-full"
            angle={24}
            colors={["var(--foreground)", "var(--muted-foreground)"]}
            glow={0.3}
            opacity={0.36}
            speed={0.6}
            tracks={0.9}
            spread={1.3}
            />
        </div>
  </div>
  );
}


export default App
