# My Servant

Companions you build yourself, like your own characters. Each Servant has its own job path, stats, skills, gear, items and behaviour mode, and levels up with you.

Open it with the **My Servant** button (drag it anywhere; it shows while you are on a map).

## Install

1. Put the `my_servant` folder in the game's mods folder (Settings → Mods → Open mods folder), turn it on, then Apply & restart the server.
2. Recommended settings (Settings → Population):
   - **Companion inventory** ON: Servants use the potions, ammo and skill items you give them (off, the game hands out free potions and ammo, and skills use up no items).
   - **Companions start unequipped** ON: gear you hand over counts as yours.
   - **Companion roaming** ON: needed for the Roam mode.
3. Turn off other mods that spend companion stat points (for example companion-party-overhaul's "Companions spend their stat points").

## Making a Servant (+ New)

- You need a party you lead (`/organize <name>`).
- Pick a **Path** (the 4th job it grows into), the job it **starts as**, name, gender, **Persona**, hair style and colour. The preview shows the 4th job.
- **Start at level 1** puts it at base/job level 1 (otherwise it starts at your level). It can't start as a Novice (the game can't bring a Novice back from home).
- The game moves companions on to their next job by itself; My Servant keeps them on the path you picked.
- If it leaves your party (no party, you left it), it goes home with everything kept. Open its greyed tab and press **Summon** to bring it back.

## A Servant's pages

- **Stats**: spend stat points (and trait points for 4th jobs) like your own. Green numbers are what gear, cards and buffs add.
- **Status**: ATK, MATK, DEF, HIT, FLEE, CRIT, ASPD, 4th-job stats, cast and delay bonuses. **Reset Stats** / **Reset Skill** at the bottom: 200,000z each (press, then Confirm within 5 s).
- **Skills**: one point pool like the game's skill window, tier by tier. **+** also raises the skills it needs first; **Apply** saves, **Undo** goes back. Right-click a skill for its description. Quest skills come free. A 2nd class and its High class share one tab, as in the game. If the game moved it on before a tier was full, that tier shows red numbers: **+1** buys a point for it (50,000z / 100,000z / 200,000z).
- **Skills → Etc**: skills it knows from outside its own job, also from gear and cards (these can go in Combat → Use too).
- **Gear / Shadow**: put your equipment, costumes and shadow gear on it, or hand pieces into its bag (20 pieces, weight 2000 + 30 × STR).
- **Items**: 10 healing item slots, 10 ammo slots and 10 slots for items its skills use up (gemstones, bottles, amulets, traps, elemental stones...), filled from your bag. It drinks potions below 40% HP / 20% SP; raise these with **HP <** / **SP <** next to Healing Item (what it drinks: Red / Orange / Yellow / White Potion, Red / Yellow / White Slim Potion, Red / Yellow / White Herb; for SP Blue Potion, Grape Juice, Blue Herb).
- **Look**: hair, hair colour, clothes colour and path. **Rebirth** (2nd job at 99/50): 1,275,000z.
- **Combat** (next to Look): opens the **Servant Combat** window. Pick a Servant at the top; every click is saved at once.
  - **Use**: the skills it casts, in your order: **Attack** (up to 10), **Self Buff** and **Party Buff** (up to 20 each), with the level to cast. **Player Priority**: party buffs go to you first. **Heal <** (Self / Party Buff): its heal skills go on someone below this HP (default 70%). **Off** gives skill choice back to the game. **Skills only** (Attack): no plain attacks, it only casts its Attack skills and walks up to a monster to reach it; out of SP it just stands. Works only when the Attack list has at least one skill it knows; with an empty list it attacks normally. Does nothing in Support / Nothing. **Best damage** (Attack, on by default): of its Attack skills ready now, it casts the one whose element does the most to the monster (monster element vs skill element; a splash counts every monster in it); a tie goes to the one higher in your list, and a skill the monster is immune to is never cast. Weapon-element skills count your Servant's endow (Aspersio, Enchant Poison, Sage endows...), else Neutral. It goes by element only, not by the skill's own power. Off = your list order. **No town buffs**: it casts no buffs from its Self and Party Buff lists while in a town (it still heals).
  - **Hunt**: which monsters this Servant attacks. It lists what lives on your map now; untick what it should leave alone. Each Servant has its own ticks, kept for every map; **Apply to all Servants** gives all of them its ticks for the monsters on this map. A monster that attacks you or your party is always fought. **Fly away** (only in the Roam mode): a random warp on the same map when an MVP is near, or when its own HP is low and a monster is on it. It uses no item, waits at least 8 s between two warps, and doesn't work on maps where teleporting is blocked.
