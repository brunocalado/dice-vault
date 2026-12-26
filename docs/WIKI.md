# Dice Vault user guide

Dice Vault adds sets of 3D dice to Dice So Nice, and lets the GM choose the set that everyone at the table starts with.

- [Install](#install)
- [Choose the dice for the table](#choose-the-dice-for-the-table)
- [Choose your own dice](#choose-your-own-dice)
- [Who gets which dice](#who-gets-which-dice)
- [The Tech set](#the-tech-set)
- [Troubleshooting](#troubleshooting)

## Install

You need Foundry VTT v14 (build 14.371 or later) and [Dice So Nice](https://foundryvtt.com/packages/dice-so-nice) 6.4.6 or later. Any game system works.

1. In Foundry's setup screen, open **Add-on Modules** and click **Install Module**.
2. Paste this link in **Manifest URL** and click **Install**:

```
https://github.com/brunocalado/dice-vault/releases/latest/download/module.json
```

3. Launch your world, open **Manage Modules** and enable **Dice Vault**. Foundry asks to enable Dice So Nice with it.

## Choose the dice for the table

Only the GM can do this.

1. Open **Game Settings → Configure Settings → Dice Vault**.
2. In **Default dice set**, choose a set. **None** leaves the standard Dice So Nice dice.
3. Click **Save Changes** and accept the reload. Dice So Nice reads the default only while it starts.

![The Default dice set option in the settings of Dice Vault](default-set.webp)

The setting starts on Tech in Starfinder 2e, and on None in every other system.

## Choose your own dice

Each player can do this, and it wins over what the GM chose.

1. Open **Game Settings → Configure Settings → Dice So Nice!** and click the button that opens **3D Dice Settings**.
2. Under **Dice Presets (Faces)**, choose a set. The sets of this module are in the Dice Vault group.
3. Save.

![The dice sets of Dice Vault in the 3D Dice Settings window of Dice So Nice](dice-so-nice.webp)

## Who gets which dice

| Player | Dice they roll |
| --- | --- |
| Never saved anything in 3D Dice Settings | The GM's default set |
| Was added to the world after the GM chose | The GM's default set |
| Saved their own dice at any time | Their own dice |

Dice So Nice has a button of its own that pushes the GM's dice to the players. That one replaces what they saved. The setting of Dice Vault never does.

## The Tech set

| Die | How to roll it | What it shows |
| --- | --- | --- |
| Coin | `/roll 1dc` | A combat helmet for heads, a starfighter for tails |
| d2 | `/roll 1d2` | The shape of the coin, with 1 and 2 |
| d4, d6, d8, d10, d12, d20, d100 | As usual | Numbers that glow and pulse |

For a kind of die that a set does not have, Dice So Nice draws its standard model.

## Troubleshooting

**I still see the standard dice.**
You may have saved your own dice before, and those are kept. Choose the set in **3D Dice Settings**. If you never did, check that the GM's **Default dice set** is not **None** and reload the page.

**A player does not get the default set.**
That player saved their own dice in Dice So Nice at some point. They can choose the set themselves.

**The numbers do not glow or move.**
The glow and the animation depend on the graphics settings of Dice So Nice in that browser. Raise the image quality there and reload.

**No 3D dice appear at all.**
That comes from Dice So Nice, and not from the set. Check that it is enabled and that 3D dice are turned on for that player.

If you add sets or work on the code, [dice-sets.md](dice-sets.md) has the ids and the steps.
