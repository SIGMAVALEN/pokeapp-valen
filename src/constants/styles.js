import { StyleSheet } from 'react-native';
import { COLORS } from './colors';

const SHADOW = {
  elevation: 2,
  shadowColor: COLORS.BLACK,
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.1,
  shadowRadius: 3,
};

const SHADOW_LARGE = {
  elevation: 4,
  shadowColor: COLORS.BLACK,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.2,
  shadowRadius: 4,
};

export const homeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 10,
    color: COLORS.BLACK,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.MEDIUM_GRAY,
    marginBottom: 8,
  },
  listContainer: {
    flex: 0.5,
    padding: 10,
  },
  previewContainer: {
    flex: 0.5,
    backgroundColor: COLORS.GREEN,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pokemonCard: {
    backgroundColor: COLORS.YELLOW,
    margin: 3,
    padding: 5,
    alignItems: 'center',
    borderColor: COLORS.BORDER_BLACK,
    borderWidth: 1,
    borderRadius: 8,
  },
  pokemonCardText: {
    color: COLORS.BLACK,
    fontWeight: '500',
  },
  previewContent: {
    alignItems: 'center',
    gap: 12,
  },
  previewImage: {
    width: 150,
    height: 150,
  },
  previewName: {
    fontSize: 40,
    fontWeight: 'bold',
    color: COLORS.WHITE,
    textTransform: 'capitalize',
  },
  previewButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: COLORS.WHITE,
    borderRadius: 8,
  },
  previewButtonText: {
    color: COLORS.PRIMARY,
    fontWeight: '600',
    fontSize: 14,
  },
  emptyMessage: {
    fontSize: 30,
    color: COLORS.MEDIUM_GRAY,
    textAlign: 'center',
  },
});

export const detailsStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.LIGHT_GRAY,
  },
  header: {
    backgroundColor: COLORS.PRIMARY,
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    ...SHADOW_LARGE,
  },
  headerContent: {
    alignItems: 'center',
    gap: 8,
  },
  pokemonId: {
    fontSize: 16,
    color: COLORS.SEMI_TRANSPARENT_WHITE_7,
  },
  sprite: {
    width: 160,
    height: 160,
  },
  pokemonName: {
    fontSize: 36,
    fontWeight: 'bold',
    color: COLORS.WHITE,
    textTransform: 'capitalize',
  },
  typesRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  typeBadge: {
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 20,
    backgroundColor: COLORS.SEMI_TRANSPARENT_WHITE,
  },
  typeText: {
    color: COLORS.WHITE,
    fontWeight: '600',
    textTransform: 'capitalize',
    fontSize: 14,
  },
  content: {
    padding: 16,
    gap: 16,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: COLORS.WHITE,
    borderRadius: 16,
    padding: 16,
    ...SHADOW,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.DARK_GRAY,
    marginBottom: 12,
  },
  // Info Section
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  infoItem: {
    flex: 1,
    minWidth: '40%',
    backgroundColor: COLORS.LIGHTER_GRAY,
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 12,
    color: COLORS.LIGHT_TEXT_GRAY,
    textTransform: 'uppercase',
    marginBottom: 4,
    fontWeight: '600',
  },
  infoValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.DARK_GRAY,
  },
  // Stats Section
  statsRow: {
    gap: 8,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  statName: {
    fontSize: 13,
    color: COLORS.MEDIUM_GRAY,
    textTransform: 'uppercase',
    width: 90,
    fontWeight: '600',
  },
  statBarBg: {
    flex: 1,
    height: 8,
    backgroundColor: COLORS.LIGHT_GRAY,
    borderRadius: 4,
    overflow: 'hidden',
  },
  statBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  statValue: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.DARK_GRAY,
    width: 30,
    textAlign: 'right',
  },
  // Abilities Section
  abilitiesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  abilityBadge: {
    backgroundColor: COLORS.LIGHT_GRAY,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  abilityText: {
    textTransform: 'capitalize',
    color: COLORS.MEDIUM_GRAY,
    fontSize: 14,
    fontWeight: '500',
  },
});