- **Rest** sends it home (everything kept). **Depart** deletes it for good: Cancel for 5 s, then Confirm for 5 s; what it wears and carries comes to your bag first. A Servant at home can depart too, unless it still holds gear you gave it (summon it and take the gear back first).
- **Gear guard**: if a piece you gave a Servant goes missing when it dies or comes back (summon, login), Servant makes it again and puts it back on, or puts it in your bag when it can't carry it. A piece whose item the server doesn't know any more (its mod is off) is kept on the list and comes back once the item is there again. Gear put on before 0.3.38 is only covered on a Servant that started unequipped; on others, take it off and put it on again once.
- **Master tags (for other mods)**: `$srv_ma[<index>]` = the owner's account id, `$srv_mc[<index>]` = the owner's char id, index = the Servant's char id - 95000000 (`getcharid(0) - 95000000` on the Servant). They are server-wide and already set when the game re-equips a Servant on a recall, before it is back in your party, so an item script can find its master there instead of through the party.
- HP / SP / AP bars show under each Servant in the game.

## Persona (how it talks)

Each Servant has a Persona, picked at **+ New** and never changed: **Tsundere**, **Mesugaki**, **Loyal Maid** (a butler if male) or **Cool** (talks a third as much). It says its own lines over its head and in chat when it comes out, now and then when nothing is around, when someone buffs it, when you level up, when you die, when it levels up and when its HP gets low.

- **Look → Talk**: language (English / ไทย, click to switch) and how often (Off / Low / Normal / High), for all your Servants.
- **Look → HP panel**: a small panel on the screen with your Servants' HP and SP. Drag it where you like; click a Servant in it to open its page.
- A Servant made before Personas picks one once in **Look**.
- The game's own companion chat can still talk too: turn it off in Settings → Population (companion chat) if you want only Persona lines.
- All lines: PERSONA-LINES.md.

## Modes (bottom row)

- **Roam**: hunts the whole map by itself.
- **Aggressive**: hunts monsters near you.
- **Passive**: hits only your target or what attacks the party.
- **Support**: only buffs and heals, keeps away from monsters.
- **Nothing**: only follows you.

The party's Stance in the Companions window (Free / Standard / Hold) still applies to all companions.

## EXP

The EXP of every kill (yours or a Servant's) is shared evenly between you and your Servants on the map, whatever their level, when the party is only you and your companions.

- A Servant in a 1st job gets half the base EXP and 2.2x the job EXP until job level 50, so its job level is full by base 40, when the game moves it to its 2nd job. A base 15 / job 31 Acolyte is normal.
- Your own EXP gear and buffs count before the split, so they raise everyone's share. EXP bonuses on the Servant's own gear (per race / class / monster) don't apply to its share: the game hands it over without the monster. A Battle Manual on it does work.
- **Look → EXP → Party share** uses the game's own party share instead: each one's own EXP gear counts for its part, but it only works while you and your Servants that are out are within 15 levels of each other (**EXP: off, gap** in red = too far apart: each keeps the EXP of its own kills). **Even** is the default.

## Good to know

- A Servant doesn't steal (Steal, Snatcher and Mug are off) and only rides a dragon / Peco, or has a falcon, warg or Mado Gear, when it has the skill. For a Peco Peco, give a Knight / Crusader the **Riding** skill (needs Endure 1): it mounts as soon as you Apply.
- GM test commands (GM accounts only): `@sblvl <+/-n> {name}`, `@sjlvl <+/-n> {name}`, `@sjob <job> {name}`, `@sdebug`.
