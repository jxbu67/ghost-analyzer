<p align="center"><img src="assets/icon.png" width="140" alt="Ghost Analyzer logo"></p>

# Ghost Analyzer

Finds hidden cheats in Minecraft Java mods, in the running game and on the PC around it. For Windows 64-bit and Minecraft Java 1.20.1 and later.

![A scan with two demo cheats rated High](assets/mods.png)

*The flagged mods in the picture are harmless demo files.*

**[Open the page](https://oscar0241243.github.io/ghost-analyzer/)** · **[Download for Windows](https://github.com/oscar0241243/ghost-analyzer/raw/main/download/Ghost%20Analyzer.exe)** · [Updates](https://oscar0241243.github.io/ghost-analyzer/#updates)

## What it checks

- **Mods and game files**: mods for Fabric, Quilt, Forge and NeoForge, plus configs, shader packs, libraries and Minecraft's own file
- **Java options**: launcher settings that could load a cheat before the game opens
- **Running game and its memory**: injected, downloaded or decrypted code, and mods whose file was deleted
- **Programs, drivers and devices**: injectors, clickers, macro scripts and boards that pose as a mouse
- **Deleted files and traces**: known cheat tools that were downloaded or ran before
- **Mouse clicks**: rhythms that no hand can keep

Every finding shows the class, the method and the reason. The app never starts, changes or deletes a mod.

## Test results

Our own tests of the first 31 December 2026 version, with the Modrinth check on:

| Test | High | Review | Not flagged |
|---|---|---|---|
| 793 ordinary mods | 0 | 20 | 773 |
| 129 cheat-like mods with their names removed | 106 | 20 | 3 |

The scan of a running game has been tested with a small stand-in game, not yet with full Minecraft. The check of Windows' own records has not been tested on a real PC yet.

## Player scans with a pin

Server staff create a pin and give it to a player. The player enters it in a small download and agrees to the scan. It runs once and sends the report to the staff. Staff need a key from the owner to create pins.

**[I have a pin](https://ghost-analyzer.ghostanalyzer.workers.dev/)**

The report lists flagged files and programs, the player's mods, their Minecraft name, the Windows version and whether the game was open. It has no screenshot, and the Windows user name and PC name are removed. Only the staff member who made the pin and the owner can read it. It is deleted after 30 days or earlier. This is new, and not yet tested on a real Windows PC or with Minecraft open.

## Good to know

- A finding is a clue to check, not proof of cheating. "No flags" does not mean a mod is safe.
- Results stay on your PC, unless you run a scan with a pin. The app sends only a fingerprint of each mod file to Modrinth, and you can switch that off. Browser download lists are checked on your PC, and only matches with known cheats are kept.
- The app isn't signed, so Windows may warn that the publisher is unknown.
- Ask before you scan someone else's PC. The scan reads programs, their memory, recent file history and browser download lists.

Ghost Analyzer is not affiliated with Mojang or Microsoft. The Java viewer uses [CFR](https://www.benf.org/other/cfr/) under the MIT license.
