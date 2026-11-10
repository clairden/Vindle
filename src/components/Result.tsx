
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
    onHome: () => void;
}

export default function Result({ score, onHome }: ResultProps) {
    return (
    <Card className="w-full max-w-md">
        <CardHeader className="text-center">
        <CardTitle className="font-heading text-2xl">
            Results
        </CardTitle>

        <CardDescription>
            Here's how you did!
        </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col items-center gap-6">
        <h2 className="text-4xl font-bold">
            {score} / 6
        </h2>

        <Button className="w-full" onClick={onHome}>
            Back to Home
        </Button>
        </CardContent>
    </Card>
    );
}
