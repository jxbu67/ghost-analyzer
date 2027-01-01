// The page reads its updates from this file.
// New app version: replace download/Ghost Analyzer.exe and add one entry at the top of UPDATES. Newest first.
const UPDATES = [
  { date: "2027-01-01", title: "Hidden kill auras and held keys", items: [
    "Kill auras and auto clickers that hide how they call the game are now High.",
    "Mods that hold down a key for you are marked Review."] },
  { date: "2027-01-01", title: "More auto clickers and auto totems", items: [
    "Auto clickers that use the game's own attack function are found.",
    "Auto totems that look for the totem's effect instead of its name are found."] },
  { date: "2027-01-01", title: "Fairer results and hidden Java agents", items: [
    "Fewer false High results: guide texts that only explain cheat words, 3D mouse controllers and some common libraries are judged more fairly.",
    "New check for mods that hide content and start their own Java agent."] },
  { date: "2027-01-01", title: "Water bucket saves and fewer false flags", items: [
    "Mods that place a water bucket for you when you fall are now High.",
    "Fewer false flags on ordinary mods, such as menus, scroll wheel keys and inventory helpers."] },
  { date: "2027-01-01", title: "Hidden controls in cut-up cheats", items: [
    "Cheats that were cut into small pieces are now also found when they hide how they control the game."] },
  { date: "2027-01-01", title: "Cut-up cheats and NeoForge", items: [
    "Cheats that were cut into many small pieces to hide are put back together and found more often.",
    "Finds more NeoForge cheats, walking bots, and mods that hide themselves from servers."] },
  { date: "2027-01-01", title: "Ore search, player pointers and auto clickers", items: [
    "New checks find mods that search for ores around you or point to other players.",
    "Auto clickers with an adjustable speed are now High, and more mods that show invisible players are found.",
    "The h2 database library no longer causes a High result."] },
  { date: "2027-01-01", title: "Much faster scans", items: [
    "Several mods are checked at the same time, and a scan starts right away with the mods folders found last time.",
    "One file that cannot be opened no longer stops the scan.",
    "New checks find mods that play for you in many ways, hide your mods from servers, keep items in closed menus, stop hits that would miss, or hold back network messages.",
    "Mods that only press the use button are now marked Review instead of High."] },
  { date: "2027-01-01", title: "No slowdown and menu walking", items: [
    "Mods that stop the game from slowing you down while you eat, block or sneak are marked Review.",
    "Finds more mods that let you walk with a menu open, or that place or open blocks for you."] },
  { date: "2027-01-01", title: "Minecraft 26.3 and 26.4, fall savers and fake clicks", items: [
    "The checks now know the new mouse and drawing code of Minecraft 26.3 and 26.4.",
    "Mods that save you from falls, dodge for you, let you walk while a menu is open, or send made-up mouse clicks are marked Review.",
    "About ten false flags from ordinary words are gone."] },
  { date: "2027-01-01", title: "Invisible-block X-ray and hidden calls", items: [
    "Finds X-ray that works by making blocks invisible. Mods that can hide whole blocks without a list of ores are marked Review.",
    "Finds lock-on aim mods that hide their game calls, and cheats that spread their calls over many small helper classes.",
    "About a dozen normal mods are no longer flagged by mistake."] },
  { date: "2027-01-01", title: "Aim assist, printers and macros", items: [
    "Mods that keep turning your view toward an entity are now High, also when they don't attack.",
    "Block printers, bridging helpers, and spell or click macros are marked Review."] },
  { date: "2027-01-01", title: "Walking bots, combat code and hidden timers", items: [
    "Bots that walk and turn for you are marked Review.",
    "Mods that rewrite the game's combat code while it loads, or change its hidden click and break timers, are marked Review.",
    "Word lists, media keys and round item menus no longer cause false flags."] },
  { date: "2027-01-01", title: "Cheat feature lists, scaffold and snap tap", items: [
    "A mod whose code lists several features that only cheats have, such as no fall, spider or kill aura, is now High.",
    "Mods that place blocks by themselves and snap tap mods are marked Review.",
    "Mods that only ask whether a player is invisible are no longer flagged."] },
  { date: "2027-01-01", title: "Damaged files and cut-up cheats", items: [
    "Mod files that are damaged on purpose, but still load in Java, are now read in full.",
    "Cheats that are cut into many tiny classes are put together again before they are judged."] },
  { date: "2027-01-01", title: "Faster mining and placing, higher steps", items: [
    "Mods that break blocks faster, place blocks faster by changing the game's own code, or let you walk up whole blocks are marked Review.",
    "Several normal content mods are no longer High by mistake."] },
  { date: "2027-01-01", title: "Auto crystal, key pressing and blocks through walls", items: [
    "Code that places and hits end crystals every tick is High.",
    "Mods that press keys or mouse buttons, show blocks through walls, or sneak and jump at block edges for the player are marked Review.",
    "A mod file without any code is no longer flagged only for words in its texts."] },
  { date: "2026-12-31", title: "Mods only, no pin", items: [
    "Ghost Analyzer now checks mods only. The full scan of the game and the PC moved to Ghost Scan, which needs a pin.",
    "Marks elytra autopilots, boxes around invisible players and hidden staff detectors as Review.",
    "Fewer false flags on ordinary mods."] },
  { date: "2026-12-31", title: "X-ray while drawing and hidden hotbar switching", items: [
    "Mods that swap blocks while the game draws them are now High.",
    "Recognizes crystal and tool switchers that disguise their hotbar changes.",
    "Both checks were tested on examples we made, not on real mods yet."] },
  { date: "2026-12-31", title: "Cheats with encrypted game calls", items: [
    "Sees through mods that encrypt the names of the game functions they use, so a triggerbot hidden that way still gets its name.",
    "We hid 66 test cheats this way. 50 are rated High, up from 20, and the other 16 are Review.",
    "About 1,160 ordinary mods got no new flags.",
    "We had no real mod with encrypted game calls to test on."] },
  { date: "2026-12-31", title: "X-ray packs, cheat scripts and split-up cheats", items: [
    "Catches X-ray texture packs, zipped or as a folder.",
    "Reads scripts for JsMacros and Minescript. A script that finds players, aims and attacks is High.",
    "Marks small mods as Review when their classes only make a cheat together.",
    "The texture pack and script checks were tested on samples we made, not on real ones yet."] },
  { date: "2026-12-31", title: "Invisible players, ore markers and hidden calls", items: [
    "Recognizes mods that show invisible players, mark ores or use hotbar items by themselves. We had no real mods to test these three on.",
    "Follows game calls that a mod hides in helper classes or looks up by name.",
    "Findings in about 3,500 widely used mods are shown as notes when Modrinth confirms the exact file. Signs of hidden or downloaded programs still count.",
    "A list of cheat names inside an anti-cheat mod is Review, not High.",
    "Marks crystal, anchor and totem optimizers as Review. Some servers allow them and others don't."] },
  { date: "2026-12-29", title: "Deeper scan, fewer false flags", items: [
    "Finds fast place, elytra swaps, slot refills, fly speed changes and mods that send hotbar changes themselves.",
    "A single cheat word in a mod's text no longer makes it High.",
    "Of 793 ordinary mods, none is rated High any more. 16 were before."] },
  { date: "2026-12-27", title: "X-ray, auto clickers and more by name", items: [
    "Names X-ray, auto clicker, auto fishing, kill aura, auto crystal, auto totem, weapon swap, fake lag and ESP.",
    "Looks inside Windows DLL files for cheat code.",
    "Harmless observations moved to a closed line in the details."] },
  { date: "2026-12-26", title: "Ghost Analyzer", items: [
    "The app is now called Ghost Analyzer.",
    "Adds the detection log."] },
  { date: "2026-12-25", title: "New look, first deep scan", items: [
    "New black and white interface with the ghost logo.",
    "Finds code hidden in nested files."] }
];
