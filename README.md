<p align="center"><img src="assets/icon.png" width="140" alt="Ghost Analyzer logo"></p>

# Ghost Analyzer

Checks Minecraft Java mods for hidden cheats and shows the code behind every finding. For Windows 64-bit and Minecraft Java 1.20.1 and later. No pin, nothing to install.

**[Open the page](https://oscar0241243.github.io/ghost-analyzer/)** · **[Download for Windows](https://github.com/oscar0241243/ghost-analyzer/raw/main/download/Ghost%20Analyzer.exe)** · [Updates](https://oscar0241243.github.io/ghost-analyzer/#updates)

![A scan with two demo cheats rated High](assets/mods.png)

*The flagged mods in the picture are harmless demo files.*

## What it finds

- **Mods and the mods inside them**: Every file in your mods folder is opened, including mods packed into other mods.
- **What the code does**: Kill aura, triggerbot, aim assist, X-ray, ESP, auto clicker, auto totem, auto crystal and more, found by the game functions they use.
- **Hidden and encrypted code**: Scrambled names, encrypted text and game calls hidden in helper classes.
- **Disguised mods**: A cheat that uses a well-known mod's name, or a real mod with cheat code added.
- **Known cheat clients**: Vape, Doomsday, Raven, Novoware and MogDive are recognized by what is inside, so renaming the file doesn't help them.
- **Scripts and texture packs**: Cheat scripts for JsMacros and Minescript. Drop in a resource pack to check it for X-ray.

It works with Fabric, Quilt, Forge and NeoForge mods, and never starts, changes or deletes a mod.

## Test results

Our own tests of the first 31 December 2026 version, with the Modrinth check on:

| Test | High | Review | Not flagged |
|---|---|---|---|
| 793 ordinary mods | 0 | 20 | 773 |
| 129 cheat-like mods with their names removed | 106 | 20 | 3 |

The mods-only app itself has not been tested on a real Windows PC yet.

## Good to know

- A finding is a clue to check, not proof of cheating. "No flags" does not mean a mod is safe.
- It checks files only. It doesn't look at the running game, Java options or other programs.
- Results stay on your PC. The app sends only a fingerprint of each mod file to Modrinth, and you can switch that off.
- The app isn't signed, so Windows may warn that the publisher is unknown.

## Need to check a player?

[Ghost Scan](https://ghost-analyzer.ghostanalyzer.workers.dev/) is a separate program for server staff. It also checks the running game, its memory, JVM arguments, other programs and deleted traces, after the player enters a pin and agrees.

Ghost Analyzer is not affiliated with Mojang or Microsoft. The Java viewer uses [CFR](https://www.benf.org/other/cfr/) under the MIT license.
