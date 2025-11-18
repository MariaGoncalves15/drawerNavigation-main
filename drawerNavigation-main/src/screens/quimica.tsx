import { StyleSheet, View, Text } from "react-native"

export function QuimicaPage() { 
    return(
        <View style={styles.container}>
            <View style={styles.component}>
                <Text style={styles.title}>Química: Prof. Alan Querido</Text>
                <Text style={styles.text}>
                    Na disciplina de Química, estamos aprendendo oxidação e redução de materiais.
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
