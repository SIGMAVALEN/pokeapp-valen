import { STAT_COLORS } from '../constants/colors';

/**
 * Determina el color del stat según su valor
 * @param {number} value - Valor del stat
 * @returns {string} Color en formato hex
 */
export const getStatColor = (value) => {
  if (value >= 100) return STAT_COLORS.HIGH;
  if (value >= 60) return STAT_COLORS.MEDIUM;
  return STAT_COLORS.LOW;
};

/**
 * Formatea la altura en metros
 * @param {number} height - Altura en decímetros
 * @returns {string} Altura formateada
 */
export const formatHeight = (height) => {
  return (height / 10).toFixed(1);
};

/**
 * Formatea el peso en kilogramos
 * @param {number} weight - Peso en hectogramos
 * @returns {string} Peso formateado
 */
export const formatWeight = (weight) => {
  return (weight / 10).toFixed(1);
};

/**
 * Formatea el ID del pokémon con ceros a la izquierda
 * @param {number} id - ID del pokémon
 * @returns {string} ID formateado
 */
export const formatPokemonId = (id) => {
  return String(id).padStart(3, '0');
};

/**
 * Normaliza el ancho del stat bar para el display
 * @param {number} baseValue - Valor base del stat
 * @returns {string} Porcentaje formateado
 */
export const calculateStatBarWidth = (baseValue) => {
  return `${Math.min((baseValue / 150) * 100, 100)}%`;
};
