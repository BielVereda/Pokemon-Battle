import React, { createContext, useContext, useState } from "react";

const ThemeContext = createContext<any>(null);

export function ThemeProvider({ children }: any) {
    const [isDark, setIsDark] = useState(false);

    const toggleTheme = () => setIsDark(!isDark);

    const theme = {
        card: isDark ? "#1f2937" : "#fff",
        text: isDark ? "#fff" : "#000",
        subText: isDark ? "#ddd" : "#333",
        primary: isDark ? "#60a5fa" : "#2563eb",
    };

    return (
        <ThemeContext.Provider value={{ theme, isDark, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useThemeContext() {
    return useContext(ThemeContext);
}
