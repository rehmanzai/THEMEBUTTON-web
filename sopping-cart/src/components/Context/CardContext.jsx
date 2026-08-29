import { createContext, useState } from "react";

// 1. Pehle context create aur export karein
export const CardContext = createContext();

// 2. Phir Provider component banayein
export function CardProvider({ children }) {
    const [title, setTitle] = useState("React JS");

    return (
        <CardContext.Provider value={{ title, setTitle }}>
            {children}
        </CardContext.Provider>
    );
}