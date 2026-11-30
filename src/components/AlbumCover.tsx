import { useEffect, useRef } from "react";

interface AlbumCoverProps {
    imageSrc: string;
    guessNumber: number;
}

export default function AlbumCover({
    imageSrc,
    guessNumber,
}: AlbumCoverProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const image = new Image();

        image.onload = () => {
            console.log("Image loaded:", imageSrc);
            console.log("Dimensions:", image.width, image.height);

            const pixelSizes = [4, 12, 25, 45, 60, 350];
            const size = pixelSizes[Math.min(guessNumber, 5)];

            const tempCanvas = document.createElement("canvas");
            tempCanvas.width = size;
            tempCanvas.height = size;

            const tempCtx = tempCanvas.getContext("2d");
            if (!tempCtx) return;

            tempCtx.drawImage(image, 0, 0, size, size);

            ctx.imageSmoothingEnabled = false;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(tempCanvas, 0, 0, canvas.width, canvas.height);

            console.log("Canvas drawn successfully");
        };

        image.onerror = () => {
            console.error("Failed to load image:", imageSrc);
        };

        image.src = imageSrc;

        return () => {
            image.onload = null;
            image.onerror = null;
        };

    }, [imageSrc, guessNumber]);

    return (
        <canvas
            ref={canvasRef}
            width={350}
            height={350}
            className="w-full rounded-lg"
        />
    );
}
