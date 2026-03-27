import React, { JSX, useState } from "react";

export type ThemeSate = {
    mode: string;
    changeTheme : (mode: string) => void
}

const initialState: ThemeSate = {
    mode: "light",
    changeTheme : (mode) => {
    }
}

export const AppThemeContext = React.createContext(initialState)

export function AppThemeContextProvider({children} : {children: JSX.Element}){

    const [mode, setMode] = useState(initialState.mode);

    return (
        <AppThemeContext.Provider value={{mode,changeTheme: setMode}} >
            {children}
        </AppThemeContext.Provider>
    )
}