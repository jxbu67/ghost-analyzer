// The page reads everything that changes from this file.
// New app version: replace download/Ghost Analyzer.exe and add one entry at the top of UPDATES. Newest first.
const UPDATES = [
  { date: "2026-12-31", title: "X-ray while drawing and hidden hotbar switching", items: [
    "Mods that swap blocks while the game draws them are now High.",
    "Recognizes crystal and tool switchers that disguise their hotbar changes.",
    "Both checks were tested on examples we made, not on real mods yet."] },
  { date: "2026-12-31", title: "Player scans with a pin", items: [
    "Server staff can create a pin that lets a player run one scan and send them the report.",
    "The player sees what is checked and sent, and nothing is scanned before they agree."] },
  { date: "2026-12-31", title: "Cheats with encrypted game calls", items: [
    "Sees through mods that encrypt the names of the game functions they use, so a triggerbot hidden that way still gets its name.",
    "We hid 66 test cheats this way. 50 are rated High, up from 20, and the other 16 are Review.",
    "About 1,160 ordinary mods got no new flags.",
    "We had no real mod with encrypted game calls to test on."] },
  { date: "2026-12-31", title: "X-ray packs, cheat scripts and split-up cheats", items: [
    "Catches X-ray texture packs, zipped or as a folder. The full scan missed these before.",
    "Reads scripts for JsMacros and Minescript. A script that finds players, aims and attacks is High.",
    "Marks small mods as Review when their classes only make a cheat together.",
    "The texture pack and script checks were tested on samples we made, not on real ones yet."] },
  { date: "2026-12-31", title: "Invisible players, ore markers and hidden calls", items: [
    "Recognizes mods that show invisible players, mark ores or use hotbar items by themselves. We had no real mods to test these three on.",
    "Follows game calls that a mod hides in helper classes or looks up by name.",
    "Findings in about 3,500 widely used mods are shown as notes when Modrinth confirms the exact file. Signs of hidden or downloaded programs still count.",
    "A list of cheat names inside an anti-cheat mod is Review, not High.",
    "Fixes a mistake in the previous update: cheat source files in the game folder were not flagged."] },
  { date: "2026-12-31", title: "Deep scan even when Minecraft is closed", items: [
    "Reads the whole game folder and the last version you played, even when the game isn't running.",
    "Checks Windows' records of started programs, browser download lists, autostart, deleted folders and old game logs for known cheats.",
    "Reads the memory of unsigned programs and other Java programs, to find clickers and loaders that lock their file.",
    "Marks crystal, anchor and totem optimizers as Review. Some servers allow them and others don't.",
    "The first scan can take about three minutes longer."] },
  { date: "2026-12-29", title: "Deeper scan, fewer false flags", items: [
    "Finds fast place, elytra swaps, slot refills, fly speed changes and mods that send hotbar changes themselves.",
    "A single cheat word in a mod's text no longer makes it High.",
    "Of 793 ordinary mods, none is rated High any more. 16 were before."] },
  { date: "2026-12-27", title: "Injectors, X-ray and auto clickers", items: [
    "Recognizes injector programs such as MogDive.",
    "Names X-ray, auto clicker, auto fishing, kill aura, auto crystal, auto totem, weapon swap, fake lag and ESP.",
    "Looks inside Windows DLL files for cheat code.",
    "Scan everything has its own tab that shows how each part went.",
    "Harmless observations moved to a closed line in the details."] },
  { date: "2026-12-26", title: "One scan for the whole PC", items: [
    "Mods, the running game, programs, drivers, devices and deleted traces are now checked in one scan.",
    "Reads Java's list of loaded classes from the game's memory, so a deleted mod file still leaves a trace.",
    "Adds the Mods only tab and the detection log.",
    "The app is now called Ghost Analyzer."] },
  { date: "2026-12-25", title: "New look, first deep scan", items: [
    "New black and white interface with the ghost logo.",
    "Finds code hidden in nested files, and cheats injected through Java options."] }
];
