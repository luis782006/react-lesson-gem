import { createContext, useState } from "react";

export const dataContext = createContext();

export function DataContextProvider({ children }) {
    const data = 58;

    return (
        <dataContext.Provider value={{ data }}>
            {children}
        </dataContext.Provider>
    );
}

