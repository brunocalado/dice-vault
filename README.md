# Dice Vault

![The Tech set: coin, d4, d6, d8, d10, d12, d20 and d100 in dark metal and purple glass, with glowing blue numbers](docs/tech-set.png)

Dice Vault adds sets of 3D dice to [Dice So Nice](https://foundryvtt.com/packages/dice-so-nice). The GM picks the set everyone starts with, so the whole table has matching dice without each player opening a settings window. It works in any game system.

[![Buy Me a Coffee](https://img.shields.io/badge/Buy_Me_a_Coffee-Donate-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/mestredigital) [![More Modules](https://img.shields.io/badge/Foundry%20VTT-More%20Modules-red?style=for-the-badge&logo=gamepad)](https://mestredigital.online/pages/projetos-en)

**[Read the user guide](docs/WIKI.md)**

## The dice

There is one set so far, and more will come.

Tech is a science fiction set with a metal frame, purple glass and numbers that glow and pulse. It has a d2, d4, d6, d8, d10, d12, d20, d100 and a coin. The coin shows a combat helmet for heads and a starfighter for tails. To flip it, type `/roll 1dc` in the chat. The d2 has the same shape as the coin, with the numbers 1 and 2.

The 3D models were made with [Blender](https://www.blender.org/), which is free and open source. If you like them, you can support Blender through its official [Development Fund](https://fund.blender.org/).

![A roll of Tech dice over a Foundry scene, with the result in the chat](docs/roll.webp)

## Choosing the dice for the table

1. Open **Configure Settings** and go to **Dice Vault**.
2. In **Default dice set**, pick a set, or **None** to leave the Dice So Nice dice as they are.
3. Save and accept the reload.

![The Default dice set option in the settings of Dice Vault](docs/default-set.webp)

In Starfinder 2e the setting starts on Tech. In every other system it starts on None.

The set reaches everyone who has not saved their own dice in Dice So Nice, including players you add to the world later. Someone who already saved their dice keeps them.

## Choosing your own dice

Any player can use a set, whatever the GM picked. Open **3D Dice Settings** in the Dice So Nice settings, choose the set under **Dice Presets (Faces)** and save. The sets of this module are in the Dice Vault group of that list.

## Installation

In Foundry's setup screen, open **Add-on Modules**, click **Install Module** and paste this manifest link:

```
https://github.com/brunocalado/dice-vault/releases/latest/download/module.json
```

Dice Vault needs Foundry VTT 14 (build 14.371 or later) and Dice So Nice 6.4.6 or later. The [changelog](CHANGELOG.md) lists what changed in each version.

## License

The code is under the GNU General Public License version 3. See [LICENSE](LICENSE).

The dice models are © 2026 Mestre Digital, licensed under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). They and the images are listed in [docs/ASSETS.md](docs/ASSETS.md). Dice So Nice is a separate module by its own authors, and nothing of it is included here.
