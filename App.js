import { useEffect, useState, useCallback } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/components/HomeScreen';
import DetailsScreen from './src/components/DetailsScreen';
import { API_ENDPOINTS } from './src/constants/api';
import { COLORS } from './src/constants/colors';

const Stack = createNativeStackNavigator();

export default function App() {
  const [pokemons, setPokemons] = useState([]);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [pokemonDetails, setPokemonDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [detailsLoading, setDetailsLoading] = useState(false);

  // Fetch lista de Pokémon
  const fetchPokemons = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(API_ENDPOINTS.POKEMON_LIST);
      const data = await response.json();
      setPokemons(data.results || []);
    } catch (error) {
      console.error('Error al cargar Pokémon:', error);
      setPokemons([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch detalles de Pokémon
  const fetchPokemonDetails = useCallback(async (name) => {
    setDetailsLoading(true);
    try {
      const response = await fetch(API_ENDPOINTS.POKEMON_DETAIL(name));
      const data = await response.json();
      setPokemonDetails(data);
      setSelectedPokemon(data);
    } catch (error) {
      console.error('Error al cargar detalles del Pokémon:', error);
    } finally {
      setDetailsLoading(false);
    }
  }, []);

  // Cargar Pokémon al iniciar
  useEffect(() => {
    fetchPokemons();
  }, [fetchPokemons]);

  // Componente Home adaptado
  const HomeScreenWrapper = useCallback(
    ({ navigation }) => (
      <HomeScreen
        pokemons={pokemons}
        loading={loading}
        selectedPokemon={selectedPokemon}
        onSelectPokemon={(name) => {
          fetchPokemonDetails(name);
        }}
        onNavigateDetails={() => {
          navigation.navigate('Detalles');
        }}
      />
    ),
    [pokemons, loading, selectedPokemon, fetchPokemonDetails]
  );

  // Componente Details adaptado
  const DetailsScreenWrapper = useCallback(() => (
    <DetailsScreen pokemon={pokemonDetails} loading={detailsLoading} />
  ), [pokemonDetails, detailsLoading]);

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            cardStyle: { backgroundColor: COLORS.WHITE },
          }}
        >
          <Stack.Screen
            name="Home"
            component={HomeScreenWrapper}
          />
          <Stack.Screen
            name="Detalles"
            component={DetailsScreenWrapper}
            options={{
              animationEnabled: true,
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}