/*!
 * Dice Vault
 * 2026 https://github.com/brunocalado
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License version 3.
 */
import { DiceSystem } from "../../dice-so-nice/api.js";
import {
  DEFAULT_SET_SETTING,
  DICE_SETS,
  MODULE_ID,
  NO_DEFAULT_SET,
  SYSTEM_DEFAULT_SETS,
  TECH_SET_ID,
} from "./constants.js";
import { registerTechDice } from "./pulse.js";

Hooks.once("init", () => {
  game.settings.register(MODULE_ID, DEFAULT_SET_SETTING, {
    name: "Default dice set",
    hint: "The dice every player starts with, including players you create later. Players who already saved their own dice in Dice So Nice keep them, and anyone can still pick other dice.",
    scope: "world",
    config: true,
    type: String,
    choices: { [NO_DEFAULT_SET]: "None", ...DICE_SETS },
    default: SYSTEM_DEFAULT_SETS[game.system.id] ?? NO_DEFAULT_SET,
    requiresReload: true, // Dice So Nice reads the default only while it starts
  });
});

Hooks.once("diceSoNiceReady", (dice3d) => {
  const tech = new DiceSystem(TECH_SET_ID, DICE_SETS[TECH_SET_ID], "default", "Dice Vault");
  registerTechDice(tech);

  // Package defaults only reach players who never saved their own dice look, so this set is
  // what everyone starts with and any choice made in the Dice So Nice settings replaces it.
  // The whole set is the default, not only the dice below: Dice So Nice draws the standard model
  // for every die type a set does not have.
  if (game.settings.get(MODULE_ID, DEFAULT_SET_SETTING) === TECH_SET_ID) {
    tech.setRoleDefaults("basic");
  }

  dice3d.addSystem(tech);
  // "dc" is the coin
  for (const type of ["dc", "d2", "d4", "d6", "d8", "d10", "d12", "d20", "d100"]) {
    dice3d.addDicePreset({
      type,
      labels: [],
      modelFile: `modules/${MODULE_ID}/models/tech-${type}.glb`,
      system: TECH_SET_ID,
    });
  }
});
