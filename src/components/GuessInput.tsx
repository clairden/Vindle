import { useState, useEffect } from "react"
import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
} from "@/components/ui/combobox"
import { InputGroupAddon } from "@/components/ui/input-group"
import { Container, SearchIcon } from "lucide-react"




interface Album {
    collectionId: number
    collectionName: string
    artistName: string
    trackCount: number
}

interface GuessInputProps {
    onSelect: (album: Album | null) => void
    disabled?: boolean
}


export default function GuessInput( { onSelect, disabled }: GuessInputProps ) {

    const [input, setInput] = useState("")
    const [options, setOptions] = useState<Album[]>([])
    const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null)

    const handleValueChange = (album: Album | null) => {
        setSelectedAlbum(album)
        onSelect(album)   // tell GameScreen
    }

    useEffect(() => {
        if (input.trim().length < 2) {
            setOptions([])
            return
        }
        

        const controller = new AbortController()

        const timeout = setTimeout(async () => {
            try {
                const params = new URLSearchParams({
                    term: input,
                    media: "music", 
                    entity: "album",
                    limit: "10",
                    explicit: "Yes",
                    attribute: "albumTerm",
                })  

                const response = await fetch(
                    `https://itunes.apple.com/search?${params}`,
                    { signal: controller.signal }
                )

                if (!response.ok) {
                    throw new Error("API request failed")
                }

                const data = await response.json()
                const albumsOnly = data.results.filter(
                    (album: Album) => album.trackCount >= 3
                )
                setOptions(albumsOnly)

            } catch (error) {
                if (!controller.signal.aborted) {
                    console.error("Search failed:", error)
                    setOptions([])
                }
            }
        }, 400)

        return () => {
            clearTimeout(timeout)
            controller.abort()
        }
    }, [input])

    return (
        <div className="max-w-sm relative z-10 ">
                <Combobox
                    items={options}
                    itemToStringValue={(album) => album.collectionName}
                    itemToStringLabel={(album) =>
                        `${album.collectionName} - ${album.artistName}`
                    }
                    value={selectedAlbum}
                    onValueChange={handleValueChange}
                    disabled={disabled}
                    inputValue={input}
                    onInputValueChange={setInput}
                    filter={null}
                >
                    <ComboboxInput placeholder="Search albums..." showClear>
                        <InputGroupAddon>
                            <SearchIcon />
                        </InputGroupAddon>
                    </ComboboxInput>

                    <ComboboxContent>
                        <ComboboxEmpty>No albums found.</ComboboxEmpty>

                        <ComboboxList>
                            {(album) => (
                                <ComboboxItem
                                    key={album.collectionId}
                                    value={album}
                                >
                                    {album.collectionName} - {album.artistName}
                                </ComboboxItem>
                            )}
                        </ComboboxList>
                    </ComboboxContent>
                </Combobox>
        </div>
    )
}