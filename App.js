import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View, Image, FlatList, ScrollView } from "react-native";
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
    const detailStyles = StyleSheet.create({
      screen: {
        flex: 1,
        backgroundColor: "#f0f0f0",
      },
      header: {
        backgroundColor: "#CC0000",
        alignItems: "center",
        paddingVertical: 20,
        paddingHorizontal: 16,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        elevation: 4,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
      },
      pokemonName: {
        fontSize: 36,
        fontWeight: "bold",
        color: "white",
        textTransform: "capitalize",
        marginBottom: 4,
      },
      pokemonId: {
        fontSize: 16,
        color: "rgba(255,255,255,0.7)",
        marginBottom: 8,
      },
      sprite: {
        width: 160,
        height: 160,
      },
      typesRow: {
        flexDirection: "row",
        gap: 8,
        marginTop: 8,
      },
      typeBadge: {
        paddingHorizontal: 14,
        paddingVertical: 4,
        borderRadius: 20,
        backgroundColor: "rgba(255,255,255,0.25)",
      },
      typeText: {
        color: "white",
        fontWeight: "600",
        textTransform: "capitalize",
        fontSize: 14,
      },
      content: {
        padding: 16,
        gap: 16,
      },
      card: {
        backgroundColor: "white",
        borderRadius: 16,
        padding: 16,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
      },
      cardTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#333",
        marginBottom: 12,
      },
      statsRow: {
        gap: 8,
      },
      statItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        marginBottom: 6,
      },
      statName: {
        fontSize: 13,
        color: "#666",
        textTransform: "uppercase",
        width: 90,
      },
      statBarBg: {
        flex: 1,
        height: 8,
        backgroundColor: "#eee",
        borderRadius: 4,
        overflow: "hidden",
      },
      statBarFill: {
        height: "100%",
        borderRadius: 4,
        backgroundColor: "#CC0000",
      },
      statValue: {
        fontSize: 13,
        fontWeight: "bold",
        color: "#333",
        width: 30,
        textAlign: "right",
      },
      infoGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 12,
      },
      infoItem: {
        flex: 1,
        minWidth: "40%",
        backgroundColor: "#f9f9f9",
        borderRadius: 10,
        padding: 12,
        alignItems: "center",
      },
      infoLabel: {
        fontSize: 12,
        color: "#999",
        textTransform: "uppercase",
        marginBottom: 4,
      },
      infoValue: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#333",
      },
      abilitiesRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
      },
      abilityBadge: {
        backgroundColor: "#f0f0f0",
        borderRadius: 20,
        paddingHorizontal: 12,
        paddingVertical: 6,
      },
      abilityText: {
        textTransform: "capitalize",
        color: "#444",
        fontSize: 14,
      },
    });

    const getStatColor = (value) => {
      if (value >= 100) return "#4CAF50";
      if (value >= 60) return "#FF9800";
      return "#CC0000";
    };

    return (
      <ScrollView style={detailStyles.screen}>
        {/* Encabezado */}
        <View style={detailStyles.header}>
          <Text style={detailStyles.pokemonId}>
            #{String(detailsPokemon?.id).padStart(3, "0")}
          </Text>
          <Image
            style={detailStyles.sprite}
            source={{ uri: detailsPokemon?.sprites?.front_default }}
          />
          <Text style={detailStyles.pokemonName}>{detailsPokemon?.name}</Text>
          <View style={detailStyles.typesRow}>
            {detailsPokemon?.types?.map((t) => (
              <View key={t.type.name} style={detailStyles.typeBadge}>
                <Text style={detailStyles.typeText}>{t.type.name}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={detailStyles.content}>
          {/* Info básica */}
          <View style={detailStyles.card}>
            <Text style={detailStyles.cardTitle}>Info</Text>
            <View style={detailStyles.infoGrid}>
              <View style={detailStyles.infoItem}>
                <Text style={detailStyles.infoLabel}>Altura</Text>
                <Text style={detailStyles.infoValue}>
                  {(detailsPokemon?.height / 10).toFixed(1)} m
                </Text>
              </View>
              <View style={detailStyles.infoItem}>
                <Text style={detailStyles.infoLabel}>Peso</Text>
                <Text style={detailStyles.infoValue}>
                  {(detailsPokemon?.weight / 10).toFixed(1)} kg
                </Text>
              </View>
              <View style={detailStyles.infoItem}>
                <Text style={detailStyles.infoLabel}>Exp. base</Text>
                <Text style={detailStyles.infoValue}>
                  {detailsPokemon?.base_experience}
                </Text>
              </View>
            </View>
          </View>

          {/* Estadísticas */}
          <View style={detailStyles.card}>
            <Text style={detailStyles.cardTitle}>Estadísticas</Text>
            <View style={detailStyles.statsRow}>
              {detailsPokemon?.stats?.map((s) => (
                <View key={s.stat.name} style={detailStyles.statItem}>
                  <Text style={detailStyles.statName}>{s.stat.name}</Text>
                  <View style={detailStyles.statBarBg}>
                    <View
                      style={[
                        detailStyles.statBarFill,
                        {
                          width: `${Math.min((s.base_stat / 150) * 100, 100)}%`,
                          backgroundColor: getStatColor(s.base_stat),
                        },
                      ]}
                    />
                  </View>
                  <Text style={detailStyles.statValue}>{s.base_stat}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Habilidades */}
          <View style={detailStyles.card}>
            <Text style={detailStyles.cardTitle}>Habilidades</Text>
            <View style={detailStyles.abilitiesRow}>
              {detailsPokemon?.abilities?.map((a) => (
                <View key={a.ability.name} style={detailStyles.abilityBadge}>
                  <Text style={detailStyles.abilityText}>{a.ability.name}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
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