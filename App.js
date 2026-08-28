import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./src/screens/Home";
import PosicaoGPSScreen from "./src/screens/PosicaoGps";
import RedesWifiScreen from "./src/screens/RedesWifi";
import CameraScreen from "./src/screens/Camera";

const Stack = createNativeStackNavigator();

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator>

                <Stack.Screen
                    name="HomeScreen"
                    component={HomeScreen}
                    options={{ headerShown: false }}
                />

                <Stack.Screen
                    name="PosicaoGPSScreen"
                    component={PosicaoGPSScreen}
                    options={{ title: "Posição atual" }}
                />

                <Stack.Screen
                    name="RedesWifiScreen"
                    component={RedesWifiScreen}
                    options={{ title: "Redes Wifi" }}
                />

                <Stack.Screen
                    name="CameraScreen"
                    component={CameraScreen}
                    options={{ title: "Câmera" }}
                />

            </Stack.Navigator>
        </NavigationContainer>
    );
}