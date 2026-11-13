import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
} from "@/components/ui/combobox"
import { InputGroupAddon } from "@/components/ui/input-group"
import { SearchIcon } from "lucide-react"


export default function GuessInput () {
    const [options, setOptions] = useState<string[]>([])
    const getDataFromAPI = () => {
        fetch("https://api.spotify.com/v1/albums/{name}").then((response) => { //input api for albums
            return response.json()
        }).then((res) => {
            for (var i = 0; i < 10; i++){ //amount of options returned at a time
                options.push(res.data[i].album_name)//album object name
            }
            setOptions(options)
        })
    }
    return (
        <div className="max-w-sm">
            <Combobox items={options}>
                <ComboboxInput placeholder="Search..." showClear>
                    <InputGroupAddon>
                        <SearchIcon />
                    </InputGroupAddon>
                </ComboboxInput>
                <ComboboxContent>
                    <ComboboxEmpty>No items found.</ComboboxEmpty>
                    <ComboboxList>
                        {(item) => (
                            <ComboboxItem key={item} value ={item}>
                                {item} onChange={getDataFromAPI}
                            </ComboboxItem>
                        )}
                    </ComboboxList>
                </ComboboxContent>
            </Combobox>
        </div>
    )

}