import React, { useEffect, useState } from "react";
import { View, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Location from "expo-location";

export default function PosicaoGPSScreen() {
    const [endereco, setEndereco] = useState(null);
    const [errorMsg, setErrorMsg] = useState(null);

    useEffect(() => {
        async function getLocation() {
            try {
                const { status } =
                    await Location.requestForegroundPermissionsAsync();

                if (status !== "granted") {
                    setErrorMsg("Permissão de localização negada.");
                    return;
                }

                // Tenta pegar uma localização já conhecida
                let location =
                    await Location.getLastKnownPositionAsync({});

                // Se não existir, pega a localização atual
                if (!location) {
                    location =
                        await Location.getCurrentPositionAsync({});
                }

                const address =
                    await Location.reverseGeocodeAsync({
                        latitude: location.coords.latitude,
                        longitude: location.coords.longitude,
                    });

                if (address.length > 0) {
                    setEndereco(address[0]);
                } else {
                    setErrorMsg("Endereço não encontrado.");
                }

            } catch (error) {
                console.log(error);
                setErrorMsg("Não foi possível obter a localização.");
            }
        }

        getLocation();
    }, []);

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>

                <Text style={styles.titleScreen}>
                    Posição Atual
                </Text>

                {errorMsg ? (
                    <Text style={styles.error}>
                        {errorMsg}
                    </Text>
                ) : endereco ? (
                    <View style={styles.enderecoContainer}>

                        <Text style={styles.label}>Rua:</Text>
                        <Text style={styles.valor}>
                            {endereco.street || "Não informado"}
                        </Text>

                        <Text style={styles.label}>Número:</Text>
                        <Text style={styles.valor}>
                            {endereco.streetNumber || "Não informado"}
                        </Text>

                        <Text style={styles.label}>Bairro:</Text>
                        <Text style={styles.valor}>
                            {endereco.district || "Não informado"}
                        </Text>

                        <Text style={styles.label}>CEP:</Text>
                        <Text style={styles.valor}>
                            {endereco.postalCode || "Não informado"}
                        </Text>

                        <Text style={styles.label}>Cidade:</Text>
                        <Text style={styles.valor}>
                            {endereco.city || "Não informado"}
                        </Text>

                        <Text style={styles.label}>UF:</Text>
                        <Text style={styles.valor}>
                            {endereco.region || "Não informado"}
                        </Text>

                    </View>
                ) : (
                    <Text style={styles.carregando}>
                        Obtendo localização...
                    </Text>
                )}

            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#F6F7F8",
    },

    container: {
        flex: 1,
        backgroundColor: "#F6F6F6",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },

    titleScreen: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#1E293B",
        marginBottom: 25,
    },

    enderecoContainer: {
        width: "100%",
        backgroundColor: "#FFFFFF",
        padding: 20,
        borderRadius: 10,
        elevation: 3,
    },

    label: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#1E293B",
        marginTop: 10,
    },

    valor: {
        fontSize: 17,
        color: "#475569",
        marginBottom: 5,
    },

    carregando: {
        fontSize: 17,
        color: "#475569",
    },

    error: {
        fontSize: 16,
        color: "#B12727",
        textAlign: "center",
    },
});