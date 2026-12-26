/*!
 * Dice Vault
 * 2026 https://github.com/brunocalado
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License version 3.
 */
/**
 * Energy pulse for the Tech d20. Dice So Nice calls `material.mixer.update(delta)` on every
 * frame of an animated die, so a plain object with that method can drive the material
 * without a custom shader. Time comes from the clock, not from `delta`: DsN keeps one clone
 * of the material per view (board, showcase) and all clones share the same texture.
 */
const clock = () => performance.now() / 1000;

const PULSE = (2 * Math.PI) / 3; // one breath every 3 s

const EFFECTS = {
  // the colour gradient flows through the digits while they breathe
  TechNumerals: (material, base, t) => {
    material.emissiveIntensity = base * (1 + 0.12 * Math.sin(t * PULSE));
    if (material.emissiveMap) material.emissiveMap.offset.y = (t / 6) % 1;
  },
  TechHalo: (material, base, t) => {
    material.emissiveIntensity = base * (1 + 0.25 * Math.sin(t * PULSE));
  },
  // slower and out of step, so the core seems to feed the numbers
  TechCore: (material, base, t) => {
    material.emissiveIntensity = base * (1 + 0.3 * Math.sin(t * PULSE - 1.2));
  },
};

export function registerTechDice(system) {
  system.registerProcessMaterialCallback((diceType, material) => {
    const effect = EFFECTS[material.name];
    if (!effect) return;
    const base = material.emissiveIntensity;
    material.mixer = { update: () => effect(material, base, clock()) };
  });
}
