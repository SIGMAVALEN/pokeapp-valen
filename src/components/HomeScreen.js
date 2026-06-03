import React, { useCallback, memo } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { homeStyles } from '../constants/styles';
import { COLORS } from '../constants/colors';

const PokemonListItem = memo(({ item, onPress }) => (
  <Pressable
    onPress={() => onPress(item.name)}
    style={({ pressed }) => [
      homeStyles.pokemonCard,
      pressed && { opacity: 0.7 },
    ]}
  >
    <Text style={homeStyles.pokemonCardText}>{item.name}</Text>
  </Pressable>
));

const PokemonPreview = memo(({ pokemon, onNavigate }) => {
  if (!pokemon) {
    return (
      <Text style={homeStyles.emptyMessage}>
        Selecciona un Pokémon
      </Text>
    );
  }

  return (
    <View style={homeStyles.previewContent}>
      <Image
        style={homeStyles.previewImage}
        source={{
          uri: pokemon?.sprites?.front_default,
        }}
      />
      <Text style={homeStyles.previewName}>{pokemon?.name}</Text>
      <Pressable
        onPress={onNavigate}
        style={homeStyles.previewButton}
      >
        <Text style={homeStyles.previewButtonText}>Ver detalles</Text>
      </Pressable>
    </View>
  );
});

const HomeScreen = memo(({
  pokemons,
  loading,
  selectedPokemon,
  onSelectPokemon,
  onNavigateDetails,
}) => (
  <SafeAreaView style={homeStyles.container}>
    <View style={homeStyles.listContainer}>
      <Text style={homeStyles.title}>PokeAPP</Text>
      <Text style={homeStyles.subtitle}>Lista de Pokémon</Text>

      {loading ? (
        <ActivityIndicator
          size="large"
          color={COLORS.PRIMARY}
          style={{ marginTop: 20 }}
        />
      ) : (
        <FlatList
          data={pokemons}
          keyExtractor={(item) => item.name}
          renderItem={({ item }) => (
            <PokemonListItem
              item={item}
              onPress={onSelectPokemon}
            />
          )}
          scrollEnabled
        />
      )}
    </View>

    <View style={homeStyles.previewContainer}>
      <PokemonPreview
        pokemon={selectedPokemon}
        onNavigate={onNavigateDetails}
      />
    </View>

    <StatusBar style="auto" />
  </SafeAreaView>
));

export default HomeScreen;
