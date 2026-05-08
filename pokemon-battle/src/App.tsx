import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import Home from "./screens/Home";
import Battle from "./screens/Battle";
import { ThemeProvider } from "./context/ThemeContext";

const Stack = createStackNavigator();

export default function App() {
    return (
        <ThemeProvider>
            <NavigationContainer>
                <Stack.Navigator>
                    <Stack.Screen name="Home" component={Home} />
                    <Stack.Screen name="Battle" component={Battle} />
                </Stack.Navigator>
            </NavigationContainer>
        </ThemeProvider>
    );
}