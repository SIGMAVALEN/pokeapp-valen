import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View, Image, FlatList } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { NavigationContainer, useNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

export default function App() {
  const [pokemons, setPokemons] = useState([]);
  const [detailsPokemon, setDetailsPokemon] = useState(null);

  // Obtener lista de pokemons
  const getPokemons = async () => {
    console.log("Obteniendo pokemons...");
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=20"
      );

      const data = await response.json();

      setPokemons(data.results);
    } catch (error) {
      console.log("Error en getPokemons:", error);
    }
  };



  useEffect(() => {
    getPokemons();
  }, []);

  // Obtener pokemon individual
  const getPokemon = async (name) => {
    try {
      const response = await fetch(
  `https://pokeapi.co/api/v2/pokemon/${name}`
);
      const data = await response.json();

      setDetailsPokemon(data);

      console.log("pokemon elegido", data);
    } catch (error) {
      console.log("Error en getPokemon:", error);
    }
  };

  const Home = () => {
    const navigation = useNavigation();

    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.lista}>
          <Text style={styles.title}>PokeAPP</Text>
          <Text>Lista de pokemons</Text>

          <FlatList
            data={pokemons}
            keyExtractor={(item) => item.name}
            renderItem={({ item }) => (
              <View style={styles.pokemonCard}>
                <Pressable onPress={() => getPokemon(item.name)}>
                  <Text style={{ color: "black" }}>{item.name}</Text>
                </Pressable>
              </View>
            )}
          />
        </View>

        <View style={styles.detalles}>
          {detailsPokemon ? (
            <View style={{ alignItems: "center" }}>
              <Image
                style={{ width: 150, height: 150 }}
                source={{
                  uri: detailsPokemon?.sprites?.front_default,
                }}
              />

              <Text style={{ fontSize: 40 }}>
                {detailsPokemon?.name}
              </Text>

              <Pressable
                onPress={() => navigation.navigate("Detalles")}
              >
                <Text>Ver detalles</Text>
              </Pressable>
            </View>
          ) : (
            <Text style={{ fontSize: 30 }}>
              No se seleccionó pokemon
            </Text>
          )}
        </View>

        <StatusBar style="auto" />
      </SafeAreaView>
    );
  };

  const DetailsScreen = () => {
      const styles = StyleSheet.create({
    desc: {
      
      margin: 10,
  padding: 10,
  borderWidth: 2,
  borderColor: "black" ,
  borderRadius: 15,
  backgroundColor: "#f5f5f5",
    },
  });
  const styleText = () => {
    return {
      fontSize: 18,
      color: "black",
      
    };
  }
    return (
      <View style={styles.detailsScreen}>
        <View style={styles.desc}>
          <Text>Descripcion</Text>
           </View>


      </View>
    );
  };

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="Detalles" component={DetailsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 10,
  },

  lista: {
    flex: 0.5,
    padding: 10,
  },

  detalles: {
    flex: 0.5,
    backgroundColor: "green",
    justifyContent: "center",
    alignItems: "center",
  },

  pokemonCard: {
    backgroundColor: "yellow",
    margin: 3,
    padding: 5,
    alignItems: "center",
    borderColor: "black",
    borderWidth: 1,
    borderRadius: 8,
  },

  detailsScreen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});