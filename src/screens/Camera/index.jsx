import React, { useRef, useState } from "react";
import { View, Text, Button, Image, StyleSheet } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as Location from "expo-location";

export default function CameraScreen() {
    const camera = useRef(null);
    const [permission, requestPermission] = useCameraPermissions();
    const [foto, setFoto] = useState(null);
    const [localizacao, setLocalizacao] = useState(null);

    async function tirarFoto() {
        try {
            const { status } =
                await Location.requestForegroundPermissionsAsync();

            if (status !== "granted") {
                return;
            }

            const location =
                await Location.getCurrentPositionAsync({});

            const photo =
                await camera.current.takePictureAsync();

            setLocalizacao(location.coords);
            setFoto(photo.uri);

        } catch (error) {
            console.log(error);
        }
    }

    if (!permission) {
        return <View />;
    }

    if (!permission.granted) {
        return (
            <View style={styles.container}>
                <Text>Precisamos da permissão da câmera.</Text>

                <Button
                    title="Permitir câmera"
                    onPress={requestPermission}
                />
            </View>
        );
    }

    if (foto) {
        return (
            <View style={styles.container}>

                <Image
                    source={{ uri: foto }}
                    style={styles.foto}
                />

                <View style={styles.coordenadas}>
                    <Text style={styles.texto}>
                        Latitude: {localizacao.latitude}
                    </Text>

                    <Text style={styles.texto}>
                        Longitude: {localizacao.longitude}
                    </Text>
                </View>

                <Button
                    title="Tirar outra foto"
                    onPress={() => setFoto(null)}
                />

            </View>
        );
    }

    return (
        <View style={styles.container}>

            <CameraView
                ref={camera}
                style={styles.camera}
                facing="back"
            />

            <Button
                title="Tirar foto"
                onPress={tirarFoto}
            />

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },

    camera: {
        flex: 1,
        width: "100%",
    },

    foto: {
        width: "100%",
        height: "80%",
        resizeMode: "contain",
    },

    coordenadas: {
        position: "absolute",
        bottom: 100,
        backgroundColor: "rgba(0,0,0,0.6)",
        padding: 10,
        borderRadius: 5,
    },

    texto: {
        color: "white",
        fontSize: 16,
    },
});