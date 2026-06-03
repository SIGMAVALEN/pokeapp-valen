import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function DetailsScreen({ route }) {
  const { pokemon } = route.params;

  const getStatColor = (value) => {
    if (value >= 100) return "#4CAF50";
    if (value >= 60) return "#FF9800";
    return "#CC0000";
  };

  return (
    <ScrollView style={styles.screen}>
      {/* Encabezado */}
      <View style={styles.header}>
        <Text style={styles.pokemonId}>
          #{String(pokemon?.id).padStart(3, "0")}
        </Text>
        <Image
          style={styles.sprite}
          source={{ uri: pokemon?.sprites?.front_default }}
        />
        <Text style={styles.pokemonName}>{pokemon?.name}</Text>
        <View style={styles.typesRow}>
          {pokemon?.types?.map((t) => (
            <View key={t.type.name} style={styles.typeBadge}>
              <Text style={styles.typeText}>{t.type.name}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.content}>
        {/* Info básica */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Info</Text>
          <View style={styles.infoGrid}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Altura</Text>
              <Text style={styles.infoValue}>
                {(pokemon?.height / 10).toFixed(1)} m
              </Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Peso</Text>
              <Text style={styles.infoValue}>
                {(pokemon?.weight / 10).toFixed(1)} kg
              </Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Exp. base</Text>
              <Text style={styles.infoValue}>{pokemon?.base_experience}</Text>
            </View>
          </View>
        </View>

        {/* Estadísticas */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Estadísticas</Text>
          <View style={styles.statsRow}>
            {pokemon?.stats?.map((s) => (
              <View key={s.stat.name} style={styles.statItem}>
                <Text style={styles.statName}>{s.stat.name}</Text>
                <View style={styles.statBarBg}>
                  <View
                    style={[
                      styles.statBarFill,
                      {
                        width: `${Math.min((s.base_stat / 150) * 100, 100)}%`,
                        backgroundColor: getStatColor(s.base_stat),
                      },
                    ]}
                  />
                </View>
                <Text style={styles.statValue}>{s.base_stat}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Habilidades */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Habilidades</Text>
          <View style={styles.abilitiesRow}>
            {pokemon?.abilities?.map((a) => (
              <View key={a.ability.name} style={styles.abilityBadge}>
                <Text style={styles.abilityText}>{a.ability.name}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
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
