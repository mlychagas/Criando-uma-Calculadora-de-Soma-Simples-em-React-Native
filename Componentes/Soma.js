import React, {useState} from "react";
import { View, Text, Button, TextInput } from "react-native";

export default function Soma(){
    const [numero1, setNumero1] = useState("");
    const [numero2, setNumero2] = useState("");
    const [resultado, setResultado] = useState("");

    function somar(){
        const n1 = parseFloat(numero1);
        const n2 = parseFloat(numero2);

        if (isNaN(n1) || isNaN(n2)){
            alert("Números invalidos");
            return;
        }
        setResultado(n1 + n2);
    }

    return(
    <View>
        <Text>Minha Calculadora:</Text>
        <TextInput
        placeholder="0"
        value={numero1}
        onChangeText={setNumero1}
        />
        <TextInput
        placeholder="0"
        value={numero2}
        onChangeText={setNumero2}
        />
        <Button title="Somar" onPress={somar} />
        <Text>Resultado: {resultado}</Text>
    </View>
);

}

