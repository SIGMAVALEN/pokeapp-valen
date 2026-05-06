import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import{SafeAreaProvider, SafeAreaView}from "react-native-safe-area-context";



export default function App() {

  //funcion para llamar una api
  //fetch
  //async await

const getPokemons = async () => {
  try{
    const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20',);
    const data= await response.json();
    console.log("pokemons",data);
    
  }
  catch(error){
    console.log("Error en getPokemon",error);
  }
 
  
};

useEffect(()=>{
  getPokemons()
},[]);
const [pokemon,setPokemon]=useState ([]);






  return (
    <SafeAreaProvider>

      <SafeAreaView style={styles.container}>

        <view style={styles.lista}>

          <Text>PokeSigma67</Text>
          <text>Listado de pokemones</text>
          <FlatList
          data={pokemon}
          renderItem={({item}) => <View>
            <text> {item.name} </text> 
          </View> }
            
          keyExtractor={(item)=> item.id}
          />
        </view>
        <View style={styles.detalles}></View>

        <view>
          <Text>Cantidad de pokemones atrapados: {pokemon.length}</Text>
      
w           <StatusBar style="auto" />
        </view>
      
    </SafeAreaView>
    </SafeAreaProvider>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor : "white"
    
  },

  lista : {
    flex: 0.5 ,
    backgroundColor: "red"
  },
  detalles : {
    flex: 0.5 ,
    backgroundColor: "green"
  },
});


