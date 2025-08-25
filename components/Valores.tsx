import {Text, View, StyleSheet} from 'react-native';

interface propsValores {
    dolar: number,
    euro: number,
    bitcoin: number,
    cdi: string,
    selic: string
}

export default function Valores ({dolar, euro, bitcoin, cdi, selic} : propsValores) {
    return(
        <View>
            <Text>Dólar: {dolar}</Text>
            <Text>Euro: {euro}</Text>
            <Text>BitCoin: {bitcoin}</Text>
            <Text>CDI: {cdi}</Text>
            <Text>Selic: {selic}</Text>
        </View>
    );
}