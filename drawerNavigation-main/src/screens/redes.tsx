import { StyleSheet, View, Text } from "react-native"

export function RedesPage() { 
    return(
        <View style={styles.container}>
            <View style={styles.component}>
                <Text style={styles.title}>Redes: Prof. Lucas</Text>
                <Text style={styles.text}>
                    Na disciplina de Redes, Estamos aprendendo sobre Mikrotik e conexões.
                </Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: { 
        flex: 1,
        backgroundColor: '#E6F3E6', // fundo da página inteira
        justifyContent: 'center',
        alignItems: 'center'
    },

    component: { 
        padding: 20,
        width: '90%',
        borderRadius: 12,
    },

    title: { 
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#1B5E20', // verde escuro
        marginBottom: 10
    },

    text: { 
        fontSize: 14,
        textAlign: 'center',
        color: '#336b33',
        fontWeight: '600',
    }
})
