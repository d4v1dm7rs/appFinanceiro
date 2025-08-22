import {View, Text, StyleSheet, Image, TouchableOpacity} from 'react-native';
import { createStaticNavigation, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

export default function Home() {

    const navigation = useNavigation();

    return(
        <View>
            <TouchableOpacity
                onPress={() => navigation.navigate('Financiamento' as never)}
            >
                <Text>Financiamento</Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={'Investimento' as never}
            >
                <Text>Investimento</Text>
            </TouchableOpacity>
        </View>
    );
}