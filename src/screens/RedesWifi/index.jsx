import React, { useEffect, useState } from "react"
import { View, StyleSheet, TouchableOpacity, Text } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"


export default function RedesWifiScreen(){
    const [info, setInfo] = useState(null);
    const [loading, setLoading] = useState(true);

    return(
    <SafeAreaView>
        <View>
            <Text style={styles.header}>Tela carregando...</Text>
        </View>
    </SafeAreaView>
    )
}

const styles = StyleSheet.create({

    // Ocupa toda a tela disponível e define cor de fundo cinza-claro padrão do app
    safeArea: {
        flex: 1,               
        backgroundColor: "#F6F7F8", 
    },

    // Container principal que centraliza todo o conteúdo na tela
    container: {
        flex: 1,                 
        backgroundColor: "#f6f6f6", 
        justifyContent: "center", 
        alignItems: "center",   
    },

    // Exibe o texto do GPS ou mensagem de status
    paragraph: {
        fontSize: 18,            
        textAlign: "center",     
        color: "#b12727",        
    },

    // Espaçamento superior (reservado para um possível cabeçalho futuro)
    header: {
        paddingHorizontal: 16, 
        paddingTop: 20,        
    },

    // Título exibido acima dos dados de localização
    titleScreen: {
        fontSize: 18,        // Mesmo tamanho dos dados — ambos no centro da tela
        fontWeight: "bold",  // Negrito para diferenciar do parágrafo de dados
        color: "#1E293B",    // Azul-escuro quase preto — cor de texto primária
    },
});
