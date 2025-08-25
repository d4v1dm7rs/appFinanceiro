import {View, Text, StyleSheet, Image, TouchableOpacity, FlatList} from 'react-native';
import { createStaticNavigation, useNavigation } from '@react-navigation/native';
import {useState, useEffect} from 'react';
import Api from '../components/Api';
import Valores from '../components/Valores';

export default function Home() {

    const [dados, setDados] = useState<any[]>([]);

    async function buscaDados(){
        const response = await Api.get('finance?key=42a65a5e');
        console.log(response.data.results);
        const dados = response.data.results;
        setDados(currencies?.USD?.buy);
    }

    useEffect(
        ()=>{
            buscaDados()
        },[]
    )

    const navigation = useNavigation();

    return(
        <View style={styles.container}>

            <Text style={styles.texto}>APLICATIVO FINANCEIRO</Text>

            <TouchableOpacity
                onPress={() => navigation.navigate('Financiamento' as never)}
                style={styles.btn}
            >
                <Text style={styles.txtBtn}>FINANCIAMENTO</Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => navigation.navigate('Investimento' as never)}
                style={styles.btn}
            >
                <Text style={styles.txtBtn}>INVESTIMENTO</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create ({
    container:{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    texto: {
        fontSize: 30,
        margin: 20,
        color: '#2C3E50'
    },
    btn:{
        backgroundColor: '#28A745',
        padding: 15,
        margin: 5,
        borderRadius: 15,
        width: '55%'
    },
    txtBtn: {
        fontSize: 18,
        textAlign: 'center',
        color: '#2C3E50'
    }
});