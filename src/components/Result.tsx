
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";


interface ResultProps {
    score: number;
    failed: boolean;
    onHome: () => void;
}

export default function Result({ score, failed, onHome }: ResultProps) {
        const resultMsg = (() => { 
            switch(score){
                case 0:
                    return(
                        <CardDescription>
                            The Goat.
                        </CardDescription>
                    )
                case 1:
                    return(
                        <CardDescription>
                            You're locked in.
                        </CardDescription>
                    )
                case 2:
                    return(
                        <CardDescription>
                            Average.
                        </CardDescription>
                    )
                case 3:
                    return(
                        <CardDescription>
                            Getting There.
                        </CardDescription>
                    )
                case 4:
                    return(
                        <CardDescription>
                            Do You Even Listen to Music?
                        </CardDescription>
                    )
                case 5:
                    return(
                        <CardDescription>
                            Lock in Bro.
                        </CardDescription>
                    )
                case 6:
                    return(
                        <CardDescription>
                            Embarrassing...
                        </CardDescription>
                    )
                default:
                    return(
                        <CardDescription>
                            Score Not Found.
                        </CardDescription>
                    )
            }
        })();
    return (
        <Card className="w-full max-w-md">
            <CardTitle className="font-heading text-2xl text-center">
                Results
            </CardTitle>
            <div className="items-center justify-center pr-10 pl-10 text-center">
                <img className="rounded-2xl" src="/Albums/question.jpg"/>
                <h1 className="pt-3">The Miseducation of Lauryn Hill - Lauryn Hill</h1>
            </div>
            <CardHeader className="text-center">
                {resultMsg}
            </CardHeader>

        <CardContent className="flex flex-col items-center gap-6">
            
            {!failed ?
                <h2 className="text-4xl font-bold text-center text-green-500">
                    You Got It In <u>{score + 1}</u> {score + 1 > 1 ? "Guesses" : "Guess"}
                </h2>
                :
                <h2 className="text-4xl font-bold text-center text-red-500">
                    You Fail.
                </h2>
            }

            <Button className="w-full" onClick={onHome}>
                Back to Home
            </Button>   
        </CardContent>
    </Card>
    );
}
