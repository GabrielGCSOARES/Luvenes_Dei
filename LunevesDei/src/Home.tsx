import React from 'react';
import { View, Text, Image, Pressable, } from 'react-native';
import { useState } from 'react';
import { styles } from './styles';
import santos from '../src/data/santos.json'

type Santo = typeof santos[0];

export function Home() {
  const [santo, setSanto] = useState<Santo | null>(null);
  const [fraseEscolhida, setFraseEscolhida] = useState("");

  const gerarSanto = () => {
   if (!Array.isArray(santos) || santos.length === 0){
     setSanto(null);
     setFraseEscolhida("Nenhum santo cadastrado")
     return;
    }
    const index = Math.floor(Math.random() * santos.length);
    const santoSelecionado = santos[index];

    
    const frases = santoSelecionado.frases;
    let frase = "";
   
    if (frases && frases.length > 0) {
      const i = Math.floor(Math.random() * frases.length);
      frase = frases[i];
    }

   

    setSanto(santoSelecionado);
    setFraseEscolhida(frase);
  };
  return (

    <View style={styles.container}>
     
      
      {santo ? (
        <View style={styles.card}>
           <Text style={styles.title}>Catálogo dos jovens santos</Text>
          <Image source={{ uri: santo.imagens[0] }} style={styles.image}/>
          <Text style = {styles.santoNome}>{santo.nome}</Text>
          <Text style = {styles.santoFrase}>{fraseEscolhida}</Text>
          
          <Pressable style={styles.button} onPress={gerarSanto}>
            <Text style={styles.buttonText}>Gerar Novo Santo</Text>
          </Pressable>
        </View>
      ) : (
        <Pressable style={styles.button} onPress={gerarSanto}>
          <Text style={styles.buttonText}>Gerar Santo</Text>
        </Pressable>
     
      )}
    </View>

  );
}