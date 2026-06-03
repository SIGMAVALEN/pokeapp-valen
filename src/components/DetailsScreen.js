import React, { memo, useMemo } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { detailsStyles } from '../constants/styles';
import { COLORS } from '../constants/colors';
import {
  getStatColor,
  formatHeight,
  formatWeight,
  formatPokemonId,
  calculateStatBarWidth,
} from '../utils/pokemonHelpers';

const InfoCard = memo(({ pokemon }) => {
  const info = useMemo(
    () => [
      { label: 'Altura', value: `${formatHeight(pokemon?.height)} m` },
      { label: 'Peso', value: `${formatWeight(pokemon?.weight)} kg` },
      { label: 'Exp. Base', value: pokemon?.base_experience || 'N/A' },
    ],
    [pokemon]
  );

  return (
    <View style={detailsStyles.card}>
      <Text style={detailsStyles.cardTitle}>Información</Text>
      <View style={detailsStyles.infoGrid}>
        {info.map((item) => (
          <View key={item.label} style={detailsStyles.infoItem}>
            <Text style={detailsStyles.infoLabel}>{item.label}</Text>
            <Text style={detailsStyles.infoValue}>{item.value}</Text>
          </View>
        ))}
      </View>
    </View>
  );
});

const StatsCard = memo(({ stats }) => (
  <View style={detailsStyles.card}>
    <Text style={detailsStyles.cardTitle}>Estadísticas</Text>
    <View style={detailsStyles.statsRow}>
      {stats?.map((stat) => {
        const color = getStatColor(stat.base_stat);
        return (
          <View key={stat.stat.name} style={detailsStyles.statItem}>
            <Text style={detailsStyles.statName}>{stat.stat.name}</Text>
            <View style={detailsStyles.statBarBg}>
              <View
                style={[
                  detailsStyles.statBarFill,
                  { backgroundColor: color, width: calculateStatBarWidth(stat.base_stat) },
                ]}
              />
            </View>
            <Text style={detailsStyles.statValue}>{stat.base_stat}</Text>
          </View>
        );
      })}
    </View>
  </View>
));

const AbilitiesCard = memo(({ abilities }) => (
  <View style={detailsStyles.card}>
    <Text style={detailsStyles.cardTitle}>Habilidades</Text>
    <View style={detailsStyles.abilitiesRow}>
      {abilities?.map((ability) => (
        <View key={ability.ability.name} style={detailsStyles.abilityBadge}>
          <Text style={detailsStyles.abilityText}>{ability.ability.name}</Text>
        </View>
      ))}
    </View>
  </View>
));

const DetailsScreen = memo(({ pokemon, loading }) => {
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={COLORS.PRIMARY} />
      </View>
    );
  }

  if (!pokemon) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ fontSize: 18, color: COLORS.MEDIUM_GRAY }}>
          No se seleccionó Pokémon
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={detailsStyles.screen}>
      {/* Header */}
      <View style={detailsStyles.header}>
        <View style={detailsStyles.headerContent}>
          <Text style={detailsStyles.pokemonId}>
            #{formatPokemonId(pokemon?.id)}
          </Text>
          <Image
            style={detailsStyles.sprite}
            source={{ uri: pokemon?.sprites?.front_default }}
          />
          <Text style={detailsStyles.pokemonName}>{pokemon?.name}</Text>
          <View style={detailsStyles.typesRow}>
            {pokemon?.types?.map((type) => (
              <View key={type.type.name} style={detailsStyles.typeBadge}>
                <Text style={detailsStyles.typeText}>{type.type.name}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Content */}
      <View style={detailsStyles.content}>
        <InfoCard pokemon={pokemon} />
        <StatsCard stats={pokemon?.stats} />
        <AbilitiesCard abilities={pokemon?.abilities} />
      </View>
    </ScrollView>
  );
});

export default DetailsScreen;
