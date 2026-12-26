/*!
 * Dice Vault
 * 2026 https://github.com/brunocalado
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License version 3.
 */
export const MODULE_ID = "dice-vault";

// Dice So Nice saves this id in each player's dice settings, so an id never changes once released.
// Every set is listed in docs/dice-sets.md.
export const TECH_SET_ID = `${MODULE_ID}-tech`;

// Set id -> the name shown in the module setting and in the Dice So Nice preset list.
export const DICE_SETS = {
  [TECH_SET_ID]: "Tech",
};

export const DEFAULT_SET_SETTING = "defaultDiceSet";
export const NO_DEFAULT_SET = "none";

// Game system id -> what the default set setting starts as. In any other system it starts as None.
export const SYSTEM_DEFAULT_SETS = {
  sf2e: TECH_SET_ID,
};
