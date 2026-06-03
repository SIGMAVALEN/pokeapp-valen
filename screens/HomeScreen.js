import { useEffect, useState } from "react";
import { FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { getPokemons, getPokemon } from "../services/api";
import PokemonCard from "../components/PokemonCard";

export default function HomeScreen() {
  const [pokemons, setPokemons] = useState([]);
  const [detailsPokemon, setDetailsPokemon] = useState(null);
  const navigation = useNavigation();

  useEffect(() => {
    fetchPokemons();
  }, []);

  const fetchPokemons = async () => {
    try {
      const results = await getPokemons();
      setPokemons(results);
    } catch (error) {
      console.log("Error en getPokemons:", error);
    }
  };

  const fetchPokemon = async (name) => {
    try {
      const data = await getPokemon(name);
      setDetailsPokemon(data);
    } catch (error) {
      console.log("Error en getPokemon:", error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.lista}>
        <Text style={styles.title}>PokeAPP</Text>
        <Text>Lista de pokemons</Text>

        <FlatList
          data={pokemons}
          keyExtractor={(item) => item.name}
          renderItem={({ item }) => (
            <PokemonCard
              name={item.name}
              onPress={() => fetchPokemon(item.name)}
            />
          )}
        />
      </View>

      <View style={styles.detalles}>
        {detailsPokemon ? (
          <View style={{ alignItems: "center" }}>
            <Image
              style={{ width: 150, height: 150 }}
              source={{ uri: detailsPokemon?.sprites?.front_default }}
            />
            <Text style={{ fontSize: 40 }}>{detailsPokemon?.name}</Text>
            <Pressable
              onPress={() =>
                navigation.navigate("Detalles", { pokemon: detailsPokemon })
              }
            >
              <Text>Ver detalles</Text>
            </Pressable>
          </View>
        ) : (
          <Text style={{ fontSize: 30 }}>No se seleccionó pokemon</Text>
        )}
      </View>

      <StatusBar style="auto" />
    </SafeAreaView>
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
});
