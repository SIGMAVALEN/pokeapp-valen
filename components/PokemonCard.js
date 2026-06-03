import { Pressable, StyleSheet, Text, View } from "react-native";

export default function PokemonCard({ name, onPress }) {
  return (
    <View style={styles.pokemonCard}>
      <Pressable onPress={onPress}>
        <Text style={{ color: "black" }}>{name}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  pokemonCard: {
    backgroundColor: "yellow",
    margin: 3,
    padding: 5,
    alignItems: "center",
    borderColor: "black",
    borderWidth: 1,
    borderRadius: 8,
  },
});
