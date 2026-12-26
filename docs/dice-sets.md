# Dice sets

Every set of dice in this module, with the ids the code uses. Update this file in the same change that
adds a set or a die.

## Sets

| Set | Id | Dice with a model | Files | Effects |
|---|---|---|---|---|
| Tech | `dice-vault-tech` | coin (`dc`), d2, d4, d6, d8, d10, d12, d20, d100 | `models/tech-<die>.glb`, the coin as `models/tech-dc.glb` | `registerTechDice` in `scripts/pulse.js` |

The Tech coin shows a combat helmet for heads and a starfighter for tails. The d2 has the same shape, with the numbers 1 and 2.

Players find the sets under "Dice Vault" in the Dice So Nice preset list. For a die type a set does not
have, Dice So Nice draws its standard model.

## Default set

The world setting "Default dice set" (`dice-vault.defaultDiceSet`, GM only) picks the set every player
starts with, including players created later. Its options are None, stored as `none`, and one per set,
stored as the set id. With None, this module sets no default and players start with the Dice So Nice
standard dice.

A default only reaches players who have not saved their own dice look, and they can still change it.
Changing the setting asks for a reload.

What the setting starts as depends on the game system, until the GM changes it:

| Game system | System id | Starts as |
|---|---|---|
| Starfinder 2e | `sf2e` | Tech |
| Any other | | None |

The table comes from `SYSTEM_DEFAULT_SETS` in `scripts/constants.js`.

## Rules for ids

- A set id is `dice-vault-<name>`, declared in `scripts/constants.js`.
- Its model files are `models/<name>-<die>.glb`, such as `models/tech-d20.glb`.
- Never change the id of a released set. Dice So Nice saves it in each player's settings, and a player
  who chose the set would lose that choice.

## Adding things

**A die to an existing set:** put the `.glb` in `models/`, add its type to the list in
`scripts/main.js`, and update the table above.

**A new set:** declare its id and its name (`DICE_SETS`) in `scripts/constants.js`, register it in
`scripts/main.js` as Tech is, with the `setRoleDefaults` condition, and add a row above. The setting lists
every set in `DICE_SETS`.

**A starting default for another system:** add the system id and the set id to `SYSTEM_DEFAULT_SETS`.
