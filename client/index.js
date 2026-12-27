// Servant: your companions as characters you build yourself. Character creation (job, gender, name, hair, colours,
// start at level 1) and manual stats. Server side: npc/servant.txt (@servant).
import { getDock } from './dock.js';

// Jobs the game can draft (every job with a population profile), by tier. [id, name]
const JOBS = [
    ['1st', [[0, 'Novice'], [1, 'Swordsman'], [2, 'Mage'], [3, 'Archer'], [4, 'Acolyte'], [5, 'Merchant'], [6, 'Thief'], [4046, 'Taekwon'], [24, 'Gunslinger'], [25, 'Ninja']]],
    ['2nd', [[7, 'Knight'], [14, 'Crusader'], [9, 'Wizard'], [16, 'Sage'], [11, 'Hunter'], [19, 'Bard'], [20, 'Dancer'], [8, 'Priest'], [15, 'Monk'], [10, 'Blacksmith'], [18, 'Alchemist'], [12, 'Assassin'], [17, 'Rogue'], [4047, 'Star Gladiator'], [4049, 'Soul Linker']]],
    ['High 1st', [[4002, 'High Swordsman'], [4003, 'High Mage'], [4004, 'High Archer'], [4005, 'High Acolyte'], [4007, 'High Thief']]],
    ['Trans', [[4008, 'Lord Knight'], [4015, 'Paladin'], [4010, 'High Wizard'], [4017, 'Professor'], [4012, 'Sniper'], [4020, 'Clown'], [4021, 'Gypsy'], [4009, 'High Priest'], [4016, 'Champion'], [4011, 'Whitesmith'], [4019, 'Creator'], [4013, 'Assassin Cross'], [4018, 'Stalker']]],
    ['3rd', [[4054, 'Rune Knight'], [4066, 'Royal Guard'], [4055, 'Warlock'], [4067, 'Sorcerer'], [4056, 'Ranger'], [4068, 'Minstrel'], [4069, 'Wanderer'], [4057, 'Arch Bishop'], [4070, 'Sura'], [4058, 'Mechanic'], [4071, 'Genetic'], [4059, 'Guillotine Cross'], [4072, 'Shadow Chaser']]],
    ['4th', [[4252, 'Dragon Knight'], [4258, 'Imperial Guard'], [4255, 'Arch Mage'], [4261, 'Elemental Master'], [4257, 'Windhawk'], [4263, 'Troubadour'], [4264, 'Trouvere'], [4256, 'Cardinal'], [4262, 'Inquisitor'], [4253, 'Meister'], [4259, 'Biolo'], [4254, 'Shadow Cross'], [4260, 'Abyss Chaser'], [4302, 'Sky Emperor'], [4303, 'Soul Ascetic'], [4304, 'Shinkiro'], [4305, 'Shiranui'], [4306, 'Night Watch'], [4307, 'Hyper Novice'], [4308, 'Spirit Handler']]],
];
const JOB_NAME = new Map([...JOBS.flatMap(([, l]) => l), [4001, 'High Novice'], [4239, 'Star Emperor'], [4240, 'Soul Reaper'], [4190, 'Super Novice (Expanded)'], [4006, 'High Merchant'], [23, 'Super Novice'], [4211, 'Kagerou'], [4212, 'Oboro'], [4215, 'Rebellion'], [4218, 'Summoner'], [13, 'Knight'], [21, 'Crusader'], [4014, 'Lord Knight'], [4022, 'Paladin']]);
// Paths: the 4th job a Servant is headed for, with its class at each stage (Novice, 1st, 2nd, High Novice, High 1st,
// trans, 3rd, 4th; -1 = none). Same table as npc/servant.txt OnInit. Icon: client/assets/job/<icon>.png
const PATHS = [
    [4252, 'Dragon Knight', 'dragonknight', [0, 1, 7, 4001, 4002, 4008, 4054, 4252]],
    [4258, 'Imperial Guard', 'imperialguard', [0, 1, 14, 4001, 4002, 4015, 4066, 4258]],
    [4255, 'Arch Mage', 'archmage', [0, 2, 9, 4001, 4003, 4010, 4055, 4255]],
    [4261, 'Elemental Master', 'elementmaster', [0, 2, 16, 4001, 4003, 4017, 4067, 4261]],
    [4257, 'Windhawk', 'windhawk', [0, 3, 11, 4001, 4004, 4012, 4056, 4257]],
    [4263, 'Troubadour', 'trouvere', [0, 3, 19, 4001, 4004, 4020, 4068, 4263]],
    [4264, 'Trouvere', 'trouvere', [0, 3, 20, 4001, 4004, 4021, 4069, 4264]],
    [4256, 'Cardinal', 'cardinal', [0, 4, 8, 4001, 4005, 4009, 4057, 4256]],
    [4262, 'Inquisitor', 'inquistor', [0, 4, 15, 4001, 4005, 4016, 4070, 4262]],
    [4253, 'Meister', 'meister', [0, 5, 10, 4001, 4006, 4011, 4058, 4253]],
    [4259, 'Biolo', 'biolo', [0, 5, 18, 4001, 4006, 4019, 4071, 4259]],
    [4254, 'Shadow Cross', 'shadowcross', [0, 6, 12, 4001, 4007, 4013, 4059, 4254]],
    [4260, 'Abyss Chaser', 'abysschaser', [0, 6, 17, 4001, 4007, 4018, 4072, 4260]],
    [4302, 'Sky Emperor', 'skyemperor', [0, 4046, 4047, -1, -1, -1, 4239, 4302]],
    [4303, 'Soul Ascetic', 'soulascetic', [0, 4046, 4049, -1, -1, -1, 4240, 4303]],
    [4304, 'Shinkiro', 'shinkiroshiranui', [0, 25, 4211, -1, -1, -1, -1, 4304]],
    [4305, 'Shiranui', 'shinkiroshiranui', [0, 25, 4212, -1, -1, -1, -1, 4305]],
    [4306, 'Night Watch', 'nightwatch', [0, 24, 4215, -1, -1, -1, -1, 4306]],
    [4307, 'Hyper Novice', 'hypernovice', [0, 23, -1, -1, -1, -1, 4190, 4307]],
    [4308, 'Spirit Handler', 'spirithandler', [-1, 4218, -1, -1, -1, -1, -1, 4308]],
];
PATHS.sort((a, b) => a[0] - b[0]);   // 0.3.24 (Sensei): paths in job id order
const PATH = new Map(PATHS.map(p => [p[0], p]));
// the jobs a Servant can be made as on a path (the ones the game can draft), and the one it starts as by default
const DRAFT = new Set(JOBS.flatMap(([, l]) => l.map(([id]) => id)));   // jobs the game can draft
// 0.3.30: never Novice (0): the game can't bring a Novice back from home (it skips rows with job 0)
// Super Novice (23) isn't draftable: the server drafts a Swordsman and changes it
const pathStarts = id => (PATH.get(id)?.[3] || []).filter(j => j > 0 && (DRAFT.has(j) || j === 23));
const pathFirst = id => { const c = PATH.get(id)?.[3] || []; return DRAFT.has(c[1]) ? c[1] : pathStarts(id)[0] ?? 1; };
// 0.3.45 HP panel: the icon of the class it is now (assets/job); 4th jobs: their path's icon
const CLASS_ICON = new Map(Object.entries({
    1: 'swordman', 2: 'mage', 3: 'archer', 4: 'acolyte', 5: 'merchant', 6: 'thief', 4002: 'swordman', 4003: 'mage', 4004: 'archer', 4005: 'acolyte', 4006: 'merchant', 4007: 'thief',
    7: 'lordknight', 14: 'paladin', 9: 'highwizard', 16: 'professor', 11: 'sniper', 19: 'gypsy', 20: 'gypsy', 8: 'highpriest', 15: 'champion', 10: 'whitesmith', 18: 'creator', 12: 'assassincross', 17: 'stalker',
    4008: 'lordknight', 4015: 'paladin', 4010: 'highwizard', 4017: 'professor', 4012: 'sniper', 4020: 'gypsy', 4021: 'gypsy', 4009: 'highpriest', 4016: 'champion', 4011: 'whitesmith', 4019: 'creator', 4013: 'assassincross', 4018: 'stalker',
    4054: 'runeknight', 4066: 'royalguard', 4055: 'warlock', 4067: 'sorcerer', 4056: 'ranger', 4068: 'wanderer', 4069: 'wanderer', 4057: 'archbishop', 4070: 'sura', 4058: 'mechanic', 4071: 'genetic', 4059: 'guillotinecross', 4072: 'shadowchaser',
    4046: 'taekwondo', 4047: 'stargladiator', 4049: 'soullinker', 4239: 'staremperor', 4240: 'soulreaper', 25: 'ninja', 4211: 'kagerouoboro', 4212: 'kagerouoboro', 24: 'gunslinger', 4215: 'rebellion', 23: 'supernovice', 4190: 'supernovice', 4218: 'doram',
}).map(([k, v]) => [+k, v]));
const classIcon = job => { const ic = CLASS_ICON.get(job) || PATH.get(job)?.[2]; return ic ? `./assets/job/${ic}.png` : './assets/servant.png'; };
const POTION = 0, AMMO = 10;   // item types (IT_HEALING, IT_AMMO)
const TRAIT_JOBS = new Set(JOBS.find(([t]) => t === '4th')[1].map(([id]) => id));
const MALE_ONLY = new Set([19, 4020, 4068, 4263, 4304]);
const FEMALE_ONLY = new Set([20, 4021, 4069, 4264, 4305]);
const STATS = ['STR', 'AGI', 'VIT', 'INT', 'DEX', 'LUK'];
const TRAITS = ['POW', 'STA', 'WIS', 'SPL', 'CON', 'CRT'];
// a Servant's page tabs, two rows of three (row 1, then row 2)
// 0.3.7 modes (srv_m): [id, name, what it does]; shown in this order
const MODES = [[2, 'Roam', 'Walks the whole map and hunts on its own'], [0, 'Aggressive', 'Hunts monsters near you'],
    [1, 'Passive', 'Only your target, or what is hitting the party'], [3, 'Support', 'Buffs and heals only, never hits, runs from monsters'],
    [4, 'Nothing', 'Only follows you']];
// 0.3.30 Persona (srv_pe): [id, name, what it is like]; chosen at + New, never changed
const PERSONAS = [[1, 'Tsundere', 'Rude on the outside, cares underneath'], [2, 'Mesugaki', 'A cheeky little brat who teases you'],
    [3, 'Loyal Maid', 'Polite and devoted (a butler if male)'], [4, 'Cool', 'Calm, few words, quietly cares (talks a third as much)']];
const P_NAME = new Map(PERSONAS.map(([id, n]) => [id, n]));
const TALK_FQ = [[1, 'Off'], [2, 'Low'], [0, 'Normal'], [3, 'High']];   // srv_pfq values, shown in this order
const SUBS = [['stats', 'Stats'], ['status', 'Status'], ['skills', 'Skills'], ['gear', 'Gear'], ['shadow', 'Shadow'], ['items', 'Items']];
// Weapon refine ATK/MATK by weapon level 1-5, refine +1..+20 (db/re/refine.yml Bonus / 100)
const REFINE_W = [
    [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 48, 51, 54, 57, 60],
    [3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 80, 85, 90, 95, 100],
    [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 112, 119, 126, 133, 140],
    [7, 14, 21, 28, 35, 42, 49, 56, 63, 70, 77, 84, 91, 98, 105, 160, 170, 180, 190, 200],
    [8, 16, 24, 32, 40, 48, 56, 64, 72, 80, 88, 96, 104, 112, 120, 128, 136, 144, 152, 160]];
const refineW = (wlv, r) => r > 0 && wlv > 0 ? REFINE_W[Math.min(5, wlv) - 1][Math.min(20, r) - 1] : 0;
// weapon types whose base ATK comes from DEX (status_base_atk): bow, instrument, whip, guns, grenade launcher
const DEX_WEAPONS = new Set([11, 13, 14, 17, 18, 19, 20, 21]);
// where a piece is worn (EQP bits), in the order they are listed
// EQP bits as rAthena's mmo.hpp has them (ACC_R is 8, ACC_L is 128)
const SLOTS = [[256, 'Upper'], [512, 'Middle'], [1, 'Lower'], [16, 'Armor'], [2, 'Weapon'], [32, 'Shield'], [4, 'Garment'], [64, 'Shoes'], [128, 'Acc L'], [8, 'Acc R'],
    [1024, 'Costume upper'], [2048, 'Costume middle'], [4096, 'Costume lower'], [8192, 'Costume garment'], [32768, 'Ammo'],
    [65536, 'Shadow armor'], [131072, 'Shadow weapon'], [262144, 'Shadow shield'], [524288, 'Shadow shoes'], [1048576, 'Shadow acc R'], [2097152, 'Shadow acc L']];
const ORDER = pos => { const i = SLOTS.findIndex(([b]) => pos & b); return i < 0 ? 99 : i; };
// renewal stat cost (pc.cpp PC_STATUS_POINT_COST): points to go from v to v + 1, and from 1 to v
const step = v => v < 100 ? 2 + Math.floor((v - 1) / 10) : 16 + 4 * Math.floor((v - 100) / 5);
const total = v => { let c = 0; for (let x = 1; x < v; x++) c += step(x); return c; };
const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const FRAME_STYLE = `
.frame { background: #f4f1fc; border: 1px solid #cfd3f3; border-radius: 14px; box-shadow: 0 10px 34px rgba(130, 120, 190, .38); }
.title { height: 30px; padding: 0 8px 0 14px; border: 0; color: #fff; font-size: 13px; letter-spacing: .3px; text-shadow: 0 1px 2px rgba(110, 100, 190, .55);
    background: linear-gradient(90deg, #a3b6f3, #b7b9f2 55%, #dcc3f1); }
.close { width: 18px; height: 18px; border: 1px solid rgba(255, 255, 255, .9); border-radius: 50%; background: rgba(255, 255, 255, .35); color: #fff; line-height: 15px; }
.close:hover { background: #f6a9bd; }
.body { overflow: hidden; }
@container style(--ro-game-cursor: on) { * { cursor: none !important; } }
`;

// 0.3.28 Skill Essence window
const ES_STYLE = `
.card { overflow: hidden; }
.esn { font-weight: 800; font-size: 14px; line-height: 26px; padding: 0 4px; }
.eh2 { font-weight: 800; color: #4b5aa6; flex: none; }
.ul.es { overflow-y: auto; scrollbar-width: none; gap: 3px; }
.ul.es .ur { height: 30px; }
.ur .ulv { width: 58px; flex: none; text-align: right; color: var(--soft); font-weight: 700; }
.ur .eh { width: 34px; flex: none; text-align: right; font-weight: 800; color: var(--ok); } .ur .eh.few { color: var(--bad); }
.ur .btn.sm { width: 74px; padding: 0; flex: none; }
`;

// 0.3.47 Servant Combat window
const CB_STYLE = `
.who { display: flex; gap: 6px; flex: none; height: 38px; }
.wh { flex: 0 1 130px; min-width: 38px; height: 38px; display: flex; align-items: center; gap: 6px; padding: 0 6px; border-radius: 10px; border: 1px solid #fff; background: rgba(255, 253, 250, .8); color: #6b6888; font-weight: 700; overflow: hidden; }
.wh.on { flex-shrink: 0; background: linear-gradient(#d3defc, #b4c5f6); color: #4b5aa6; box-shadow: 0 2px 5px rgba(140, 130, 200, .30); }
.wh img { width: 26px; height: 26px; flex: none; image-rendering: pixelated; } .wh span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tabs .tab.big { width: 96px; padding: 0; }
.tabs .now { margin-left: auto; line-height: 26px; color: var(--soft); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .tabs .now b { color: #4b5aa6; }
.card { overflow: hidden; }
.kinds { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; flex: none; }
.kd { height: 28px; border-radius: 9px; border: 1px solid #e4def6; background: #fff; color: #6b6888; font-weight: 800; } .kd span { color: var(--soft); font-weight: 700; font-size: 11px; margin-left: 6px; }
.kd.on { border-color: #7aa6f0; background: linear-gradient(#eef3ff, #dfe8fd); color: #4b5aa6; }
.two { flex: 1; min-height: 0; display: grid; grid-template-columns: 1.6fr 1fr; gap: 8px; }
.uc { display: flex; flex-direction: column; min-width: 0; min-height: 0; border-radius: 9px; background: #faf8ff; border: 1px solid #eee9fa; padding: 4px; }
.uh { height: 20px; flex: none; font-weight: 800; color: #4b5aa6; padding: 0 4px; white-space: nowrap; overflow: hidden; } .uh span { color: var(--soft); font-weight: 400; font-size: 11px; margin-left: 4px; }
.ul, .mobs { scrollbar-width: thin; scrollbar-color: #cfc8ee transparent; scrollbar-gutter: stable; }
.ul { gap: 3px; }
.ur { height: 34px; gap: 6px; padding: 0 6px; border-radius: 8px; font-size: 12px; color: var(--ink); text-align: left; }
.ur img { width: 24px; height: 24px; } .ur .unm { font-weight: 700; } .ur .un { width: 16px; }
.ur .ulv { width: 56px; font-size: 12px; } .ur .lvs { display: flex; align-items: center; flex: none; }
.ur .pm.xs { width: 20px; height: 20px; border-radius: 10px; font-size: 11px; line-height: 18px; flex: none; }
button.ur { width: 100%; } button.ur:not(:disabled):hover { border-color: #7aa6f0; background: #f2f7ff; } button.ur:disabled { opacity: .5; }
button.ur .ulv { width: 38px; text-align: right; }
.ul .empty { padding: 40px 16px; }
.uf { height: 24px; flex: none; }
.ck { height: 24px; border-radius: 12px; border: 1px solid #d8d3ee; background: #fff; color: var(--ink); font-weight: 700; padding: 0 10px; font-size: 11px; white-space: nowrap; }
.ck.on { border-color: #7aa6f0; background: #f2f7ff; color: #4b5aa6; }
.thr .pm.xs { width: 20px; height: 20px; border-radius: 10px; font-size: 11px; line-height: 18px; }
.hh { display: flex; align-items: center; gap: 6px; height: 24px; flex: none; }
.hh .gh { flex: 1; min-width: 0; margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .hh .gh span { color: var(--soft); font-weight: 400; margin-left: 4px; }
.mobs { flex: 1; min-height: 0; overflow-y: auto; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: 26px; gap: 4px; align-content: start; padding: 4px; border-radius: 9px; background: #faf8ff; border: 1px solid #eee9fa; }
.mobs .empty { grid-column: 1 / -1; }
.mb { display: flex; align-items: center; gap: 6px; min-width: 0; padding: 0 8px; border-radius: 8px; border: 1px solid #eee9fa; background: #fff; color: var(--ink); font-size: 12px; text-align: left; } .mb:hover { border-color: #7aa6f0; }
.mb .bx { width: 14px; flex: none; color: #4b5aa6; } .mb .ml2 { width: 42px; flex: none; color: var(--soft); font-size: 11px; }
.mb .mn { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 700; }
.mb .mv { flex: none; font-size: 9px; font-weight: 800; color: #fff; background: #d4617a; border-radius: 6px; padding: 1px 5px; } .mb .mc { width: 30px; flex: none; text-align: right; color: var(--soft); }
.mb.off .mn { color: #b5b0cb; font-weight: 400; }
`;

const STYLE = `
:host { font: 12px/1.35 "Segoe UI", Tahoma, Verdana, sans-serif; }
* { box-sizing: border-box; }
button, input, select { font: inherit; }
button { cursor: pointer; } button:disabled { cursor: default; }
.root { position: relative; --ink: #5b5679; --soft: #918cab; --bad: #d4617a; --ok: #3f9d78; display: flex; flex-direction: column; gap: 8px; height: 100%; padding: 12px; color: var(--ink);
    background: linear-gradient(160deg, #f1f0fd 0%, #f6effa 45%, #fdeef3 78%, #fff3ea 100%); }
.tabs { display: flex; gap: 6px; flex: none; height: 26px; overflow: hidden; }
.foot .lf { display: flex; gap: 6px; flex: none; }
.foot .btn { padding: 0 12px; }
.btn.bad { color: #fff; background: linear-gradient(#f3a6b6, #d4617a); text-shadow: 0 1px 1px rgba(120, 30, 50, .5); }
.btn.bad.sure { background: linear-gradient(#e2546f, #b3304b); }
.tabs .tab.home { opacity: .55; font-style: italic; }
.tabs .tab { max-width: 150px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: none; }
.tab { height: 26px; padding: 0 14px; border-radius: 13px; border: 1px solid #fff; background: rgba(255, 253, 250, .8); color: #6b6888; font-weight: 700; }
.tab.on { background: linear-gradient(#d3defc, #b4c5f6); color: #4b5aa6; box-shadow: 0 2px 5px rgba(140, 130, 200, .30); }
.card { flex: 1; min-height: 0; overflow-y: auto; scrollbar-gutter: stable; display: flex; flex-direction: column; gap: 8px; padding: 10px; border-radius: 12px; background: rgba(255, 253, 250, .88); border: 1px solid #fff; }
.top { display: flex; gap: 10px; align-items: stretch; height: 150px; flex: none; }
/* 0.3.9: Skills: the card stands still, the skill grid (or the Use lists) takes the rest and scrolls itself */
.card.fill { overflow: hidden; }
.card.fill .skgrid { flex: 1; min-height: 0; height: auto; }
.pv { width: 120px; height: 150px; flex: none; border-radius: 10px; background: radial-gradient(circle at 50% 80%, #fff 0%, #ece8fb 70%); border: 1px solid #e4def6; }
.info { flex: 1; display: flex; flex-direction: column; gap: 4px; min-width: 0; overflow: hidden; }
.info .nm { font-size: 15px; font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.info .jb { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.info .jb { color: var(--soft); }
.barw { display: flex; align-items: center; gap: 6px; font-size: 11px; color: var(--soft); }
.barw .b { flex: 1; height: 8px; border-radius: 4px; background: #ece8fb; overflow: hidden; } .barw .b i { display: block; height: 100%; background: linear-gradient(90deg, #a3b6f3, #dcc3f1); }
.sub { display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 26px; gap: 4px; flex: none; }
.barw .bl { width: 72px; flex: none; white-space: nowrap; } .barw .bp { width: 42px; flex: none; text-align: right; }
.grid { display: grid; grid-template-columns: 44px 1fr 26px 54px 34px 26px 26px 40px; gap: 5px 6px; align-items: center; }
.grid .h { color: var(--soft); font-size: 11px; }
.grid .k { font-weight: 800; }
.grid .bar2 { height: 6px; border-radius: 3px; background: #ece8fb; overflow: hidden; } .grid .bar2 i { display: block; height: 100%; background: #b4c5f6; }
.pm { height: 24px; border-radius: 12px; border: 1px solid #d8d3ee; background: #fff; color: var(--ink); font-weight: 800; padding: 0; }
.pm:disabled { opacity: .35; }
.num { width: 54px; height: 24px; padding: 0 4px; border-radius: 12px; border: 1px solid #d8d3ee; background: #fff; color: var(--ink); outline: none; text-align: center; font-weight: 700; }
.num.chg { border-color: #7aa6f0; background: #f2f7ff; }
.cost { color: var(--soft); font-size: 11px; text-align: right; }
.bon { color: #3a8a4a; font-weight: 800; font-size: 12px; white-space: nowrap; } .bon.neg { color: var(--bad); }
.nolua { color: var(--bad); font-size: 11px; font-weight: 700; margin-top: 4px; }
.pts { display: flex; justify-content: space-between; align-items: center; padding: 6px 10px; border-radius: 9px; background: #faf8ff; border: 1px solid #e8e2f8; font-weight: 700; }
.pts .bad { color: var(--bad); }
.row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.row > label.l { width: 92px; color: var(--soft); }
.txt, select.sel { height: 26px; border-radius: 13px; border: 1px solid #d8d3ee; background: #fff; color: var(--ink); padding: 0 10px; outline: none; }
.txt { flex: 1; min-width: 0; } select.sel { flex: 1; min-width: 0; }
.seg { display: flex; gap: 4px; }
.seg button { height: 26px; padding: 0 14px; border-radius: 13px; border: 1px solid #d8d3ee; background: #fff; color: #6b6888; font-weight: 700; }
.seg button.on { background: linear-gradient(#d3defc, #b4c5f6); color: #4b5aa6; border-color: #fff; }
.seg button:disabled { opacity: .4; }
.seg.pe { flex-wrap: wrap; }
.seg.pe button { padding: 0 9px; }
.pick { display: flex; align-items: center; gap: 4px; }
.pick .v { width: 34px; text-align: center; font-weight: 800; }
.hint { color: var(--soft); font-size: 11px; }
.foot { display: flex; gap: 8px; align-items: center; flex: none; height: 30px; }
.foot .msg { flex: 1; font-size: 11px; color: var(--soft); min-width: 0; max-height: 30px; overflow: hidden; }
.foot .msg.err { color: var(--bad); font-weight: 700; } .foot .msg.ok { color: var(--ok); font-weight: 700; }
.btn { height: 28px; padding: 0 16px; border-radius: 14px; border: 1px solid #fff; color: #6b6888; font-weight: 700; background: linear-gradient(#f6f5fc, #e2e0f1); box-shadow: 0 2px 5px rgba(140, 130, 200, .30); }
.btn.go { color: #fff; background: linear-gradient(#8fdcb8, #3f9d78); text-shadow: 0 1px 1px rgba(30, 90, 60, .5); }
.btn:disabled { filter: grayscale(1); opacity: .45; }
.eqgrid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; flex: none; }
.eqgrid .col { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.eq { display: flex; align-items: center; gap: 6px; height: 30px; padding: 0 6px; border-radius: 9px; background: #faf8ff; border: 1px solid #eee9fa; min-width: 0; user-select: none; }
.eq.r { flex-direction: row-reverse; text-align: right; }
.eq.has:hover, .it:hover { border-color: #b4c5f6; background: #f2f7ff; }
.eq img, .eq .eimg { width: 24px; height: 24px; flex: none; image-rendering: pixelated; }
.eq .en { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 700; }
.eq .en.off { color: #c4bfd8; font-weight: 400; }
.igrid { height: 160px; flex: none; overflow-y: auto; scrollbar-gutter: stable; display: grid; grid-template-columns: repeat(auto-fill, 38px); grid-auto-rows: 38px; gap: 4px; align-content: start;
    padding: 4px; border-radius: 9px; background: #faf8ff; border: 1px solid #eee9fa; }
.igrid.small { height: 48px; } .igrid.its { height: 92px; }   /* 0.3.49 */
.igrid .hint { grid-column: 1 / -1; }
.ib { position: relative; width: 38px; height: 38px; border-radius: 7px; background: #fff; border: 1px solid #e4def6; display: flex; align-items: center; justify-content: center; user-select: none; }
.ib:hover { border-color: #7aa6f0; background: #f2f7ff; }
.ib.worn { border-style: dashed; }
.dropon { border-color: #3f9d78 !important; background: #eefaf4 !important; }
.ib img, .eq img { -webkit-user-drag: none; pointer-events: none; }
.ib img { width: 24px; height: 24px; image-rendering: pixelated; }
.ib .rf { position: absolute; right: 2px; bottom: 0; font-size: 10px; font-weight: 800; color: #4b5aa6; text-shadow: 0 0 2px #fff; }
.it { user-select: none; height: 30px; flex: none; }
.skbar { display: flex; align-items: center; gap: 6px; flex: none; height: 44px; }
.jts { display: flex; gap: 4px; flex: 1; min-width: 0; }
.jt { position: relative; width: 40px; height: 42px; flex: none; border-radius: 9px; border: 1px solid #e4def6; background: #fff; padding: 2px 0 0; display: flex; flex-direction: column; align-items: center; }
.jt img { width: 25px; height: 25px; image-rendering: pixelated; }
.jt .jp { font-size: 9px; color: var(--soft); line-height: 12px; }
.jt.on { border-color: #7aa6f0; background: linear-gradient(#eef3ff, #dfe8fd); }
.jt.shut img { filter: grayscale(1); opacity: .5; }
.buy, .btn.buy { width: 46px; height: 30px; flex: none; padding: 0; font-size: 12px; }
.spt { width: 44px; height: 30px; flex: none; border-radius: 9px; background: #faf8ff; border: 1px solid #e8e2f8; font-weight: 800; font-size: 14px; display: flex; align-items: center; justify-content: center; color: #4b5aa6; }
.skgrid { display: grid; grid-template-columns: repeat(7, 52px); overflow-x: hidden; grid-auto-rows: 50px; gap: 4px; justify-content: start; align-content: start; height: 374px; flex: none; overflow-y: auto; scrollbar-gutter: stable; }
.sc { width: 52px; height: 50px; border-radius: 8px; background: #faf8ff; border: 1px solid #eee9fa; display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding: 3px 2px 2px; user-select: none; }
.sc img { width: 24px; height: 24px; image-rendering: pixelated; }
.sc.off img { filter: grayscale(1); opacity: .45; }
.sc.chg { border-color: #7aa6f0; background: #f2f7ff; }
.sc .sl { display: flex; align-items: center; justify-content: space-between; width: 100%; }
.sc .lv { font-size: 10px; font-weight: 800; color: var(--ink); }
.pm.xs { width: 14px; height: 14px; border-radius: 7px; font-size: 10px; line-height: 12px; padding: 0; }
.gh { font-weight: 800; color: #4b5aa6; margin-top: 4px; }
.it { display: flex; align-items: center; gap: 6px; padding: 3px 6px; border-radius: 9px; background: #faf8ff; border: 1px solid #eee9fa; }
.it img { width: 24px; height: 24px; flex: none; image-rendering: pixelated; }
.it .nm2 { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 700; }
.it .hint { flex: none; width: 110px; text-align: right; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pm.sm { height: 22px; width: 76px; padding: 0; font-size: 11px; flex: none; }
.need { color: var(--bad); font-weight: 700; font-size: 11px; white-space: nowrap; }
.empty { text-align: center; padding: 30px 10px; color: var(--soft); }
.sub .tab { padding: 0 4px; min-width: 0; overflow: hidden; white-space: nowrap; }
.mode { display: grid; grid-template-columns: auto repeat(5, minmax(0, 1fr)); gap: 4px; align-items: center; flex: none; height: 24px; padding: 0 2px; }
/* 0.3.15 (Sensei): no scrollbars anywhere in the window (the mouse wheel still scrolls); Rest / Depart after + New */
* { scrollbar-width: none; } *::-webkit-scrollbar { width: 0; height: 0; display: none; }
.skgrid { scrollbar-width: thin; scrollbar-color: #cfc8ee transparent; }   /* 0.3.18 (Sensei): a thin bar on the skill tree only */
.tabs .btn { height: 26px; padding: 0 10px; font-size: 12px; flex: none; }
.btn.bad, .btn.bad:disabled { color: #fff; }
.mode .ml { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: var(--soft); } .mode .ml b { color: #4b5aa6; } .mode .bad { color: var(--bad); }
.mode .tab { height: 24px; padding: 0 1px; min-width: 0; font-size: 10.5px; overflow: hidden; white-space: nowrap; }
.stg { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 10px; flex: none; }
.str { display: flex; align-items: center; height: 24px; padding: 0 8px; border-radius: 8px; background: #faf8ff; border: 1px solid #eee9fa; min-width: 0; }
.str .k { width: 92px; flex: none; color: var(--soft); font-weight: 700; white-space: nowrap; overflow: hidden; }
.str .v { flex: 1; min-width: 0; text-align: right; font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.str .dim { color: #c4bfd8; font-weight: 400; }
.info .nm { display: flex; align-items: center; gap: 6px; height: 26px; flex: none; }
.info .nm .nmt { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.info .nm .tab.lk { font-size: 12px; font-weight: 700; padding: 0 12px; }
.paths { display: grid; grid-template-columns: repeat(10, 36px); grid-auto-rows: 36px; gap: 4px; flex: none; padding: 4px; border-radius: 9px; background: #faf8ff; border: 1px solid #eee9fa; width: max-content; }
.pa { width: 36px; height: 36px; padding: 0; border-radius: 7px; border: 1px solid #e4def6; background: #fff; display: flex; align-items: center; justify-content: center; }
.pa img { width: 28px; height: 28px; image-rendering: pixelated; pointer-events: none; }
.pa.on { border-color: #7aa6f0; background: linear-gradient(#eef3ff, #dfe8fd); box-shadow: 0 0 0 1px #7aa6f0; }
.pa:disabled img { filter: grayscale(1); opacity: .35; }
.pa:not(:disabled):hover { border-color: #7aa6f0; }
.slots { display: grid; grid-template-columns: repeat(10, 36px); grid-auto-rows: 36px; gap: 4px; flex: none; padding: 4px; border-radius: 9px; background: #faf8ff; border: 1px solid #eee9fa; width: max-content; }
.slots .ib { width: 36px; height: 36px; }
.ib.free { background: transparent; border-style: dashed; border-color: #e4def6; }
.ib.free:hover { border-color: #e4def6; background: transparent; }
.ib .am { position: absolute; right: 2px; bottom: 0; font-size: 10px; font-weight: 800; color: #4b5aa6; text-shadow: 0 0 2px #fff, 0 0 2px #fff; }
.gh .cnt { float: right; font-weight: 700; color: var(--soft); font-size: 11px; }
.gh .cnt.full { color: var(--bad); }
.wbar { display: flex; align-items: center; gap: 6px; font-size: 11px; color: var(--soft); flex: none; height: 16px; }
.wbar .b { flex: 1; height: 8px; border-radius: 4px; background: #ece8fb; overflow: hidden; } .wbar .b i { display: block; height: 100%; background: linear-gradient(90deg, #8fdcb8, #a3b6f3); }
.wbar .b i.hi { background: linear-gradient(90deg, #f3a6b6, #d4617a); }
.wbar .wv { width: 120px; text-align: right; flex: none; }
.amt { width: 62px; height: 26px; padding: 0 6px; border-radius: 13px; border: 1px solid #d8d3ee; background: #fff; color: var(--ink); outline: none; text-align: center; font-weight: 700; }
.jt.jx { width: 42px; font-size: 11px; font-weight: 800; color: #6b6888; justify-content: center; padding: 0; }
.jt.jx.on { color: #4b5aa6; }
.ul { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 2px; overflow-y: auto; overflow-x: hidden; }
.ur { height: 26px; flex: none; display: flex; align-items: center; gap: 3px; border-radius: 6px; background: #fff; border: 1px solid #ebe6f8; padding: 0 3px; font-size: 11px; user-select: none; }
.ur.off { opacity: .45; }
.ur img { width: 22px; height: 22px; image-rendering: pixelated; flex: none; }
.ur .un { width: 14px; flex: none; text-align: right; color: var(--soft); font-weight: 800; }
.ur .unm { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ur .ulv { width: 34px; flex: none; text-align: center; font-weight: 800; color: #4b5aa6; font-size: 10px; white-space: nowrap; }
.uf { display: flex; align-items: center; gap: 8px; }
.uf .hint { flex: 1; }
.thr { display: inline-flex; align-items: center; gap: 3px; font-size: 11px; font-weight: 700; color: var(--ink); white-space: nowrap; }
.thr b { min-width: 26px; text-align: center; }
.thrs { float: right; display: inline-flex; gap: 10px; margin-right: 10px; }
.btn.sm { height: 24px; padding: 0 12px; font-size: 11px; }
.btn.rs { width: 92px; padding: 0; flex: none; }   /* 0.3.44: Reset Stats / Reset Skill keep their place as Confirm */
.jt.miss .jp { color: var(--bad); font-weight: 800; }
@container style(--ro-game-cursor: on) { * { cursor: none !important; } }
`;

export default function init(parameters, api) {
    if (api?.version !== 1) throw new Error('Servant needs client API 1');
    const here = file => new URL(file, import.meta.url).href;

    // 0.3.22: the app keeps a window's size from when it was last dragged (preferences by id) over the size given here,
    // so the height never changed since 0.3.9; the id carries the size, a new size starts clean (position resets once)
    const WIN_W = 470, WIN_H = 664;
    const win = api.ui.window({ id: `servant-${WIN_W}x${WIN_H}`, title: 'My Servant', width: WIN_W, height: WIN_H, resizable: false });
    const body = win.body;
    body.style.padding = '0';
    const frame = body.getRootNode();
    if (frame !== document && frame.append) {
        const style = document.createElement('style');
        style.textContent = FRAME_STYLE;
        frame.append(style);
    }
    body.innerHTML = `<style>${STYLE}</style><div class="root"></div>`;
    const root = body.querySelector('.root');

    let inGame = false;
    let rsAsk = null;    // { cid, k: 'st'|'sk', at }: 0.3.18 Reset Stats / Reset Skill pressed once: Confirm for 5 s
    let departAsk = null;   // { cid, at }: 0.3.11 Depart pressed: Cancel 5 s, Confirm 5 s
    let home = [];          // Servants at home: { cid, name, job, blv, jlv, sex, hair, hc, cc, home: true }
    let party = 2;          // 0 no party, 1 in a party you don't lead, 2 you lead one
    let canRoam = 0;        // 0.3.7: Settings -> Population -> Companion roaming is on
    let talk = { lang: 0, fq: 0 };   // 0.3.30: Persona language (0 EN, 1 TH) and how often (srv_pfq), for all Servants
    let looks = { h: [0, 23], hc: [0, 8], cc: [0, 4] };   // min / max from the server
    let list = [];          // Servants: { cid, name, job, blv, jlv, bexp, jexp, sex, hair, hc, cc, free, st[6], max[6] }
    let tab = 'new';        // a cid, or 'new'
    let sub = 'stats';      // stats | look | gear
    let gear = null;        // { cid, worn: [], bag: [], mine: [] } from the server
    let edit = null;        // { cid, st[6] } while the stats are being changed
    let lookEdit = null;    // { cid, hair, hc, cc }
    let make = { path: 4252, job: 1, sex: 1, name: '', hair: 1, hc: 0, lv1: true, persona: 0 };   // clothes colour: Look tab, after
    let items = null;       // { cid, room: {w, cap, eq, po, am, inv}, po: [], am: [], mine: [] } (Items tab)
    let stat = null;        // { cid, v: [numbers] } (Status tab), or { cid, err: true }
    let amount = '';        // Items tab: how many to move (empty = the whole stack)
    let xp = { mode: 0, gap: 0 };   // 0.3.45: EXP, all Servants: 0 Servant splits it, 1 the game's party share; gap: levels too far apart for it
    let resetAsk = null;
    let rbAsk = null;
    const skTop = () => { for (const k of [...scrolls.keys()]) if (k.startsWith('skgrid:')) scrolls.delete(k); };   // 0.3.18: the tree opens at its top
    const scrolls = new Map();   // data-scroll key -> scrollTop, kept as you scroll (a click re-draws the window)       // { cid, until }: Rebirth asks once more    // { cid, until }: skill Reset (100,000z) asks once more
    let busy = false, msg = '', msgKind = '';

    const say = (t, kind = '') => { msg = t; msgKind = kind; const m = root.querySelector('.foot .msg'); if (m) { m.textContent = t; m.className = 'msg ' + kind; } };
    // 0.3.33: while you talk to an NPC the server takes no @ command (conf/battle/gm.conf atcommand_disable_npc: yes ->
    // atcommand.cpp is_atcommand returns false while sd->npc_id is set) and sends the line out as PUBLIC chat
    // ("Name : @servant 653 vit"). GM ids don't see it (command_enable). So nothing is sent while the game's NPC talk
    // box, choice menu or input box (roBrowser NpcBox / NpcMenu / InputBox) is up, nor for 1.5 s after the last closes.
    const npcWins = new Set();
    let npcLast = 0;
    const npcWin = c => { const r = c?.root; if (!r) return null; if (/^(NpcBox|NpcMenu|inputbox)$/.test(r.id || '')) return r; try { return r.querySelector?.('#NpcBox, #NpcMenu, #inputbox') || null; } catch { return null; } };
    api.on('ui:append', c => { const w = npcWin(c); if (w) { npcWins.add(w); npcLast = Date.now(); } }, { replay: true });
    api.on('ui:remove', c => { const w = npcWin(c); if (w && npcWins.delete(w)) npcLast = Date.now(); });
    function npcTalk() {
        for (const w of npcWins) {
            if (!w.isConnected) { npcWins.delete(w); continue; }
            if (w.getClientRects().length) { npcLast = Date.now(); return true; }   // shown
        }
        return Date.now() - npcLast < 1500;
    }
    async function ask(text) {
        if (npcTalk()) return { ok: false, rest: 'You are talking to an NPC: try again when the talk is over.' };
        const r = String(await api.server.request('servant', text, { timeout: 8000 }) ?? '');
        const i = r.indexOf('|');
        return { ok: r.slice(0, i < 0 ? r.length : i) === 'ok', rest: i < 0 ? '' : r.slice(i + 1) };
    }

    async function load() {
        try {
            const r = await ask('list');
            if (!r.ok) return;
            const [lk = '', ent = '', hm = ''] = r.rest.split('|');
            home = hm.split(';').filter(Boolean).map(e => {
                const f = e.split(','), n = f.map(Number);
                return { cid: n[0], name: f[1], job: n[2], blv: n[3], jlv: n[4], sex: n[5], hair: n[6], hc: n[7], cc: n[8], path: n[9] || 0, persona: n[10] || 0, home: true };
            }).filter(h => Number.isFinite(h.cid));
            const l = lk.split(',').map(Number);
            if (l.length >= 6 && l.every(Number.isFinite)) looks = { h: [l[0], l[1]], hc: [l[2], l[3]], cc: [l[4], l[5]] };
            party = l.length >= 7 ? l[6] : 2;
            canRoam = l.length >= 8 ? l[7] : 0;
            if (l.length >= 10) talk = { lang: l[8] || 0, fq: l[9] || 0 };
            if (l.length >= 12) xp = { mode: l[10] || 0, gap: l[11] || 0 };
            list = ent.split(';').filter(Boolean).map(e => {
                const f = e.split(',');
                const n = f.map(Number);
                return { cid: n[0], name: f[1], job: n[2], blv: n[3], jlv: n[4], bexp: n[5], jexp: n[6], sex: n[7], hair: n[8], hc: n[9], cc: n[10], free: n[11], st: n.slice(12, 18), max: n.slice(18, 24),
                    tr: n.length >= 37 ? n.slice(24, 30) : [0, 0, 0, 0, 0, 0], tmax: n.length >= 37 ? n.slice(30, 36) : [0, 0, 0, 0, 0, 0], tfree: n.length >= 37 ? n[36] : 0, path: n[37] || 0, mode: n[38] || 0, vit: n.length >= 45 ? n.slice(39, 45) : null, persona: n[45] || 0,
                    hl: n[46] || 70, dh: n[47] || 40, ds: n[48] || 20, so: n[49] || 0, bd: n.length >= 51 ? n[50] : 1,
                    nt: n[51] || 0, fm: n[52] || 0, fh: n[53] || 0 };   // 0.3.44 nt: no buffs in town   // 0.3.46 fly away: fm MVP near, fh own HP below % (0 off)   // 0.3.39 bd: Best damage   // 0.3.37 so: Skills only   // 0.3.35 marks: heal %, potion HP % / SP %
            }).filter(s => Number.isFinite(s.cid));
            for (const x of list) { const js = jobSeen.get(x.cid); if (!js) jobSeen.set(x.cid, { job: x.job, at: 0, re: true }); else if (js.job !== x.job) jobSeen.set(x.cid, { job: x.job, at: Date.now(), re: false }); }   // 0.3.25
            if (tab !== 'new' && !list.some(s => s.cid === tab) && !home.some(h => h.cid === tab)) tab = list[0]?.cid ?? 'new';
        } catch { say('The server did not answer.', 'err'); }
    }

    // ---- character preview (the app's character-select drawing), when this app has it ---------------------------------
    // One canvas for the window's whole life (a new drawing context on every refresh would pile up); each render puts it back.
    const pvCanvas = document.createElement('canvas');
    pvCanvas.className = 'pv'; pvCanvas.width = 120; pvCanvas.height = 150;
    let stage = null, actor = null, noStage = false;
    function mountPreview(look) {
        const slot = root.querySelector('.pvslot');
        if (!slot) return;
        slot.replaceWith(pvCanvas);
        if (noStage) { pvCanvas.style.visibility = 'hidden'; return; }
        try {
            if (!stage) {
                if (!api.screens?.stage) throw new Error('no stage');
                stage = api.screens.stage(pvCanvas, { scale: 1 });
            }
            if (!actor) actor = stage.add(look, { x: 0.5, y: 0.88, direction: 0, action: 'idle' });
            else actor.set(look);
        } catch { noStage = true; pvCanvas.style.visibility = 'hidden'; }
    }

    const sel = () => list.find(s => s.cid === tab);
    const pathName = id => PATH.get(id)?.[1] || '';
    // the 20 path icons; ok(id) says which can be picked
    const pathGrid = (cur, ok = () => true) => `<div class="paths">${PATHS.map(([id, n, ic]) => `<button class="pa${id === cur ? ' on' : ''}" data-act="path" data-v="${id}" title="${esc(n)}${MALE_ONLY.has(id) ? ' ♂' : FEMALE_ONLY.has(id) ? ' ♀' : ''}"${ok(id) ? '' : ' disabled'}><img src="${esc(here(`./assets/job/${ic}.png`))}" alt=""></button>`).join('')}</div>`;
    const picker = (key, v, [lo, hi]) => `<span class="pick"><button class="pm" data-act="pk" data-k="${key}" data-d="-1" style="width:26px">◀</button><span class="v">${v}</span><button class="pm" data-act="pk" data-k="${key}" data-d="1" style="width:26px">▶</button><span class="hint">${lo}–${hi}</span></span>`;

    // 0.3.11 (Sensei): Rest and Depart (0.3.15: in the top row, after + New). Depart: Cancel for 5 s, then Confirm for 5 s, then back.
    const departStep = s => { if (!departAsk || departAsk.cid !== s.cid) return 0; const a = Date.now() - departAsk.at; return a < 5000 ? 1 : a < 10000 ? 2 : 0; };
    const restDepart = s => {
        const st = departStep(s);
        return `<button class="btn" data-act="rest"${busy ? ' disabled' : ''} title="Send it home; everything it has is kept">Rest</button>`
            + `<button class="btn bad${st === 2 ? ' sure' : ''}" data-act="depart"${busy ? ' disabled' : ''} title="Delete it for good; what it wears and carries comes to your bag">${st === 1 ? 'Cancel' : st === 2 ? 'Confirm' : 'Depart'}</button>`;
    };
    // 0.3.30 Persona rows. personaRow: pick one (cur = picked; act 'persona' with data-v). talkRow: language + how often, all Servants.
    const personaRow = (cur, act) => `<div class="row"><label class="l">Persona</label><span class="seg pe">${PERSONAS.map(([id, n, tip]) => `<button data-act="${act}" data-v="${id}" class="${cur === id ? 'on' : ''}" title="${esc(tip)}"${busy ? ' disabled' : ''}>${esc(n)}</button>`).join('')}</span></div>`;
    const talkRow = () => `<div class="row"><label class="l">Talk</label><span class="seg pe"><button data-act="tlang" title="Language of every Servant's lines: click to switch"${busy ? ' disabled' : ''}>${talk.lang ? 'ไทย' : 'English'}</button>${TALK_FQ.map(([v, n]) => `<button data-act="tfq" data-v="${v}" class="${talk.fq === v ? 'on' : ''}" title="How often your Servants talk (all of them)"${busy ? ' disabled' : ''}>${n}</button>`).join('')}</span></div>`;
    // 0.3.45: EXP mode and the HP panel, both for all Servants (Look page, under Talk)
    const xpRow = () => `<div class="row"><label class="l"${xp.mode && xp.gap ? ' style="color:var(--bad)"' : ''}>${xp.mode && xp.gap ? 'EXP: off, gap' : 'EXP'}</label><span class="seg pe">${[[0, 'Even', 'Kill EXP is split evenly between you and your Servants, whatever their level'],
        [1, 'Party share', 'The game\'s own party share: everyone\'s own gear EXP bonus counts, and only while you and your Servants are within 15 levels of each other. Further apart, each keeps the EXP of its own kills']]
        .map(([v, n, tip]) => `<button data-act="xp" data-v="${v}" class="${xp.mode === v ? 'on' : ''}" title="${esc(tip)}"${busy ? ' disabled' : ''}>${n}</button>`).join('')}<button data-act="hud" class="${hud.on ? 'on' : ''}" title="A small panel on the screen with your Servants' HP and SP. Drag it where you like; click a Servant in it to open its page">HP panel</button></span></div>`;
    function render() {
        const tabs = list.map(s => `<button class="tab${tab === s.cid ? ' on' : ''}" data-act="tab" data-v="${s.cid}">${esc(s.name)}</button>`).join('')
            + home.map(h => `<button class="tab home${tab === h.cid ? ' on' : ''}" data-act="tab" data-v="${h.cid}" title="At home">${esc(h.name)}</button>`).join('')
            + `<button class="tab${tab === 'new' ? ' on' : ''}" data-act="tab" data-v="new" style="margin-left:auto">+ New</button>`;
        let card = '', foot = '', left = '';   // left: Rest / Summon and Depart, always in the same spot
        let modeRow = '<div class="mode"></div>';   // 0.3.9: the Mode row, last in the window (empty keeps the layout)
        const s = sel(), h = home.find(x => x.cid === tab);
        if (h && !s) {
            const why = party === 0 ? 'You need a party first: /organize <name>' : '';
            card = `<div class="top"><div class="pvslot"></div><div class="info">
                    <div class="nm">${esc(h.name)}</div>
                    <div class="jb">${esc(JOB_NAME.get(h.job) || 'Job ' + h.job)} · ${h.sex ? 'Male' : 'Female'}${h.path ? ` · Path: ${esc(pathName(h.path))}` : ''}</div>
                    <div class="barw"><span class="bl">Base Lv ${h.blv}</span></div>
                    <div class="barw"><span class="bl">Job Lv ${h.jlv}</span></div>
                    ${h.job === 0 ? `<div class="need" style="white-space:normal;margin-top:6px">The game can't bring back a Novice from home. Depart it (next to Summon), then make it again.</div>` : ''}
</div></div>`;
            // 0.3.30 (Sensei): Depart next to Summon for one at home
            const dst = departStep(h);
            left = `<button class="btn go" data-act="summon" data-v="${h.cid}"${busy || why ? ' disabled' : ''}>Summon</button>`
                + `<button class="btn bad${dst === 2 ? ' sure' : ''}" data-act="depart"${busy ? ' disabled' : ''} title="Delete it for good">${dst === 1 ? 'Cancel' : dst === 2 ? 'Confirm' : 'Depart'}</button>`;
            foot = why ? `<span class="need">${esc(why)}</span>` : '';
        } else if (tab === 'new' || !s) {
            if (!pathStarts(make.path).includes(make.job)) make.job = pathFirst(make.path);
            const fixed = MALE_ONLY.has(make.job) || MALE_ONLY.has(make.path) ? 1 : FEMALE_ONLY.has(make.job) || FEMALE_ONLY.has(make.path) ? 0 : -1;
            if (fixed >= 0) make.sex = fixed;
            const starts = pathStarts(make.path).map(id => `<option value="${id}"${id === make.job ? ' selected' : ''}>${esc(JOB_NAME.get(id))}</option>`).join('');
            card = `<div class="top"><div class="pvslot"></div><div class="info">
                    <div class="nm">New Servant</div>
                    <div class="jb">Path: <b>${esc(pathName(make.path))}</b></div>

</div></div>
                ${pathGrid(make.path)}
                <div class="row"><label class="l">Name</label><input class="txt" data-in="name" maxlength="23" value="${esc(make.name)}" placeholder="2-23 English letters"></div>
                <div class="row"><label class="l">Start as</label><select class="sel" data-in="job">${starts}</select></div>
                <div class="row"><label class="l">Gender</label><span class="seg"><button data-act="sex" data-v="1" class="${make.sex === 1 ? 'on' : ''}"${fixed === 0 ? ' disabled' : ''}>Male</button><button data-act="sex" data-v="0" class="${make.sex === 0 ? 'on' : ''}"${fixed === 1 ? ' disabled' : ''}>Female</button></span></div>
                ${personaRow(make.persona, 'mkpersona')}
                <div class="row"><label class="l">Hair style</label>${picker('hair', make.hair, looks.h)}</div>
                <div class="row"><label class="l">Hair colour</label>${picker('hc', make.hc, looks.hc)}</div>
                <div class="row"><label class="l">Level</label><label title="${make.job === 0 ? 'A Novice always starts at level 1 (the game makes a Novice a 1st job at base 10)' : ''}"><input type="checkbox" data-in="lv1"${make.lv1 || make.job === 0 ? ' checked' : ''}${make.job === 0 ? ' disabled' : ''}> Start at base / job level 1</label></div>`;
            const why = party === 0 ? 'You need a party first: /organize <name>' : party === 1 ? 'Only the party leader can create.' : '';
            foot = `${why ? `<span class="need">${esc(why)}</span>` : ''}<button class="btn go" data-act="create"${busy || why ? ' disabled' : ''}>Create</button>`;
        } else {
            const nb = Math.min(100, s.bexp / 10), nj = Math.min(100, s.jexp / 10);
            card = `<div class="top"><div class="pvslot"></div><div class="info">
                    <div class="nm"><span class="nmt">${esc(s.name)}</span>${s.job >= 7 && s.job <= 22 && s.blv >= 99 && s.jlv >= 50 ? `<button class="btn bad${rbAsk && rbAsk.cid === s.cid && rbAsk.until > Date.now() ? ' sure' : ''}" data-act="rebirth" style="height:26px;width:66px;flex:none;padding:0" title="High 1st job (High Swordsman, High Mage ...) at level 1/1, stats and skills start over: 1,275,000z"${busy ? ' disabled' : ''}>${rbAsk && rbAsk.cid === s.cid && rbAsk.until > Date.now() ? 'Sure?' : 'Rebirth'}</button>` : ''}<button class="tab lk${sub === 'look' ? ' on' : ''}" data-act="sub" data-v="look">Look</button><button class="tab lk" data-act="combat" title="Servant Combat: the skills it uses, the monsters it attacks, when it flies away">Combat</button></div>
                    <div class="jb" title="${s.path ? 'Path: ' + esc(pathName(s.path)) : 'No path: the game picks its branches at random (set one in Look)'}">${esc(JOB_NAME.get(s.job) || 'Job ' + s.job)} · ${s.sex ? 'Male' : 'Female'} · ${s.path ? `Path: ${esc(pathName(s.path))}` : 'No path'}</div>
                    <div class="barw"><span class="bl">Base Lv ${s.blv}</span><span class="b"><i style="width:${nb}%"></i></span><span class="bp">${nb.toFixed(1)}%</span></div>
                    <div class="barw"><span class="bl">Job Lv ${s.jlv}</span><span class="b"><i style="width:${nj}%"></i></span><span class="bp">${nj.toFixed(1)}%</span></div>

                    <div class="sub" style="margin-top:auto">${SUBS.map(([v, n]) => `<button class="tab${sub === v ? ' on' : ''}" data-act="sub" data-v="${v}">${n}</button>`).join('')}</div>
                </div></div>`;
            // 0.3.7: its mode (the lit button) and the buttons to change it; 0.3.9: at the bottom of the window
            const mName = (MODES.find(([id]) => id === s.mode) || MODES[1])[1];
            modeRow = `<div class="mode"><span class="ml">Mode: <b>${esc(mName)}</b>${s.mode === 2 && !canRoam ? ' <span class="bad" title="Companion roaming is off in Settings > Population: it follows you">(off)</span>' : ''}</span>${MODES.map(([id, n, tip]) => {
                const noRoam = id === 2 && !canRoam && s.mode !== 2;
                return `<button class="tab${s.mode === id ? ' on' : ''}" data-act="mode" data-v="${id}" title="${esc(noRoam ? 'Turn on Settings > Population > Companion roaming first' : tip)}"${busy || noRoam ? ' disabled' : ''}>${n}</button>`;
            }).join('')}</div>`;
            if (sub === 'stats') {
                if (!edit || edit.cid !== s.cid) edit = { cid: s.cid, st: s.st.slice(), tr: s.tr.slice() };
                // 0.3.6: + what gear, cards, buffs and passives add (the game's totals, from lua/servant_stats.lua)
                if ((!stat || stat.cid !== s.cid) && !busy) { busy = true; loadStatus(s.cid).then(() => { busy = false; render(); }); }
                const tot = stat && stat.cid === s.cid ? stat.tot : null;
                const bon = i => { const d = tot ? tot[i] - s.st[i] : 0; return `<span class="bon${d < 0 ? ' neg' : ''}" title="What gear, cards, buffs and skills add">${d ? (d > 0 ? '+' : '−') + Math.abs(d) : ''}</span>`; };
                const noLua = stat && stat.cid === s.cid && !stat.err && !stat.tot;
                const pool = s.free + s.st.reduce((a, v) => a + total(v), 0);
                const left = pool - edit.st.reduce((a, v) => a + total(v), 0);
                const rows = STATS.map((k, i) => {
                    const v = edit.st[i], mx = s.max[i] || 130, c = step(v);
                    return `<span class="k">${k}</span><span class="bar2"><i style="width:${Math.min(100, v / mx * 100)}%"></i></span>
                        <button class="pm" data-act="st" data-i="${i}" data-d="-1"${v <= 1 ? ' disabled' : ''}>−</button>
                        <input class="num${v !== s.st[i] ? ' chg' : ''}" data-in="st" data-i="${i}" value="${v}">${bon(i)}
                        <button class="pm" data-act="st" data-i="${i}" data-d="1"${v >= mx || c > left ? ' disabled' : ''}>+</button>
                        <button class="pm" data-act="st" data-i="${i}" data-d="10"${v >= mx || c > left ? ' disabled' : ''} title="+10 (as many as the points allow)">⇧</button>
                        <span class="cost" title="Points for the next one">${v >= mx ? 'max' : c}</span>`;
                }).join('');
                const hasTraits = true;   // 0.3.11 (Sensei): shown for every job; points only come with a 4th job
                const tpool = s.tfree + s.tr.reduce((a, v) => a + v, 0);
                const tleft = tpool - edit.tr.reduce((a, v) => a + v, 0);
                const trows = !hasTraits ? '' : TRAITS.map((k, i) => {
                    const v = edit.tr[i], mx = s.tmax[i] || 100;
                    return `<span class="k">${k}</span><span class="bar2"><i style="width:${Math.min(100, v / mx * 100)}%"></i></span>
                        <button class="pm" data-act="tr" data-i="${i}" data-d="-1"${v <= 0 ? ' disabled' : ''}>−</button>
                        <input class="num${v !== s.tr[i] ? ' chg' : ''}" data-in="tr" data-i="${i}" value="${v}"><span></span>
                        <button class="pm" data-act="tr" data-i="${i}" data-d="1"${v >= mx || tleft < 1 ? ' disabled' : ''}>+</button>
                        <button class="pm" data-act="tr" data-i="${i}" data-d="10"${v >= mx || tleft < 1 ? ' disabled' : ''} title="+10 (as many as the points allow)">⇧</button>
                        <span class="cost">${v >= mx ? 'max' : 1}</span>`;
                }).join('');
                const changed = edit.st.some((v, i) => v !== s.st[i]) || edit.tr.some((v, i) => v !== s.tr[i]);
                card += `<div class="grid"><span class="h"></span><span class="h"></span><span class="h"></span><span class="h" style="text-align:center">base</span><span class="h">bonus</span><span class="h"></span><span class="h"></span><span class="h" style="text-align:right">next</span>${rows}</div>
                    ${noLua ? '<div class="nolua">No totals from the game (lua/servant_stats.lua sent nothing): bonuses not shown.</div>' : ''}
                    <div class="pts"><span>Points left</span><span class="${left < 0 ? 'bad' : ''}">${left}</span></div>
                    ${hasTraits ? `<div class="grid">${trows}</div>
                    <div class="pts"><span>Trait points left</span><span class="${tleft < 0 ? 'bad' : ''}">${tleft}</span></div>` : ''}
`;
                foot = `<button class="btn" data-act="undo"${changed ? '' : ' disabled'}>Undo</button><button class="btn go" data-act="apply"${changed && left >= 0 && tleft >= 0 && !busy ? '' : ' disabled'}>Apply</button>`;
            } else if (sub === 'status') {
                card += statusHtml(s);
                // 0.3.18 (Sensei): Reset Stats / Reset Skill here instead of the items; 200,000 zeny each, Confirm within 5 s
                const ra = k => rsAsk && rsAsk.cid === s.cid && rsAsk.k === k && Date.now() - rsAsk.at < 5000;
                foot = `<button class="btn" data-act="sload"${busy ? ' disabled' : ''}>Refresh</button>`
                    + `<button class="btn rs${ra('st') ? ' bad sure' : ''}" data-act="rsreset" data-v="st"${busy ? ' disabled' : ''} title="All stats back to 1, traits to 0 (200,000 zeny)">${ra('st') ? 'Confirm' : 'Reset Stats'}</button>`
                    + `<button class="btn rs${ra('sk') ? ' bad sure' : ''}" data-act="rsreset" data-v="sk"${busy ? ' disabled' : ''} title="Every skill point back; Use lists emptied (200,000 zeny)">${ra('sk') ? 'Confirm' : 'Reset Skill'}</button>`;
            } else if (sub === 'skills') {
                card += skillsHtml(s);
                const ch = sk && sk.cid === s.cid && sk.edit && skChanged();
                const ok = ch && sk && skValid(sk.edit);
                foot = `<button class="btn" data-act="skundo"${ch ? '' : ' disabled'}>Undo</button><button class="btn go" data-act="skapply"${ok && !busy ? '' : ' disabled'}>Apply</button>`;
            } else if (sub === 'gear' || sub === 'shadow') {
                card += gearHtml(s, sub === 'shadow');
                foot = `<button class="btn" data-act="gload"${busy ? ' disabled' : ''}>Refresh</button>`;
            } else if (sub === 'items') {
                card += itemsHtml(s);
                foot = `<label class="hint" title="How many to move with a drag or double-click; empty = the whole stack">Amount</label><input class="amt" data-in="amt" value="${esc(amount)}" placeholder="all"><button class="btn" data-act="iload"${busy ? ' disabled' : ''}>Refresh</button>`;
            } else {
                if (!lookEdit || lookEdit.cid !== s.cid) lookEdit = { cid: s.cid, hair: s.hair, hc: s.hc, cc: s.cc };
                const changed = lookEdit.hair !== s.hair || lookEdit.hc !== s.hc || lookEdit.cc !== s.cc;
                card += `<div class="row"><label class="l">Hair style</label>${picker('hair', lookEdit.hair, looks.h)}</div>
                    <div class="row"><label class="l">Hair colour</label>${picker('hc', lookEdit.hc, looks.hc)}</div>
                    <div class="row"><label class="l">Clothes colour</label>${picker('cc', lookEdit.cc, looks.cc)}</div>

                    ${s.persona ? `<div class="row"><label class="l">Persona</label><b title="${esc((PERSONAS.find(([id]) => id === s.persona) || [])[2] || '')}">${esc(P_NAME.get(s.persona) || '')}</b></div>` : `${personaRow(0, 'persona')}<div class="need" style="margin:-2px 0 4px;white-space:normal">Made before Personas: pick one. It can't be changed later.</div>`}
                    ${talkRow()}
                    ${xpRow()}
                    <div class="gh">Path: ${s.path ? esc(pathName(s.path)) : 'none (the game picks its branches at random)'}</div>
                    ${pathGrid(s.path, id => (PATH.get(id)[3]).includes(s.job))}
`;
                foot = `<button class="btn" data-act="lundo"${changed ? '' : ' disabled'}>Undo</button><button class="btn go" data-act="lapply"${changed && !busy ? '' : ' disabled'}>Apply</button>`;
            }
        }
        if (!list.length && !home.length && tab !== 'new') tab = 'new';
        for (const e of root.querySelectorAll('[data-scroll]')) scrolls.set(e.dataset.scroll, [e.scrollTop, e.scrollLeft]);
        const rd = s && tab !== 'new' ? restDepart(s) : '';   // 0.3.15: Rest / Depart at the right end of the top row
        root.innerHTML = `<div class="tabs">${tabs}${rd}</div><div class="card${s && tab !== 'new' && sub === 'skills' ? ' fill' : ''}" data-scroll="card:${tab}:${sub}">${card}</div><div class="foot"><span class="lf">${left}</span><span class="msg ${msgKind}">${esc(msg)}</span>${foot}</div>${modeRow}`;
        // scroll positions back (now, and once more after the browser has laid the new content out)
        const back = () => { for (const e of root.querySelectorAll('[data-scroll]')) { const t = scrolls.get(e.dataset.scroll); if (t) { if (e.scrollTop !== t[0]) e.scrollTop = t[0]; if (e.scrollLeft !== t[1]) e.scrollLeft = t[1]; } } };
        setTimeout(back, 0);
        back(); requestAnimationFrame(back);
        mountPreview(currentLook());
        for (const img of root.querySelectorAll('img[data-icon]')) api.items.icon(+img.dataset.icon).then(u => { if (u) img.src = u; }).catch(() => {});
        for (const img of root.querySelectorAll('img[data-sk]')) skIcon(+img.dataset.sk).then(u => { if (u && img.isConnected) img.src = u; });
    }

    // ---- gear ------------------------------------------------------------------------------------------------------------
    // entries from the server: idx:id:refine:card1:card2:card3:card4:grade:pos
    // sorted like inventory-sort / new-sell-ui: by kind (weapon, armor, shadow gear), then item ID
const GKIND = { 5: 10, 4: 11, 12: 12 };
const byKind = (a, b) => ((GKIND[a.type] ?? 50) - (GKIND[b.type] ?? 50)) || (a.id - b.id) || (a.idx - b.idx);
const parseGear = t => (t || '').split(';').filter(Boolean).map(e => { const n = e.split(':').map(Number); return { idx: n[0], id: n[1], ref: n[2], cards: n.slice(3, 7), grade: n[7], pos: n[8], type: n[9] }; }).sort(byKind);
    const itemName = g => {
        const base = api.items?.get?.(g.id)?.name || `#${g.id}`;
        const special = [254, 255, -256, 65280].includes(g.cards[0]);   // forged / named: those fields hold no cards
        const cards = special ? 0 : g.cards.filter(c => c > 0).length;
        return `${g.ref ? '+' + g.ref + ' ' : ''}${base}${cards ? ` [${cards}]` : ''}`;
    };
    const slotName = pos => {
        const out = [];
        for (const [bit, n] of SLOTS) if (pos & bit) out.push(n);
        return out.join(' / ') || '—';
    };
    // L_Room: "weight,limit,equipment in its bag,potion stacks,ammo stacks" (weights x10){,companion inventory on}
    const parseRoom = t => { const n = String(t || '').split(',').map(Number); return { w: n[0] || 0, cap: n[1] || 0, eq: n[2] || 0, po: n[3] || 0, am: n[4] || 0, inv: n.length > 5 ? n[5] : 1 }; };
    const wbar = r => { const pc = r.cap ? Math.min(100, r.w / r.cap * 100) : 0; return `<div class="wbar"><span>Weight</span><span class="b"><i class="${pc >= 90 ? 'hi' : ''}" style="width:${pc}%"></i></span><span class="wv" title="2000 + 30 per point of STR">${Math.floor(r.w / 10)} / ${Math.floor(r.cap / 10)}</span></div>`; };
    const cnt = (n, max) => `<span class="cnt${n >= max ? ' full' : ''}">${n} / ${max}</span>`;
    // 0.3.35 marks (Sensei / tester): label < − v% +   (k: hl heal skills, dh potion HP, ds potion SP)
    const THR = { hl: [10, 95], dh: [40, 95], ds: [20, 95] };
    const thrHtml = (s, k, label, tip, busy_ = busy) => `<span class="thr" title="${tip}">${label} &lt; <button class="pm xs" data-act="thr" data-v="${k}" data-d="-5"${s[k] > THR[k][0] && !busy_ ? '' : ' disabled'}>−</button><b>${s[k]}%</b><button class="pm xs" data-act="thr" data-v="${k}" data-d="5"${s[k] < THR[k][1] && !busy_ ? '' : ' disabled'}>+</button></span>`;
    // a fixed row of slots: the boxes, then empty ones up to the count
    const slotsHtml = (boxes, max, drop) => `<div class="slots" data-drop="${drop}">${boxes.join('')}${'<div class="ib free"></div>'.repeat(Math.max(0, max - boxes.length))}</div>`;
    async function loadGear(cid) {
        try {
            const r = await ask(`gear ${cid}`);
            if (!r.ok) { say(r.rest, 'err'); return; }
            const [w, b, m, rm] = r.rest.split('|');
            gear = { cid, worn: parseGear(w), bag: parseGear(b), mine: parseGear(m), room: parseRoom(rm) };
        } catch { say('The server did not answer.', 'err'); }
    }
    // Like the game's Equip window: worn pieces in two columns, your equipment underneath.
    // Double-click a worn piece: back to your bag. Double-click one of yours: put on. Right-click: what it is.
    // 0.3.5 (Sensei): Lower <-> Middle and Acc L <-> Acc R swapped
    const LEFT = [[256, 'Upper'], [1, 'Lower'], [2, 'Weapon'], [4, 'Garment'], [8, 'Acc R']];
    const RIGHT = [[512, 'Middle'], [16, 'Armor'], [32, 'Shield'], [64, 'Shoes'], [128, 'Acc L']];
    const MAIN = 1 | 2 | 4 | 8 | 16 | 32 | 64 | 128 | 256 | 512;
    // Shadow tab: costume and shadow gear
    // 0.3.5 (Sensei), rows left / right: Costume upper / Costume middle, Costume lower / Shadow armor,
    // Shadow weapon / Shadow shield, Costume garment / Shadow shoes, Shadow acc R / Shadow acc L
    const SLEFT = [[1024, 'Costume upper'], [4096, 'Costume lower'], [131072, 'Shadow weapon'], [8192, 'Costume garment'], [1048576, 'Shadow acc R']];
    const SRIGHT = [[2048, 'Costume middle'], [65536, 'Shadow armor'], [262144, 'Shadow shield'], [524288, 'Shadow shoes'], [2097152, 'Shadow acc L']];
    const SHADOW = 1024 | 2048 | 4096 | 8192 | 65536 | 131072 | 262144 | 524288 | 1048576 | 2097152;
    function gearHtml(s, shadow = false) {
        if (!gear || gear.cid !== s.cid) { if (!busy) { busy = true; loadGear(s.cid).then(() => { busy = false; render(); }); } return '<div class="empty">Loading…</div>'; }
        const cell = ([bit, label], side) => {
            const g = gear.worn.find(w => w.pos & bit);
            const inner = g
                ? `<img data-icon="${g.id}" alt=""><span class="en" title="${esc(itemName(g))}">${esc(itemName(g))}</span>`
                : `<span class="eimg"></span><span class="en off">${label}</span>`;
            return `<div class="eq ${side}${g ? ' has' : ''}" data-drop="slot" data-pos="${bit}"${g ? ` data-dbl="off" data-v="${g.idx}" data-info="w${g.idx}" data-src="w" draggable="true"` : ''}>${inner}</div>`;
        };
        // one icon per piece, like the game's Inventory window; the name is in the tooltip and in right-click info
        const box = (g, act, key, tag) => `<div class="ib${tag ? ' worn' : ''}" data-dbl="${act}" data-v="${g.idx}" data-info="${key}${g.idx}" data-src="${key}" draggable="true" title="${esc(itemName(g) + (tag ? ` (${tag})` : ''))}"><img data-icon="${g.id}" alt="">${g.ref ? `<span class="rf">+${g.ref}</span>` : ''}</div>`;
        const rm = gear.room, L = shadow ? SLEFT : LEFT, R = shadow ? SRIGHT : RIGHT, mask = shadow ? SHADOW : MAIN;
        const mine = gear.mine.filter(g => g.pos & mask);
        return `<div class="eqgrid"><div class="col">${L.map(x => cell(x, 'l')).join('')}</div><div class="col">${R.map(x => cell(x, 'r')).join('')}</div></div>
            ${wbar(rm)}
            <div class="gh">${esc(s.name)}'s bag ${cnt(gear.bag.length, 20)}</div>
            ${slotsHtml(gear.bag.map(g => box(g, 'wearbag', 'b')), 20, 'bag')}
            <div class="gh">Your equipment</div>
            <div class="igrid" data-drop="mine" data-scroll="glist:${s.cid}:${shadow ? 's' : 'g'}">${mine.length ? mine.map(g => box(g, 'wear', 'm')).join('') : `<div class="hint">No ${shadow ? 'costume or shadow gear' : 'equipment'} in your bag.</div>`}</div>
`;
    }
    // ---- status (the game's Status window, for a Servant) ----------------------------------------------------------------
    // server "status": see the header of npc/servant.txt (op status)
    async function loadStatus(cid) {
        try {
            const r = await ask(`status ${cid}`);
            if (!r.ok) { say(r.rest, 'err'); stat = { cid, err: true }; return; }
            const [main, tt] = r.rest.split('|');
            const tv = (tt || '').split(',').map(Number);
            stat = { cid, v: main.split(',').map(Number), tot: tv.length >= 17 && tv.every(Number.isFinite) ? tv : null };
        } catch { say('The server did not answer.', 'err'); stat = { cid, err: true }; }
    }
    function statusHtml(s) {
        if (!stat || stat.cid !== s.cid) { if (!busy) { busy = true; loadStatus(s.cid).then(() => { busy = false; render(); }); } return '<div class="empty">Loading…</div>'; }
        if (stat.err || stat.v.length < 46) return '<div class="empty">No status (press Refresh).</div>';
        const [maxhp, hp, maxsp, sp, maxap, ap, def, def2, mdef, mdef2, hit, flee, flee2, crit, aspd,
            patk, smatk, res, mres, hplus, crate, eatk, ematk, vcast, fcast, delay, aspdr, atkr, matkr, critr, longr, shortr, w, cap] = stat.v;
        const hands = [0, 1].map(h => { const o = 34 + h * 6, n = stat.v.slice(o, o + 6); return { id: n[0], ref: n[1], atk: n[2], matk: n[3], wlv: n[4], type: n[5] }; }).filter(x => x.id > 0);
        // ATK / MATK: the game's sums (status_base_atk, status_base_matk_min, refine bonus) from its own stats;
        // stats added by gear or buffs aren't readable by script, so those parts are missing
        const [str, , , int, dex, luk] = s.st, [pow, , , spl] = s.tr, lv = s.blv;
        const rng = hands.length && DEX_WEAPONS.has(hands[0].type);
        const ds = rng ? dex : str, dd = rng ? str : dex;
        const batk = Math.floor((ds * 10 + Math.floor(dd * 10 / 5) + Math.floor(luk * 10 / 3) + Math.floor(lv * 10 / 4)) / 10) + 5 * pow;
        const watk = hands.reduce((a, x) => a + x.atk + refineW(x.wlv, x.ref), 0) + eatk;
        const bmatk = int + Math.floor(int / 2) + Math.floor(dex / 5) + Math.floor(luk / 3) + Math.floor(lv / 4) + 5 * spl;
        const bow = hands.length && hands[0].type === 11;
        const wmatk = hands.reduce((a, x) => a + x.matk + (bow ? 0 : refineW(x.wlv, x.ref)), 0) + ematk;
        let tipAM = 'From its own stats, weapon, refine and equipment ATK/MATK; stats added by gear, buffs and grade are not counted';
        let atkTxt = `${batk} + ${watk}`, matkTxt = `${bmatk} + ${wmatk}`;
        const t = stat.tot;   // 0.3.6: the game's own (lua/servant_stats.lua): str..luk, batk, atk, matk_min, matk_max, ...
        if (t) {
            tipAM = 'The game\'s own numbers (gear, cards, buffs and skills counted)';
            atkTxt = `${t[6]} + ${t[7]}`;
            matkTxt = t[8] === t[9] ? `${t[8]}` : `${t[8]} ~ ${t[9]}`;
        }
        const row = (k, v, t = '') => `<div class="str"${t ? ` title="${esc(t)}"` : ''}><span class="k">${k}</span><span class="v">${v}</span></div>`;
        const fsec = ms => ms ? `${ms > 0 ? '+' : '−'}${+(Math.abs(ms) / 1000).toFixed(2)}s` : '<span class="dim">0s</span>';   // 0.3.11
        const pc = (v, plus = '+') => v ? `${v > 0 ? plus : (plus === '+' ? '−' : '+')}${Math.abs(v)}%` : '<span class="dim">0%</span>';
        return `<div class="gh">Status</div>
            <div class="stg">
                ${row('ATK', atkTxt, tipAM)}${row('DEF', `${def2} + ${def}`)}
                ${row('MATK', matkTxt, tipAM)}${row('MDEF', `${mdef2} + ${mdef}`)}
                ${row('HIT', hit)}${row('FLEE', `${flee} + ${Math.floor(flee2 / 10)}`)}
                ${row('CRIT', crit)}${row('ASPD', aspd)}
                ${row('P.ATK', patk)}${row('RES', res)}
                ${row('S.MATK', smatk)}${row('MRES', mres)}
                ${row('H.PLUS', hplus)}${row('C.RATE', crate)}
            </div>
            ${t ? '' : '<div class="nolua">No totals from the game (lua/servant_stats.lua sent nothing): ATK / MATK worked out by the window.</div>'}
            <div class="gh">HP / SP / AP</div>
            <div class="stg">
                ${row('HP', `${hp} / ${maxhp}`)}${row('SP', `${sp} / ${maxsp}`)}
                ${row('AP', `${ap} / ${maxap}`)}${row('Weight', `${Math.floor(w / 10)} / ${Math.floor(cap / 10)}`)}
            </div>
            <div class="gh">From gear and skills</div>
            <div class="stg">
                ${row('Variable cast', pc(vcast, '−'), 'Variable cast time (equipment, cards, buffs). DEX/INT reduce it as well')}${row('Fixed cast', pc(-fcast, '−'))}
                ${row('After-cast delay', pc(delay, '−'))}${row('Fixed cast sec', fsec(stat.v[46] || 0), 'Fixed cast time added or taken off, in seconds')}
                ${row('ATK', pc(atkr))}${row('MATK', pc(matkr - 100))}
                ${row('Crit damage', pc(critr))}${row('Ranged damage', pc(longr))}
                ${row('Melee damage', pc(shortr))}${row('ASPD', pc(aspdr))}
            </div>
`;
    }
    // ---- items (potions, ammo) -------------------------------------------------------------------------------------------
    async function loadItems(cid) {
        try {
            const r = await ask(`items ${cid}`);
            if (!r.ok) { say(r.rest, 'err'); return; }
            const [rm, po, am, mi, ge] = r.rest.split('|');
            const pe = t => (t || '').split(';').filter(Boolean).map(e => { const n = e.split(':').map(Number); return { idx: n[0], id: n[1], amount: n[2], worn: n[3], type: n.length > 4 ? n[4] : -1, ref: 0, cards: [0, 0, 0, 0], grade: 0, pos: 0 }; })
                .filter(g => Number.isFinite(g.idx)).sort((a, b) => (a.type - b.type) || (a.id - b.id) || (a.idx - b.idx));
            items = { cid, room: parseRoom(rm), po: pe(po), am: pe(am), mine: pe(mi), ge: pe(ge) };   // 0.3.49 ge: what skills use up
        } catch { say('The server did not answer.', 'err'); }
    }
    function itemsHtml(s) {
        if (!items || items.cid !== s.cid) { if (!busy) { busy = true; loadItems(s.cid).then(() => { busy = false; render(); }); } return '<div class="empty">Loading…</div>'; }
        const nm = g => api.items?.get?.(g.id)?.name || `#${g.id}`;
        const box = (g, act, key) => `<div class="ib${g.worn ? ' worn' : ''}" data-dbl="${act}" data-v="${g.idx}" data-info="${key}${g.idx}" data-src="${key}" draggable="true" title="${esc(nm(g))} × ${g.amount}${g.worn ? ' (in use)' : ''}"><img data-icon="${g.id}" alt=""><span class="am">${g.amount}</span></div>`;
        const rm = items.room;
        return `${wbar(rm)}
            ${rm.inv ? '' : '<div class="need" style="white-space:normal" title="The game gives it free potions and ammo, and ignores what you put here">Settings → Population → "Companion inventory" is off: skills don\'t consume items.</div>'}
            <div class="gh">Healing Item ${cnt(items.po.length, 10)}<span class="thrs">${thrHtml(s, 'dh', 'HP', 'Drinks an HP potion below this HP (the game itself: 40%)')}${thrHtml(s, 'ds', 'SP', 'Drinks an SP potion below this SP (the game itself: 20%)')}</span></div>
            ${slotsHtml(items.po.map(g => box(g, 'off', 'p')), 10, 'its')}
            <div class="gh">Ammo ${cnt(items.am.length, 10)}</div>
            ${slotsHtml(items.am.map(g => box(g, 'off', 'a')), 10, 'its')}
            <div class="gh" title="Used up by its skills: gemstones, bottles, amulets, traps, stones...">Skill Items ${cnt(items.ge.length, 10)}</div>
            ${slotsHtml(items.ge.map(g => box(g, 'off', 'g')), 10, 'its')}
            <div class="gh">Your healing items, ammo and skill items</div>
            <div class="igrid its" data-drop="myitems" data-scroll="ilist:${s.cid}">${items.mine.length ? items.mine.map(g => box(g, 'give', 'i')).join('') : '<div class="hint">No healing items, ammo or skill items in your bag (ammo you have equipped is not listed).</div>'}</div>
`;
    }
    function itemOf(key) {
        if (!key) return null;
        if ('paig'.includes(key[0])) { if (!items) return null; const idx = +key.slice(1), l = key[0] === 'p' ? items.po : key[0] === 'a' ? items.am : key[0] === 'g' ? items.ge : items.mine; return l.find(g => g.idx === idx) || null; }
        if (!gear) return null;
        const idx = +key.slice(1), list = key[0] === 'm' ? gear.mine : key[0] === 'b' ? gear.bag : gear.worn;
        return list.find(g => g.idx === idx) || (key[0] === 'w' ? gear.bag.find(g => g.idx === idx) : null);
    }
    const plain = t => esc(String(t || '').replace(/\^[0-9a-fA-F]{6}/g, '')).replace(/\n/g, '<br>');
    // 0.3.32 (Sensei): item info (Gear / Healing items) floats over the game like skill info, so it can go past the window's edge
    function showInfo(g, x, y) {
        if (!g) return;
        const it = api.items?.get?.(g.id) || {};
        const special = [254, 255, -256, 65280].includes(g.cards[0]);
        const cards = special ? [] : g.cards.filter(c => c > 0).map(c => api.items?.get?.(c)?.name || `#${c}`);
        const hint = 'color:#918cab';
        floatTip(`<div style="font-weight:800;font-size:12px;margin-bottom:2px">${esc(itemName(g))}</div><div style="${hint}">${esc(slotName(g.pos))}${it.slots ? ` · ${it.slots} slot(s)` : ''}${g.grade ? ` · grade ${g.grade}` : ''}</div>
            ${cards.length ? `<div style="${hint}">Cards: ${cards.map(esc).join(', ')}</div>` : ''}<div style="margin:6px 0;white-space:normal">${plain(it.description) || 'No description.'}</div><div style="text-align:right;${hint}">click to close</div>`, x, y);
    }

    // ---- skills ----------------------------------------------------------------------------------------------------------
    // skills.json (tools/gen_skills.py): s[id] = [aegis, name, description lines], j[job] = tiers [name, icon, max job lv, [[id, max, [[req id, lv]], job lv]]]
    let SKD = null, skdLoading = null;
    const skData = () => SKD ? Promise.resolve(SKD) : (skdLoading ??= fetch(here('./skills.json')).then(r => r.json()).then(d => (SKD = d)).catch(() => null));
    let skTried = '', buyAsk = null;
    let sk = null;          // { cid, job, build: Map, edit: Map, pts: [per tier], managed, tier }
    const skIcons = new Map();
    const skIcon = id => {
        if (!skIcons.has(id)) skIcons.set(id, (async () => {
            const a = SKD?.s?.[id]?.[0]; if (!a) return null;
            for (const path of [`item/${a.toLowerCase()}.bmp`, `skill/${a.toLowerCase()}.bmp`]) { try { const u = await api.screens?.image?.(path); if (u) return u; } catch {} }
            return null;
        })());
        return skIcons.get(id);
    };
    const tiersOf = job => SKD?.j?.[job] || [];
    // 0.3.21 (Sensei): quest skills come free with the tree (always at their highest level, no points, not in the build)
    const QUEST = new Set([144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156, 157, 238, 1001, 1002, 1003, 1004, 1005, 1006, 1007, 1008, 1009, 1010, 1011, 1012, 1013, 1014, 1015, 1016, 1017, 1018, 1019]);
    const isQ = id => QUEST.has(id);
    const skTier = (job, id) => tiersOf(job).findIndex(t => t[3].some(e => e[0] === id));
    const skEntry = (job, id) => { for (const t of tiersOf(job)) { const e = t[3].find(x => x[0] === id); if (e) return e; } return null; };
    const skSpent = (m, job) => { const out = tiersOf(job).map(() => 0); for (const [id, lv] of m) { const t = skTier(job, id); if (t >= 0 && !isQ(id)) out[t] += lv; } return out; };
    const skLeft = m => sk.pts.reduce((a, v) => a + v, 0) - [...m].reduce((a, [id, v]) => a + (skTier(sk.job, id) >= 0 && !isQ(id) ? v : 0), 0);   // 0.3.12: only its job's tree
    // 0.3.9: + on a skill also raises what it needs first, all the way down (as the game's Renewal skill tree does).
    // The build with it, or null when its job has no such levels; skOk then says whether the points, the tiers and the
    // job level allow it.
    function skRaise(job, id, m0) {
        const m = new Map(m0);
        const go = (sid, want, depth) => {
            const e = skEntry(job, sid);
            if (!e || want > e[1] || depth > 30) return false;
            for (const [rid, rlv] of e[2]) if (!isQ(rid) && (m.get(rid) || 0) < rlv && !go(rid, rlv, depth + 1)) return false;
            if ((m.get(sid) || 0) < want) m.set(sid, want);
            return true;
        };
        return go(id, (m0.get(id) || 0) + 1, 0) ? m : null;
    }
    function skOk(m, s) {
        if (!m || !skValid(m)) return false;
        const tiers = tiersOf(sk.job);
        for (const [id, lv] of m) {
            if (lv === (sk.edit.get(id) || 0)) continue;
            const ti = skTier(sk.job, id), e = skEntry(sk.job, id);
            if (e && e[3] > 0 && ti === tiers.length - 1 && s.jlv < e[3]) return false;   // the last tier's job-level gate
        }
        return true;
    }
    function skValid(m) {
        if (!sk) return false;
        const sp = skSpent(m, sk.job);
        let below = 0, need = 0;
        for (let t = 0; t < sp.length; t++) {                    // a tier opens once the tiers below it have all their points spent
            if (sp[t] > 0 && below < need) return false;
            below += sp[t]; need += sk.pts[t] || 0;
        }
        if (skLeft(m) < 0) return false;
        for (const [id, lv] of m) {
            if (!lv) continue;
            const e = skEntry(sk.job, id);
            if (!e || lv > e[1]) return false;
            for (const [rid, rlv] of e[2]) if (!isQ(rid) && (m.get(rid) || 0) < rlv) return false;
        }
        return true;
    }
    const skChanged = () => { const a = sk.build, b = sk.edit; const ids = new Set([...a.keys(), ...b.keys()]); for (const id of ids) if ((a.get(id) || 0) !== (b.get(id) || 0)) return true; return false; };
    // Use tab (0.3.4): "attack ids;self ids;party ids;player first" ("-" = none; "" = not set: the game's own skill choice)
    // 0.3.5: an entry is "id" or "id:lv" (lv 0 / none = the highest level it has); lists are [[id, lv], ...]
    const parseUse = t => {
        const f = String(t || '').split(';');
        const ids = x => (x && x !== '-' ? x.split(',').map(e => e.split(':').map(Number)).filter(([i]) => i > 0).map(([i, l]) => [i, l > 0 ? l : 0]) : []);
        // 0.3.34: a skill whose kind was fixed (Signum Crucis was a Party Buff ...) drops out of the list it no longer
        // fits (the server stops casting it there); the next change of that list saves it without
        const fits = k => ([i]) => { const v = SKD?.s?.[i]?.[3]; return v === undefined || v === k || (v === 'q' && (k === 's' || k === 'p')); };
        return { set: !!t, a: ids(f[0]).filter(fits('a')), s: ids(f[1]).filter(fits('s')), p: ids(f[2]).filter(fits('p')), pf: t ? f[3] === '1' : true };
    };
    const USE_COLS = [['a', 'Attack'], ['s', 'Self Buff'], ['p', 'Party Buff']];
    const USE_MAX = { a: 10, s: 20, p: 20 };
    const parseBuild = t => new Map((t && t !== '-' ? t.split(',') : []).map(x => x.split(':').map(Number)).filter(([i, l]) => i > 0 && l > 0));
    // op skinfo: "<build>|<points per tier>|<etc>|<use lists>|<Skill Essence items exist>"
    function parseSkinfo(s, rest) {
        const [b = '', p = '', et = '', u = '', ev = ''] = rest.split('|');
        const build = parseBuild(b);
        for (const id of [...build.keys()]) if (skTier(s.job, id) < 0 || isQ(id)) build.delete(id);   // 0.3.14: skills of a job it had before
        return { build, pts: p.split(',').map(Number).map(v => v || 0), managed: b !== '', etc: parseBuild(et), use: parseUse(u), eid: ev === '1' };
    }
    async function loadSkills(s) {
        const d = await skData();
        if (!d) { say('skills.json is missing from the mod.', 'err'); return; }
        try {
            const r = await ask(`skinfo ${s.cid}`);
            if (!r.ok) { say(r.rest, 'err'); return; }
            const { build, pts, managed, etc, eid } = parseSkinfo(s, r.rest);
            const keepTier = sk && sk.cid === s.cid ? sk.tier : Math.max(0, tiersOf(s.job).length - 1);
            const same = sk && sk.cid === s.cid, view = same ? sk.view : 'tree';   // 0.3.47: the Use lists are in Servant Combat
            // the same Servant and job: what you were changing stays (a job level up only adds points)
            const edit = same && sk.job === s.job && skChanged() ? new Map([...sk.edit].filter(([id]) => skTier(s.job, id) >= 0)) : new Map(build);
            sk = { cid: s.cid, job: s.job, jlv: s.jlv, build, edit, pts, managed, tier: Math.min(keepTier, Math.max(0, tiersOf(s.job).length - 1)),
                view, etc, eid };
        } catch { say('The server did not answer.', 'err'); }
    }
    // 0.3.25 (Sensei): right after a job change the server takes the old job's skills away within ~2 s; a list loaded
    // before that is asked again once, 3 s after the change was seen
    const jobSeen = new Map();   // cid -> { job, at }
    function skReloadLater(s) {
        const js = jobSeen.get(s.cid);
        if (!js || js.job !== s.job || js.re) return;
        const wait = js.at + 3000 - Date.now();
        if (wait < -60000) return;
        js.re = true;
        setTimeout(() => { const c = sel(); if (sk && c && c.cid === s.cid && c.job === s.job && sub === 'skills' && !busy) { busy = true; loadSkills(c).then(() => { busy = false; render(); }); } }, Math.max(0, wait));
    }
    function skillsHtml(s) {
        { const js = jobSeen.get(s.cid); if (!js) jobSeen.set(s.cid, { job: s.job, at: 0, re: true }); else if (js.job !== s.job) jobSeen.set(s.cid, { job: s.job, at: Date.now(), re: false }); }
        if (sk && sk.cid === s.cid && sk.job === s.job) skReloadLater(s);
        // 0.3.5: its points are asked again when its job level changes (they stayed until a skill was applied)
        if (sk && sk.cid === s.cid && sk.job === s.job && sk.jlv !== s.jlv && !busy && skTried !== `${s.cid}:${s.job}:${s.jlv}`) {
            skTried = `${s.cid}:${s.job}:${s.jlv}`; busy = true; loadSkills(s).then(() => { busy = false; render(); });
        }
        if (!sk || sk.cid !== s.cid || sk.job !== s.job) {
            if (!busy && skTried !== `${s.cid}:${s.job}:${s.jlv}`) { skTried = `${s.cid}:${s.job}:${s.jlv}`; busy = true; loadSkills(s).then(() => { busy = false; render(); }); }
            return '<div class="empty">Loading…</div>';
        }
        const tiers = tiersOf(sk.job);
        if (!tiers.length) return '<div class="empty">No skill tree for this job.</div>';
        const left = skLeft(sk.edit), sp = skSpent(sk.edit, sk.job);
        let below = 0, need = 0;
        const open = tiers.map((t, i) => { const o = below >= need; below += sp[i]; need += sk.pts[i] || 0; return o; });
        const missOf = i => i < tiers.length - 1 ? Math.max(0, tiers[i][2] - 1 - (sk.pts[i] || 0)) : 0;
        const tabs = tiers.map((t, i) => `<button class="jt${sk.view === 'tree' && i === sk.tier ? ' on' : ''}${open[i] ? '' : ' shut'}${missOf(i) ? ' miss' : ''}" data-act="sktier" data-v="${i}" title="${esc(t[0].replace(/_/g, ' '))}: ${sp[i]} / ${sk.pts[i] || 0}${missOf(i) ? ` (${missOf(i)} points short: +1 buys them)` : ''}">${t[1] ? `<img src="${esc(here(`./assets/job/${t[1]}.png`))}" alt="">` : esc(t[0].slice(0, 2))}<span class="jp">${sp[i]}/${sk.pts[i] || 0}</span></button>`).join('')
            + `<button class="jt jx${sk.view === 'etc' ? ' on' : ''}" data-act="skview" data-v="etc" title="Skills from outside its job, gear and cards">Etc</button>`;   // 0.3.29 (Sensei): always (gear gives skills too)
        // where the game's own Skill Tree window puts each skill: cell = row * 7 + column (tools/gen_treeview.py)
        const at = tiers[sk.tier][4] || {};
        const cells = tiers[sk.tier][3].map((e, n) => {
            const [id, max] = e, q = isQ(id), lv = q ? max : sk.edit.get(id) || 0;
            const c = at[id] ?? n;
            const up = !q && lv < max && left > 0 ? skRaise(sk.job, id, sk.edit) : null;
            const canUp = skOk(up, s);
            const cost = up ? [...up.values()].reduce((a, v) => a + v, 0) - [...sk.edit.values()].reduce((a, v) => a + v, 0) : 0;
            const ready = lv > 0 || canUp;
            return `<div class="sc${ready ? '' : ' off'}${!q && lv !== (sk.build.get(id) || 0) ? ' chg' : ''}" data-skinfo="${id}" title="${esc(SKD?.s?.[id]?.[1] || '')}${q ? ' (quest skill: free)' : ''}" style="grid-column:${c % 7 + 1};grid-row:${Math.floor(c / 7) + 1}"><img data-sk="${id}" alt=""><div class="sl"><span class="lv">${lv}/${max}</span><button class="pm xs" data-act="skup" data-v="${id}"${canUp ? '' : ' disabled'}${cost > 1 ? ` title="${canUp ? `+ the skills it needs: ${cost} points` : `Needs ${cost} points with the skills before it`}"` : ''}>+</button></div></div>`;
        }).join('');
        // buy a point for a tier it has finished (the game moved it on before its job level was full)
        // (always in its place; it works on the tier picked above, one the game moved it on from too early)
        const miss = missOf(sk.tier);
        const price = sk.tier === 0 ? 50000 : sk.tier === 1 ? 100000 : 200000;
        const sure = buyAsk && buyAsk.cid === s.cid && buyAsk.tier === sk.tier && buyAsk.until > Date.now();
        const other = tiers.findIndex((t, i) => missOf(i) > 0);
        const why = sk.tier === tiers.length - 1 ? (other >= 0 ? `Pick the ${esc(tiers[other][0].replace(/_/g, ' '))} icon (red numbers): it is ${missOf(other)} points short` : 'Nothing to buy: points are bought for a tier it has left before its job level was full, and every tier it left is full')
            : 'This tier is full';
        const buy = `<button class="btn buy${sure ? ' bad' : ''}" data-act="skbuy"${miss > 0 && !busy && sk.view === 'tree' ? '' : ' disabled'} title="${sk.view !== 'tree' ? 'Pick a job icon' : miss > 0 ? `Buy 1 point for this tier: ${price.toLocaleString()}z (${miss} short)` : why}">${sure ? 'Sure?' : '+1'}</button>`;
        const bar = `<div class="skbar"><div class="jts">${tabs}</div>${buy}<span class="spt" title="Skill points left">${left}</span></div>`;
        if (sk.view === 'etc') return bar + etcHtml(s);
        return `${bar}
            <div class="skgrid" data-scroll="skgrid:${s.cid}:${sk.tier}">${cells}</div>
            ${sk.managed ? '' : '<div class="hint">Not set yet: it still has every skill of its job. Apply a build to choose.</div>'}`;
    }
    // skills it has with a level: its build (every skill of its tree while the build is not set) + Skill Etc
    function skHas(sk) {
        const m = new Map();
        if (sk.managed) { for (const [id, lv] of sk.build) m.set(id, lv); for (const t of tiersOf(sk.job)) for (const e of t[3]) if (isQ(e[0])) m.set(e[0], e[1]); }
        else for (const t of tiersOf(sk.job)) for (const e of t[3]) m.set(e[0], e[1]);
        for (const [id, lv] of sk.etc) m.set(id, lv);
        return m;
    }
    const skName = id => SKD?.s?.[id]?.[1] || `Skill ${id}`;
    // Skill Etc (0.3.4): skills it knows from outside its job's tree
    function etcHtml(s) {
        const cells = [...sk.etc].sort((a, b) => a[0] - b[0]).map(([id, lv]) => `<div class="sc" data-skinfo="${id}" title="${esc(skName(id))}"><img data-sk="${id}" alt=""><div class="sl"><span class="lv">${lv}</span></div></div>`).join('');
        return `<div class="skgrid" data-scroll="sketc:${s.cid}">${cells || '<div class="empty" style="grid-column:1/-1">None yet.</div>'}</div>`
            + (sk.eid ? `<div class="uf"><span class="hint"></span><button class="btn sm" data-act="esopen" title="Learn skills with Skill Essence">Skill Essence</button></div>` : '');   // 0.3.29: only when Skill Essence items exist
    }
    // 0.3.14: the server cuts every word of a command at 127 characters (npc.cpp npc_do_atcommand: the whole rest
    // of the line is lost), so long lists go as several words of whole entries, at most 120 characters each
    const pieces = (entries, max = 120) => {
        const out = [];
        let cur = '';
        for (const e of entries) {
            if (cur && cur.length + 1 + e.length > max) { out.push(cur); cur = ''; }
            cur += (cur ? ',' : '') + e;
        }
        if (cur) out.push(cur);
        return out;
    };
    // 0.3.20 (Sensei): skill info floats over the game (on the page, not in the window), so it can go past the window's edge
    let skTip = null;
    const hideSkTip = () => { if (skTip) skTip.style.display = 'none'; };
    function floatTip(html, x, y) {
        if (!skTip) {
            skTip = document.createElement('div');
            skTip.style.cssText = 'position:fixed;z-index:100000;width:260px;max-height:70vh;overflow-y:auto;scrollbar-width:none;padding:8px 10px;border-radius:10px;background:#fffdfa;border:1px solid #cfd3f3;box-shadow:0 6px 20px rgba(130,120,190,.35);font:11px/1.35 sans-serif;color:#5b5679;display:none;';
            skTip.addEventListener('mousedown', ev => { if (ev.button === 0) hideSkTip(); });
            document.body.appendChild(skTip);
        }
        skTip.innerHTML = html;
        skTip.scrollTop = 0;
        skTip.style.display = 'block';
        const w = skTip.offsetWidth, h = skTip.offsetHeight, vw = window.innerWidth, vh = window.innerHeight;
        const gap = 36;   // 0.3.22 (Sensei): further right of the click (it covered the skill); left of it if there's no room
        skTip.style.left = Math.max(6, x + gap + w + 6 <= vw ? x + gap : x - gap - w) + 'px';
        skTip.style.top = Math.max(6, Math.min(vh - h - 6, y + 8)) + 'px';
    }
    function showSkillInfo(id, x, y) {
        const d = SKD?.s?.[id];
        if (!d) return;
        floatTip(`<div style="font-weight:800;font-size:12px;margin-bottom:2px">${esc(d[1])}</div><div style="margin:6px 0">${(d[2] || []).map(l => `<div>${plain(l) || '&nbsp;'}</div>`).join('')}</div><div style="text-align:right;color:#918cab">click to close</div>`, x, y);
    }
    document.addEventListener('mousedown', ev => { if (ev.button === 0 && skTip && !skTip.contains(ev.target)) hideSkTip(); }, true);

    // ---- Skill Essence (0.3.28, Servant TODO 9) --------------------------------------------------------------------------
    // Sensei: its own floating window, opened from the Skills > Etc tab. Learn (level 1) and Level up (+1) cost 3 of that
    // skill's Skill Essence item from your bag, always work, up to the skill's highest level. Server: op ess / esup.
    const ES_COST = 3, ES_W = 340, ES_H = 440;
    let ewin = null, eroot = null, es = null, esAsk = null, esBusy = false, esMsg = '', esKind = '';
    const esSay = (t, kind = '') => { esMsg = t; esKind = kind; const m = eroot?.querySelector('.foot .msg'); if (m) { m.textContent = t; m.className = 'msg ' + kind; } };
    function esWin() {
        if (ewin) return;
        ewin = api.ui.window({ id: `servant-essence-${ES_W}x${ES_H}`, title: 'Skill Essence', width: ES_W, height: ES_H, resizable: false });
        const eb = ewin.body;
        eb.style.padding = '0';
        const fr = eb.getRootNode();
        if (fr !== document && fr.append) { const st = document.createElement('style'); st.textContent = FRAME_STYLE; fr.append(st); }
        eb.innerHTML = `<style>${STYLE}${ES_STYLE}</style><div class="root"></div>`;
        eroot = eb.querySelector('.root');
        eroot.addEventListener('click', ev => { const b = ev.target.closest?.('[data-act]'); if (b && !b.disabled && b.dataset.act === 'esup') esUp(+b.dataset.v); });
        eroot.addEventListener('mousedown', ev => { if (ev.target.closest?.('button[data-act]')) ev.preventDefault(); });
        eroot.addEventListener('contextmenu', ev => { const t = ev.target.closest?.('[data-skinfo]'); if (t) { ev.preventDefault(); showSkillInfo(+t.dataset.skinfo, ev.clientX, ev.clientY); } });
        eroot.addEventListener('scroll', ev => { const k = ev.target?.dataset?.scroll; if (k) scrolls.set(k, [ev.target.scrollTop, ev.target.scrollLeft]); }, true);
    }
    async function esLoad(cid) {
        try {
            const r = await ask(`ess ${cid}`);
            if (!r.ok) { es = { cid, err: r.rest }; return; }
            const [e = '0', ln = '', bg = ''] = r.rest.split('|');
            const rows = t => t.split(';').filter(Boolean).map(x => x.split(':').map(Number));
            es = { cid, eid: e === '1', learned: rows(ln).map(([id, lv, max, have]) => ({ id, lv, max, have })).sort((a, b) => a.id - b.id),
                bag: rows(bg).map(([id, have, max]) => ({ id, have, max })).sort((a, b) => a.id - b.id) };
        } catch { es = { cid, err: 'The server did not answer.' }; }
    }
    function esRender() {
        if (!eroot) return;
        const s = list.find(x => x.cid === es?.cid);
        const sure = id => esAsk && esAsk.cid === es?.cid && esAsk.id === id && Date.now() - esAsk.at < 5000;
        const row = (id, lvTxt, have, ok, label, why) => `<div class="ur" data-skinfo="${id}" title="${esc(skName(id))}"><img data-sk="${id}" alt=""><span class="unm">${esc(skName(id))}</span>`
            + `<span class="ulv">${lvTxt}</span><span class="eh${have < ES_COST ? ' few' : ''}" title="Essence in your bag">×${have}</span>`
            + `<button class="btn sm${sure(id) ? ' bad sure' : ''}" data-act="esup" data-v="${id}"${ok && !esBusy ? '' : ' disabled'} title="${esc(why)}">${sure(id) ? 'Confirm' : label}</button></div>`;
        let card;
        if (!es || !s) card = `<div class="empty">${es && !s ? 'That Servant is not out.' : 'Loading…'}</div>`;
        else if (es.err) card = `<div class="empty">${esc(es.err)}</div>`;
        else {
            const learned = es.learned.map(e => row(e.id, `Lv ${e.lv}/${e.max}`, e.have, e.lv < e.max && e.have >= ES_COST, 'Level up',
                e.lv >= e.max ? 'Highest level' : `+1 level: ${ES_COST} essence`)).join('');
            const bag = es.bag.map(e => row(e.id, `Max ${e.max}`, e.have, e.have >= ES_COST, 'Learn', `Learn at Lv 1: ${ES_COST} essence`)).join('');
            card = `<div class="eh2">Learned</div><div class="ul es" data-scroll="esl:${es.cid}">${learned || '<div class="hint">None yet.</div>'}</div>`
                + `<div class="eh2">Learn</div><div class="ul es" data-scroll="esb:${es.cid}">${bag || `<div class="hint">${es.eid ? 'No Skill Essence for it in your bag.' : 'Needs Skill Essence items in the game.'}</div>`}</div>`;
        }
        eroot.innerHTML = `<div class="tabs"><span class="esn">${esc(s?.name || '')}</span></div><div class="card">${card}</div><div class="foot"><span class="msg ${esKind}">${esc(esMsg)}</span></div>`;
        for (const e of eroot.querySelectorAll('[data-scroll]')) { const t = scrolls.get(e.dataset.scroll); if (t) e.scrollTop = t[0]; }
        for (const img of eroot.querySelectorAll('img[data-sk]')) skIcon(+img.dataset.sk).then(u => { if (u && img.isConnected) img.src = u; });
    }
    async function esOpen(s) {
        esWin();
        if (es?.cid !== s.cid) { es = null; esAsk = null; esSay(''); }
        ewin.show();
        esRender();
        await skData();
        await esLoad(s.cid);
        esRender();
    }
    async function esUp(id) {
        if (!es || esBusy) return;
        const s = list.find(x => x.cid === es.cid);
        if (!s) return;
        const lv = es.learned.find(e => e.id === id)?.lv || 0;
        if (!(esAsk && esAsk.cid === es.cid && esAsk.id === id && Date.now() - esAsk.at < 5000)) {
            const me = esAsk = { cid: es.cid, id, at: Date.now() };
            esSay(`${lv ? `Level up ${skName(id)} to Lv ${lv + 1}` : `Learn ${skName(id)}`} for ${ES_COST} essence? Press Confirm.`, 'err');
            esRender();
            setTimeout(() => { if (esAsk === me) { esAsk = null; esSay(''); if (!esBusy) esRender(); } }, 5050);
            return;
        }
        esAsk = null;
        esBusy = true; esSay('…'); esRender();
        try {
            const r = await ask(`esup ${es.cid} ${id}`);
            if (r.ok) esSay(`${s.name}: ${skName(id)} Lv ${r.rest}.`, 'ok'); else esSay(r.rest, 'err');
        } catch { esSay('The server did not answer.', 'err'); }
        await esLoad(s.cid);
        esBusy = false; esRender();
        cbStale(s.cid);
        // the main window's Skills (Etc) show it too
        if (sk && sk.cid === s.cid && !busy) { busy = true; await loadSkills(s); busy = false; render(); }
    }

    // ---- Servant Combat (0.3.47, Sensei) -----------------------------------------------------------------------------------
    // Its own window, opened with Combat on a Servant's page: pick the Servant at the top; Use = the skills it casts
    // (Attack / Self Buff / Party Buff, in order, with the level), Hunt = the monsters it attacks (each Servant its own
    // ticks) and flying away. Every click is saved at once. It has its own copy of the Servant's skills (cb.sk).
    const CB_W = 680, CB_H = 560;
    let cwin = null, croot = null, cbHtml = '', flyHp = 30;
    const cb = { cid: 0, tab: 'use', kind: 'a', sk: null, tried: '', hunt: null, busy: false, msg: '', msgKind: '' };   // hunt: { cid, map, mobs: [{ id, n, lv, mvp, on, name }], err }
    const cbSel = () => list.find(s => s.cid === cb.cid);
    const cbSay = (m, kind = '') => { cb.msg = m; cb.msgKind = kind; };
    const cbKey = s => `${s.cid}:${s.job}:${s.jlv}`;
    // its skills may have changed: asked again at the next drawing (what is shown stays until the answer is here)
    function cbStale(cid) { if (cid === cb.cid) { cb.tried = ''; cbRender(); } }
    function cbWin() {
        if (cwin) return;
        cwin = api.ui.window({ id: `servant-combat-${CB_W}x${CB_H}`, title: 'Servant Combat', width: CB_W, height: CB_H, resizable: false });
        const b = cwin.body;
        b.style.padding = '0';
        const fr = b.getRootNode();
        if (fr !== document && fr.append) { const st = document.createElement('style'); st.textContent = FRAME_STYLE; fr.append(st); }
        b.innerHTML = `<style>${STYLE}${CB_STYLE}</style><div class="root"></div>`;
        croot = b.querySelector('.root');
        croot.addEventListener('click', ev => { const e = ev.target.closest?.('[data-act]'); if (e && !e.disabled) cbClick(e.dataset.act, e.dataset); });
        croot.addEventListener('mousedown', ev => { if (ev.target.closest?.('button[data-act]')) ev.preventDefault(); });
        croot.addEventListener('contextmenu', ev => { const e = ev.target.closest?.('[data-skinfo]'); if (e) { ev.preventDefault(); showSkillInfo(+e.dataset.skinfo, ev.clientX, ev.clientY); } });
        croot.addEventListener('scroll', ev => { const k = ev.target?.dataset?.scroll; if (k) scrolls.set(k, [ev.target.scrollTop, ev.target.scrollLeft]); }, true);
        cwin.onClose?.(hideSkTip);
    }
    function cbOpen(cid) {
        cbWin();
        cwin.show();
        cbPick(cid);
        clearInterval(poll);
        poll = setInterval(refresh, 3000);
    }
    function cbPick(cid) { cb.cid = cid; cb.tried = ''; cb.hunt = null; cbSay(''); cbRender(); }
    async function cbLoadSkills(s) {
        cb.tried = cbKey(s);
        if (!await skData()) { cbSay('skills.json is missing from the mod.', 'err'); return; }
        try {
            const r = await ask(`skinfo ${s.cid}`);
            if (!r.ok) { cbSay(r.rest, 'err'); return; }
            // a job change: the server takes the old job's skills away within ~2 s, so once more after that (as in Skills)
            if (cb.sk && cb.sk.cid === s.cid && cb.sk.job !== s.job) setTimeout(() => cbStale(s.cid), 3000);
            cb.sk = { cid: s.cid, job: s.job, ...parseSkinfo(s, r.rest) };
        } catch { cbSay('The server did not answer.', 'err'); }
    }
    async function cbLoadHunt(cid, op = 'mobs', more = '') {
        try {
            const r = await ask(`${op} ${cid}${more}`);
            if (!r.ok) { cb.hunt = { cid, err: r.rest, mobs: [] }; return false; }
            const i = r.rest.indexOf('|');
            cb.hunt = { cid, map: r.rest.slice(0, i).replace(/\.gat$/, ''), mobs: r.rest.slice(i + 1).split(';').filter(Boolean).map(e => { const f = e.split(','); return { id: +f[0], n: +f[1], lv: +f[2], mvp: +f[3], on: +f[4], name: f[5] || '' }; }).sort((a, b) => a.lv - b.lv || a.id - b.id) };
            return true;
        } catch { cb.hunt = { cid, err: 'The server did not answer.', mobs: [] }; return false; }
    }
    const cbCheck = (on, act, label, tip) => `<button class="ck${on ? ' on' : ''}" data-act="${act}" title="${esc(tip)}">${on ? '☑' : '☐'} ${label}</button>`;
    function cbUseHtml(s) {
        const k = cb.kind, sk = cb.sk?.cid === s.cid ? cb.sk : null;
        if (!sk) return `<div class="empty">${cb.msgKind === 'err' ? 'Its skills could not be read.' : 'Loading…'}</div>`;
        const has = skHas(sk), u = sk.use, picked = u[k], full = picked.length >= USE_MAX[k];
        const kinds = USE_COLS.map(([c, n]) => `<button class="kd${c === k ? ' on' : ''}" data-act="kind" data-v="${c}">${n}<span>${u[c].length}/${USE_MAX[c]}</span></button>`).join('');
        const rows = picked.map(([id, lv], n) => {
            const h = has.get(id) || 0, at = lv > 0 ? Math.min(lv, h) : h;
            return `<div class="ur${h ? '' : ' off'}" data-skinfo="${id}" title="${esc(skName(id))}${h ? '' : ' (it doesn\'t have it)'}"><span class="un">${n + 1}</span><img data-sk="${id}" alt=""><span class="unm">${esc(skName(id))}</span>`
                + `<span class="lvs"><button class="pm xs" data-act="lv" data-v="${n}" data-d="-1"${at > 1 ? '' : ' disabled'}>−</button><span class="ulv" title="Level it casts / level it has">Lv ${at}/${h}</span><button class="pm xs" data-act="lv" data-v="${n}" data-d="1"${at < h ? '' : ' disabled'}>+</button></span>`
                + `<button class="pm xs" data-act="up" data-v="${n}" title="Earlier"${n ? '' : ' disabled'}>▲</button><button class="pm xs" data-act="del" data-v="${n}" title="Take it off the list">✕</button></div>`;
        }).join('');
        const kindOk = id => { const v = SKD?.s?.[id]?.[3]; return v === k || (v === 'q' && (k === 's' || k === 'p')); };   // 0.3.8: one-person party buffs also in Self Buff
        const pool = [...has.keys()].filter(id => id !== 50 && id !== 210 && id !== 211 && kindOk(id) && !picked.some(([x]) => x === id)).sort((x, y) => x - y)
            .map(id => `<button class="ur" data-act="add" data-v="${id}" data-skinfo="${id}" title="${esc(skName(id))}: click to use it"${full ? ' disabled' : ''}><img data-sk="${id}" alt=""><span class="unm">${esc(skName(id))}</span><span class="ulv">Lv ${has.get(id)}</span></button>`).join('');
        const none = u.set ? 'None. Click a skill on the right to use it.' : 'Off: the game picks its skills. Click a skill on the right to choose yourself.';
        const opts = k === 'a'
            ? cbCheck(s.bd, 'bd', 'Best damage', 'Of its Attack skills ready now, it casts the one whose element hits the monster hardest (more monsters in a splash count more). A tie goes to the one higher in the list. It never casts one the monster is immune to. Off: the list order only')
                + cbCheck(s.so, 'so', 'Skills only', 'No plain attacks: it only casts its Attack skills, and walks up to a monster to reach it. Out of SP it just stands. Needs at least one Attack skill; not in Support / Nothing')
            : cbCheck(u.pf, 'pf', 'Player Priority', 'Party buffs go to you first')
                + cbCheck(s.nt, 'nt', 'No town buffs', 'It casts no buffs from its Self and Party lists while in a town. It still heals')
                + thrHtml(s, 'hl', 'Heal', 'Its heal skills: on someone below this HP', false);
        return `<div class="kinds">${kinds}</div>
            <div class="two"><div class="uc"><div class="uh">In use<span>top first</span></div><div class="ul" data-scroll="cu:${s.cid}:${k}">${rows || `<div class="empty">${none}</div>`}</div></div>
            <div class="uc"><div class="uh">Its skills<span>click to use</span></div><div class="ul" data-scroll="cp:${s.cid}:${k}">${pool || '<div class="empty">No more of this kind.</div>'}</div></div></div>
            <div class="uf">${opts}</div>`;
    }
    function cbHuntHtml(s) {
        const h = cb.hunt?.cid === s.cid ? cb.hunt : null, m = h ? h.mobs : [], dis = m.length ? '' : ' disabled';
        const rows = m.map(x => `<button class="mb${x.on ? '' : ' off'}" data-act="mob" data-v="${x.id}" title="${esc(x.name)}: ${x.on ? 'attacked. Click: leave it alone' : 'left alone, unless it is after you or your party. Click: attack it'}"><span class="bx">${x.on ? '☑' : '☐'}</span><span class="ml2">Lv ${x.lv}</span><span class="mn">${esc(x.name)}</span>${x.mvp ? '<span class="mv">MVP</span>' : ''}<span class="mc">${x.n}</span></button>`).join('');
        return `<div class="hh"><div class="gh">Attack<span>${esc(h?.map || '')}</span></div><button class="btn sm" data-act="mall" data-v="1"${dis}>All</button><button class="btn sm" data-act="mall" data-v="0"${dis}>None</button><button class="btn sm" data-act="mapp"${dis} title="Every Servant of yours gets the same ticks for the monsters on this map">Apply to all Servants</button></div>
            <div class="mobs" data-scroll="cm:${s.cid}">${rows || `<div class="empty">${h?.err ? esc(h.err) : h ? 'No monsters on this map.' : 'Loading…'}</div>`}</div>
            <div class="hh"><div class="gh">Fly away<span>only in Roam mode${s.mode === 2 ? '' : ' (not now)'}</span></div></div>
            <div class="uf">${cbCheck(s.fm, 'flym', 'MVP is near', 'A random warp on this map as soon as an MVP is within 12 cells. No item needed')}${cbCheck(s.fh, 'flyh', 'Its HP is low', 'A random warp on this map when its own HP is below this and a monster is on it. No item needed')}
                <span class="thr">&lt; <button class="pm xs" data-act="flyn" data-d="-5"${s.fh > 10 ? '' : ' disabled'}>−</button><b>${s.fh || flyHp}%</b><button class="pm xs" data-act="flyn" data-d="5"${s.fh && s.fh < 90 ? '' : ' disabled'}>+</button></span></div>`;
    }
    function cbRender() {
        if (!croot || !cwin.isOpen()) return;
        if (!cbSel() && !cb.busy) { cb.cid = list[0]?.cid || 0; cb.tried = ''; cb.hunt = null; }
        const s = cbSel();
        if (s && !cb.busy) {
            const load_ = cb.tried !== cbKey(s) && cb.tab === 'use' ? () => cbLoadSkills(s) : cb.tab === 'hunt' && !cb.hunt ? () => cbLoadHunt(s.cid) : null;
            if (load_) { cb.busy = true; load_().finally(() => { cb.busy = false; cbRender(); }); }
        }
        const who = list.map(x => `<button class="wh${x.cid === cb.cid ? ' on' : ''}" data-act="who" data-v="${x.cid}" title="${esc(x.name)}"><img src="${esc(here(classIcon(x.job)))}" alt=""><span>${esc(x.name)}</span></button>`).join('');
        const mName = s ? (MODES.find(([id]) => id === s.mode) || MODES[1])[1] : '';
        const tabs = [['use', 'Use'], ['hunt', 'Hunt']].map(([v, n]) => `<button class="tab big${cb.tab === v ? ' on' : ''}" data-act="page" data-v="${v}">${n}</button>`).join('')
            + (s ? `<span class="now">${esc(JOB_NAME.get(s.job) || 'Job ' + s.job)} · Mode: <b>${esc(mName)}</b></span>` : '');
        const foot = !s ? '' : cb.tab === 'hunt' ? '<button class="btn" data-act="hload">Refresh</button>'
            : `<button class="btn" data-act="off"${cb.sk?.cid === s.cid && cb.sk.use.set ? '' : ' disabled'} title="Empties its three lists: back to the game's own skill choice">Off</button>`;
        const html = `<div class="who">${who}</div><div class="tabs">${tabs}</div><div class="card">${!s ? '<div class="empty">No Servant is out. Summon one first.</div>' : cb.tab === 'hunt' ? cbHuntHtml(s) : cbUseHtml(s)}</div>`
            + `<div class="foot"><span class="msg ${cb.msgKind}">${esc(cb.msg)}</span>${foot}</div>`;
        if (html === cbHtml) return;   // nothing new: the page stays as it is (the 3 s look can't take a click away)
        cbHtml = html;
        croot.innerHTML = html;
        for (const e of croot.querySelectorAll('[data-scroll]')) { const p = scrolls.get(e.dataset.scroll); if (p) e.scrollTop = p[0]; }
        for (const img of croot.querySelectorAll('img[data-sk]')) skIcon(+img.dataset.sk).then(u => { if (u && img.isConnected) img.src = u; });
    }
    // one request; done(answer, the Servant as it is in the list now)
    async function cbAsk(text, done) {
        const cid = cb.cid;
        cb.busy = true;
        try {
            const r = await ask(text), s = list.find(x => x.cid === cid);
            if (!r.ok) cbSay(r.rest, 'err'); else if (s) { cbSay(''); done(r.rest, s); }
        } catch { cbSay('The server did not answer.', 'err'); }
        cb.busy = false; cbRender();
    }
    async function cbClick(act, d) {
        if (cb.busy) return;
        const s = cbSel(), v = +d.v;
        if (act === 'who') { if (v !== cb.cid) cbPick(v); return; }
        if (!s) return;
        if (act === 'page') { if (d.v === cb.tab) return; cb.tab = d.v; cb.tried = ''; cb.hunt = null; cbSay(''); cbRender(); return; }
        if (act === 'kind') { cb.kind = d.v; cbSay(''); cbRender(); return; }
        // Use
        const flag = (op, k, on, off) => cbAsk(`${op} ${s.cid} ${s[k] ? 0 : 1}`, (a, x) => { x[k] = +a || 0; cbSay(x[k] ? on : off, 'ok'); });
        if (act === 'so') return flag('so', 'so', 'Skills only: no plain attacks.', 'Skills only off.');
        if (act === 'bd') return flag('bd', 'bd', 'Best damage: picks its Attack skill by element.', 'Best damage off: list order.');
        if (act === 'nt') return flag('nt', 'nt', 'No buffs in town (it still heals).', 'Buffs in town too.');
        if (act === 'thr') {
            const hl = Math.max(THR.hl[0], Math.min(THR.hl[1], s.hl + +d.d));
            return cbAsk(`thr ${s.cid} ${hl} ${s.dh} ${s.ds}`, (a, x) => { [x.hl, x.dh, x.ds] = a.split(',').map(Number); });
        }
        const sk = cb.sk?.cid === s.cid ? cb.sk : null;
        if (act === 'off' && sk) return cbAsk(`use ${s.cid} off`, () => { sk.use = parseUse(''); cbSay('Off: the game picks its skills again.', 'ok'); });
        if (sk && ['add', 'up', 'del', 'lv', 'pf'].includes(act)) {
            const k = cb.kind, l = sk.use[k].map(e => [...e]);
            if (act === 'add') { if (l.length >= USE_MAX[k] || l.some(([x]) => x === v)) return; l.push([v, 0]); }
            if (act === 'up' && v > 0) [l[v - 1], l[v]] = [l[v], l[v - 1]];
            if (act === 'del') l.splice(v, 1);
            if (act === 'lv' && l[v]) {
                // level to cast: 1 .. the level it has; at its own level it is stored as 0 (= follows its level later)
                const h = skHas(sk).get(l[v][0]) || 0, at = l[v][1] > 0 ? Math.min(l[v][1], h) : h;
                const nv = Math.max(1, Math.min(h, at + +d.d));
                l[v][1] = nv >= h ? 0 : nv;
            }
            // one list per command: use <cid> <a|s|p> <player first> <words of the list ...>
            const words = l.length ? pieces(l.map(([i, n]) => n > 0 ? `${i}:${n}` : `${i}`)).join(' ') : '-';
            return cbAsk(`use ${s.cid} ${k} ${(act === 'pf') !== sk.use.pf ? 1 : 0} ${words}`, a => { sk.use = parseUse(a); });
        }
        // Hunt
        if (act === 'hload' || act === 'mall' || act === 'mapp') {
            cb.busy = true;
            const ok = await cbLoadHunt(s.cid, act === 'hload' ? 'mobs' : act, act === 'mall' ? ` ${v}` : '');
            cbSay(ok && act === 'mapp' ? 'All your Servants have these ticks for this map now.' : '', 'ok');
            cb.busy = false; cbRender(); return;
        }
        const mob = act === 'mob' && cb.hunt?.mobs.find(e => e.id === v);
        if (mob) return cbAsk(`mob ${s.cid} ${mob.id}`, a => { mob.on = +a; });
        if (act === 'flym' || act === 'flyh' || act === 'flyn') {
            const fm = act === 'flym' ? (s.fm ? 0 : 1) : s.fm;
            const fh = act === 'flyh' ? (s.fh ? 0 : flyHp) : act === 'flyn' ? Math.max(10, Math.min(90, s.fh + +d.d)) : s.fh;
            return cbAsk(`fly ${s.cid} ${fm} ${fh}`, (a, x) => { [x.fm, x.fh] = a.split(',').map(Number); if (x.fh) flyHp = x.fh; });
        }
    }

    function currentLook() {
        const s = sel(), h = home.find(x => x.cid === tab);
        if (h && !s) return { job: h.job, sex: h.sex, head: h.hair, headpalette: h.hc, bodypalette: h.cc };
        // 0.3.20 (Sensei): + New shows the path's 4th class (its last stage), not the job it starts as
        if (tab === 'new' || !s) { const c = PATH.get(make.path)?.[3] || [], j4 = c[c.length - 1]; return { job: j4 > 0 ? j4 : make.job, sex: make.sex, head: make.hair, headpalette: make.hc, bodypalette: 0 }; }
        const l = sub === 'look' && lookEdit?.cid === s.cid ? lookEdit : s;
        return { job: s.job, sex: s.sex, head: l.hair, headpalette: l.hc, bodypalette: l.cc };
    }

    // ---- input ---------------------------------------------------------------------------------------------------------
    root.addEventListener('click', async ev => {
        const b = ev.target.closest?.('[data-act]');
        if (!b || b.disabled) return;
        const act = b.dataset.act, s = sel();
        if (act === 'tab') { skTop(); tab = b.dataset.v === 'new' ? 'new' : +b.dataset.v; edit = null; lookEdit = null; gear = null; items = null; stat = null; sk = null; skTried = ''; say(''); render(); return; }
        if (act === 'sub') { skTop(); sub = b.dataset.v; if (sub === 'gear' || sub === 'shadow') gear = null; if (sub === 'items') items = null; if (sub === 'status' || sub === 'stats') stat = null; if (sub === 'skills') sk = null; skTried = ''; say(''); render(); return; }
        if (act === 'path' && tab === 'new') { make.path = +b.dataset.v; make.job = pathFirst(make.path); render(); return; }
        if (act === 'sex') { make.sex = +b.dataset.v; render(); return; }
        if (act === 'mkpersona') { make.persona = +b.dataset.v; render(); return; }
        if (act === 'pk') {
            const k = b.dataset.k, d = +b.dataset.d, rng = k === 'hair' ? looks.h : k === 'hc' ? looks.hc : looks.cc;
            const o = tab === 'new' ? make : lookEdit;
            if (!o) return;
            o[k] = o[k] + d > rng[1] ? rng[0] : o[k] + d < rng[0] ? rng[1] : o[k] + d;
            render(); return;
        }
        if (act === 'st' && s && edit) {
            const i = +b.dataset.i, d = +b.dataset.d;
            if (d < 0) edit.st[i] = Math.max(1, edit.st[i] - 1);
            else {
                const pool = s.free + s.st.reduce((a, v) => a + total(v), 0);
                for (let n = 0; n < d; n++) {
                    const left = pool - edit.st.reduce((a, v) => a + total(v), 0);
                    if (edit.st[i] >= (s.max[i] || 130) || step(edit.st[i]) > left) break;
                    edit.st[i]++;
                }
            }
            render(); return;
        }
        if (act === 'tr' && s && edit) {
            const i = +b.dataset.i, d = +b.dataset.d;
            if (d < 0) edit.tr[i] = Math.max(0, edit.tr[i] - 1);
            else {
                const tpool = s.tfree + s.tr.reduce((a, v) => a + v, 0);
                for (let n = 0; n < d; n++) {
                    const left = tpool - edit.tr.reduce((a, v) => a + v, 0);
                    if (edit.tr[i] >= (s.tmax[i] || 100) || left < 1) break;
                    edit.tr[i]++;
                }
            }
            render(); return;
        }
        if (act === 'undo') { edit = null; render(); return; }
        if (act === 'reset' && edit) { edit.st = [1, 1, 1, 1, 1, 1]; edit.tr = [0, 0, 0, 0, 0, 0]; render(); return; }
        if (act === 'lundo') { lookEdit = null; render(); return; }
        if (busy) return;
        if (act === 'apply' && s && edit) {
            busy = true; say('Saving…'); render();
            try {
                const r = await ask(`stats ${s.cid} ${edit.st.join(' ')} ${edit.tr.join(' ')}`);
                if (r.ok) { edit = null; stat = null; say('Saved.', 'ok'); } else say(r.rest, 'err');
            } catch { say('The server did not answer.', 'err'); }
            busy = false; await load(); render(); return;
        }
        if (act === 'rest' && s) {
            busy = true; say('Sending it home…'); render();
            try {
                const r = await ask(`rest ${s.cid}`);
                if (r.ok) {
                    for (let n = 0; n < 6; n++) { await new Promise(f => setTimeout(f, 500)); await load(); if (!list.some(x => x.cid === s.cid)) break; }
                    tab = s.cid; say(`${s.name} went home.`, 'ok');
                } else say(r.rest, 'err');
            } catch { say('The server did not answer.', 'err'); }
            busy = false; render(); return;
        }
        // 0.3.30 (Sensei): a Servant at home can depart too (the game refuses while it still holds gear you gave it)
        const ds = act === 'depart' ? (s || home.find(x => x.cid === tab)) : null;
        if (act === 'depart' && ds) {
            const st = departStep(ds);
            if (st === 0) {
                const me = departAsk = { cid: ds.cid, at: Date.now() };
                say(ds.home ? `In 5 s Confirm deletes ${ds.name} for good.` : `In 5 s Confirm deletes ${ds.name} for good. What it wears and carries comes to your bag.`, 'err');
                render();
                setTimeout(() => { if (departAsk === me && !busy) render(); }, 5050);
                setTimeout(() => { if (departAsk === me) { departAsk = null; say(''); if (!busy) render(); } }, 10050);
                return;
            }
            departAsk = null;
            if (st === 1) { say(''); render(); return; }   // Cancel
            busy = true; say('Departing…'); render();
            try {
                const r = await ask(`depart ${ds.cid}`);
                if (r.ok) { await load(); tab = list[0]?.cid ?? home[0]?.cid ?? 'new'; say(ds.home ? `${ds.name} has departed.` : `${ds.name} has departed. Its things are in your bag.`, 'ok'); }
                else say(r.rest, 'err');
            } catch { say('The server did not answer.', 'err'); }
            busy = false; render(); return;
        }
        if (act === 'sktier' && sk) { skTop(); sk.tier = +b.dataset.v; sk.view = 'tree'; render(); return; }
        if (act === 'skview' && sk) { sk.view = b.dataset.v; render(); return; }
        if (act === 'esopen' && s) { esOpen(s); return; }   // 0.3.28
        if (act === 'combat' && s) { cbOpen(s.cid); return; }   // 0.3.47
        if (act === 'skup' && sk && s) {
            const up = skRaise(sk.job, +b.dataset.v, sk.edit);   // 0.3.9: with the skills it needs
            if (skOk(up, s)) sk.edit = up;
            render(); return;
        }
        if (act === 'skbuy' && sk && s && !busy) {
            const t = sk.tier, price = t === 0 ? 50000 : t === 1 ? 100000 : 200000;
            if (!(buyAsk && buyAsk.cid === s.cid && buyAsk.tier === t && buyAsk.until > Date.now())) {
                buyAsk = { cid: s.cid, tier: t, until: Date.now() + 5000 };
                say(`1 skill point for ${price.toLocaleString()}z. Press Sure? to buy.`);
                render();
                setTimeout(() => { if (buyAsk && buyAsk.until <= Date.now()) { buyAsk = null; if (!busy) render(); } }, 5100);
                return;
            }
            buyAsk = null;
            busy = true; render();
            try {
                const r = await ask(`skbuy ${s.cid} ${t}`);
                if (r.ok) { await loadSkills(s); say('Bought 1 point.', 'ok'); } else say(r.rest, 'err');
            } catch { say('The server did not answer.', 'err'); }
            busy = false; render(); return;
        }
        if (act === 'skundo' && sk) { sk.edit = new Map(sk.build); render(); return; }
        if (act === 'rebirth' && s && !busy) {
            if (!(rbAsk && rbAsk.cid === s.cid && rbAsk.until > Date.now())) {
                rbAsk = { cid: s.cid, until: Date.now() + 5000 };
                say('1,275,000 zeny, back to level 1! Press Sure?', 'err');
                render();
                setTimeout(() => { if (rbAsk && rbAsk.until <= Date.now()) { rbAsk = null; if (!busy) render(); } }, 5100);
                return;
            }
            rbAsk = null;
            busy = true; say('Rebirth…'); render();
            try {
                const r = await ask(`rebirth ${s.cid}`);
                if (r.ok) { edit = null; sk = null; gear = null; cbStale(s.cid); say(`${s.name} is reborn as a High 1st job.`, 'ok'); } else say(r.rest, 'err');
            } catch { say('The server did not answer.', 'err'); }
            busy = false; await load(); render(); return;
        }
        if (act === 'skreset' && sk && s && !busy) {
            if (!(resetAsk && resetAsk.cid === s.cid && resetAsk.until > Date.now())) {
                resetAsk = { cid: s.cid, until: Date.now() + 5000 };
                say(`Reset every skill of ${s.name} to 0 for 100,000z? Press Sure? to do it.`, 'err');
                render();
                setTimeout(() => { if (resetAsk && resetAsk.until <= Date.now()) { resetAsk = null; if (!busy) render(); } }, 5100);
                return;
            }
            resetAsk = null;
            busy = true; say('Resetting…'); render();
            try {
                const r = await ask(`skreset ${s.cid}`);
                if (r.ok) { await loadSkills(s); say('Skills reset (100,000z). Its points are free to spend again.', 'ok'); } else say(r.rest, 'err');
            } catch { say('The server did not answer.', 'err'); }
            busy = false; render(); return;
        }
        if (act === 'skapply' && sk && s && !busy) {
            busy = true; say('Saving…'); render();
            try {
                const ent = [...sk.edit].filter(([id, l]) => l > 0 && skTier(sk.job, id) >= 0).map(([i, l]) => `${i}:${l}`);
                const parts = ent.length ? pieces(ent) : ['-'];   // 0.3.14: whole entries, <= 120 characters a word
                let ok = true;
                for (let n = 0; n < parts.length; n++) {
                    const r = await ask(`skb ${s.cid} ${n} ${(n ? ',' : '') + parts[n]}`);
                    if (!r.ok) { say(r.rest, 'err'); ok = false; break; }
                }
                if (ok) {
                    const r = await ask(`skc ${s.cid}`);
                    if (r.ok) { say('Saved.', 'ok'); cbStale(s.cid); await loadSkills(s); } else say(r.rest, 'err');
                }
            } catch { say('The server did not answer.', 'err'); }
            busy = false; render(); return;
        }
        if (act === 'summon') {
            busy = true; say('Summoning…'); render();
            const cid = +b.dataset.v;
            try {
                const r = await ask(`summon ${cid}`);
                if (r.ok) {
                    for (let n = 0; n < 6; n++) { await new Promise(f => setTimeout(f, 500)); await load(); if (list.some(x => x.cid === cid)) break; }
                    if (list.some(x => x.cid === cid)) { tab = cid; sub = 'stats'; say('Back in your party.', 'ok'); }
                    else say('Asked the game to bring it back: see your chat box.', '');
                } else say(r.rest, 'err');
            } catch { say('The server did not answer.', 'err'); }
            busy = false; render(); return;
        }
        // 0.3.45 EXP mode, HP panel (all Servants)
        if (act === 'hud') { hud.set(!hud.on); render(); return; }
        if (act === 'xp' && !busy) {
            busy = true; render();
            try {
                const r = await ask(`xp ${+b.dataset.v}`);
                if (r.ok) { const [m, g] = r.rest.split(',').map(Number); xp = { mode: m || 0, gap: g || 0 }; say(!xp.mode ? 'EXP: split evenly.' : xp.gap ? 'Party share: off while over 15 levels apart.' : 'EXP: the game\'s party share.', xp.mode && xp.gap ? 'err' : 'ok'); } else say(r.rest, 'err');
            } catch { say('The server did not answer.', 'err'); }
            busy = false; render(); return;
        }
        // 0.3.35 marks: heal % (Use tab), potion HP % / SP % (Items tab), saved at once
        if (act === 'thr' && s && !busy) {
            const k = b.dataset.v, [lo, hi] = THR[k] || [0, 0];
            if (!THR[k]) return;
            const v = { hl: s.hl, dh: s.dh, ds: s.ds };
            v[k] = Math.max(lo, Math.min(hi, v[k] + +b.dataset.d));
            busy = true; render();
            try {
                const r = await ask(`thr ${s.cid} ${v.hl} ${v.dh} ${v.ds}`);
                if (r.ok) { const [a, c, d] = r.rest.split(',').map(Number); s.hl = a; s.dh = c; s.ds = d; say(''); } else say(r.rest, 'err');
            } catch { say('The server did not answer.', 'err'); }
            busy = false; render(); return;
        }
        if (act === 'mode' && s && !busy) {
            const m = +b.dataset.v;
            if (m === s.mode) return;
            busy = true; say('Saving…'); render();
            try {
                const r = await ask(`mode ${s.cid} ${m}`);
                if (r.ok) say(`Mode: ${(MODES.find(([id]) => id === m) || [])[1]}.`, 'ok'); else say(r.rest, 'err');
            } catch { say('The server did not answer.', 'err'); }
            busy = false; await load(); render(); return;
        }
        // 0.3.30 Persona for a Servant made before 0.3.30 (once); Talk language / how often (all Servants)
        if (act === 'persona' && s && !s.persona && !busy) {
            const v = +b.dataset.v;
            busy = true; say('Saving…'); render();
            try {
                const r = await ask(`persona ${s.cid} ${v}`);
                if (r.ok) say(`${s.name} is ${P_NAME.get(v)} now.`, 'ok'); else say(r.rest, 'err');
            } catch { say('The server did not answer.', 'err'); }
            busy = false; await load(); render(); return;
        }
        if ((act === 'tlang' || act === 'tfq') && !busy) {
            const lang = act === 'tlang' ? 1 - talk.lang : talk.lang, fq = act === 'tfq' ? +b.dataset.v : talk.fq;
            busy = true; render();
            try {
                const r = await ask(`talk ${lang} ${fq}`);
                if (r.ok) { talk = { lang, fq }; say(`Talk: ${lang ? 'Thai' : 'English'}, ${(TALK_FQ.find(([v]) => v === fq) || [])[1]}.`, 'ok'); } else say(r.rest, 'err');
            } catch { say('The server did not answer.', 'err'); }
            busy = false; render(); return;
        }
        if (act === 'path' && s) {
            const id = +b.dataset.v;
            if (id === s.path) return;
            busy = true; say('Saving…'); render();
            try {
                const r = await ask(`path ${s.cid} ${id}`);
                if (r.ok) say(`Path: ${pathName(id)}. Servant keeps it on this path from now on.`, 'ok'); else say(r.rest, 'err');
            } catch { say('The server did not answer.', 'err'); }
            busy = false; await load(); render(); return;
        }
        if (act === 'rsreset' && s) {
            const k = b.dataset.v;
            if (!(rsAsk && rsAsk.cid === s.cid && rsAsk.k === k && Date.now() - rsAsk.at < 5000)) {
                const me = rsAsk = { cid: s.cid, k, at: Date.now() };
                say('200,000 zeny! Press Confirm.', 'err');
                render();
                setTimeout(() => { if (rsAsk === me) { rsAsk = null; say(''); if (!busy) render(); } }, 5050);
                return;
            }
            rsAsk = null;
            busy = true; say('Resetting…'); render();
            try {
                const r = await ask(`${k === 'st' ? 'streset' : 'skreset'} ${s.cid}`);
                if (r.ok) { stat = null; sk = null; edit = null; cbStale(s.cid); await loadStatus(s.cid); await load(); say(k === 'st' ? `${s.name}'s stats are back to 1.` : `${s.name}'s skills are reset.`, 'ok'); }
                else say(r.rest, 'err');
            } catch { say('The server did not answer.', 'err'); }
            busy = false; render(); return;
        }
        if (act === 'sload' && s) {
            busy = true; say('Loading…'); render();
            await loadStatus(s.cid); await load(); if (!stat?.err) say('');
            busy = false; render(); return;
        }
        if (act === 'iload' && s) {
            busy = true; say('Loading…'); render();
            await loadItems(s.cid); say('');
            busy = false; render(); return;
        }
        if (act === 'gload' && s) {
            busy = true; say(act === 'gload' ? 'Loading…' : 'Moving…'); render();
            try {
                if (act !== 'gload') {
                    const r = await ask(`${act === 'wear' ? 'wear' : 'takeoff'} ${s.cid} ${b.dataset.v}`);
                    if (r.ok) say(act === 'wear' ? (+r.rest ? `Done. ${r.rest} piece(s) it wore came back to you.` : 'Done.') : 'Back in your bag.', 'ok');
                    else say(r.rest, 'err');
                } else say('');
                await loadGear(s.cid);
            } catch { say('The server did not answer.', 'err'); }
            busy = false; render(); return;
        }
        if (act === 'lapply' && s && lookEdit) {
            busy = true; say('Saving…'); render();
            try {
                const r = await ask(`look ${s.cid} ${lookEdit.hair} ${lookEdit.hc} ${lookEdit.cc}`);
                if (r.ok) { lookEdit = null; say('Saved.', 'ok'); } else say(r.rest, 'err');
            } catch { say('The server did not answer.', 'err'); }
            busy = false; await load(); render(); return;
        }
        if (act === 'create') {
            const name = make.name.trim().replace(/\s+/g, ' ');
            if (!/^[A-Za-z0-9 _.-]{2,23}$/.test(name)) { say('Name: 2-23 English letters, digits, spaces, _ - .', 'err'); return; }
            if (!make.persona) { say('Choose its Persona.', 'err'); return; }
            busy = true; say('Creating…'); render();
            try {
                const r = await ask(`create ${make.job} ${make.sex} ${make.hair} ${make.hc} -1 ${make.lv1 || make.job === 0 ? 1 : 0} ${make.path} ${make.persona} ${name}`);
                if (r.ok) {
                    const cid = +r.rest;
                    make.name = ''; make.persona = 0;
                    await load();
                    if (list.some(x => x.cid === cid)) { tab = cid; sub = 'stats'; }
                    say(`${name} joined your party.`, 'ok');
                } else say(r.rest, 'err');
            } catch { say('The server did not answer.', 'err'); }
            busy = false; render(); return;
        }
    });
    async function gearMove(act, idx, pos = 0) {
        const s = sel();
        if (!s || busy) return;
        busy = true; say('Moving…'); render();
        try {
            const op = act === 'off' ? 'takeoff' : act;   // wear | takeoff | wearbag | unwear | give
            let extra = pos ? ' ' + pos : '';
            if (sub === 'items') { const n = parseInt(amount, 10); extra = n > 0 ? ' ' + n : ''; }
            const r = await ask(`${op} ${s.cid} ${idx}${extra}`);
            if (r.ok) say(op === 'wear' ? (+r.rest ? `Done. ${r.rest} piece(s) it wore came back to you.` : 'Done.') : op === 'takeoff' ? (sub === 'items' ? `${r.rest} back in your bag.` : 'Back in your bag.')
                : op === 'unwear' ? `Taken off, kept in ${s.name}'s bag.` : op === 'give' ? (sub === 'items' ? `Gave ${s.name} ${r.rest}.` : `In ${s.name}'s bag.`) : 'Done.', 'ok');
            else say(r.rest, 'err');
            if (sub === 'items') await loadItems(s.cid); else { await loadGear(s.cid); cbStale(s.cid); }   // gear can bring skills
        } catch { say('The server did not answer.', 'err'); }
        busy = false; render();
    }
    root.addEventListener('dblclick', ev => {
        const el = ev.target.closest?.('[data-dbl]');
        if (el) { ev.preventDefault(); gearMove(el.dataset.dbl, +el.dataset.v); }
    });
    // drag and drop in the Gear tab: from w (worn), b (its bag), m (yours) onto slot / bag / mine
    let drag = null;
    root.addEventListener('dragstart', ev => {
        const el = ev.target.closest?.('[data-src]');
        if (!el || busy) { ev.preventDefault(); return; }
        drag = { src: el.dataset.src, idx: +el.dataset.v };
        try { ev.dataTransfer.setData('text/plain', 'servant'); ev.dataTransfer.effectAllowed = 'move'; } catch {}
    });
    root.addEventListener('dragend', () => { drag = null; root.querySelectorAll('.dropon').forEach(e => e.classList.remove('dropon')); });
    const dropAct = (t, d) => {
        if (!t || !d) return null;
        const k = t.dataset.drop;
        if (k === 'slot') return d.src === 'm' ? 'wear' : d.src === 'b' ? 'wearbag' : null;
        if (k === 'bag') return d.src === 'w' ? 'unwear' : d.src === 'm' ? 'give' : null;
        if (k === 'mine') return d.src === 'w' || d.src === 'b' ? 'off' : null;
        if (k === 'its') return d.src === 'i' ? 'give' : null;                    // Items tab: yours into its potions / ammo
        if (k === 'myitems') return d.src === 'p' || d.src === 'a' || d.src === 'g' ? 'off' : null;
        return null;
    };
    root.addEventListener('dragover', ev => {
        const t = ev.target.closest?.('[data-drop]');
        if (!dropAct(t, drag)) return;
        ev.preventDefault();
        root.querySelectorAll('.dropon').forEach(e => e !== t && e.classList.remove('dropon'));
        t.classList.add('dropon');
    });
    root.addEventListener('drop', ev => {
        const t = ev.target.closest?.('[data-drop]'), d = drag, act = dropAct(t, d);
        drag = null;
        root.querySelectorAll('.dropon').forEach(e => e.classList.remove('dropon'));
        if (!act) return;
        ev.preventDefault();
        gearMove(act, d.idx, act === 'wear' || act === 'wearbag' ? +t.dataset.pos : 0);
    });
    root.addEventListener('contextmenu', ev => {
        const sel_ = ev.target.closest?.('[data-skinfo]');
        if (sel_) { ev.preventDefault(); showSkillInfo(+sel_.dataset.skinfo, ev.clientX, ev.clientY); return; }
        const el = ev.target.closest?.('[data-info]');
        if (!el) return;
        ev.preventDefault();
        showInfo(itemOf(el.dataset.info), ev.clientX, ev.clientY);
    });
    root.addEventListener('scroll', ev => { const k = ev.target?.dataset?.scroll; if (k) scrolls.set(k, [ev.target.scrollTop, ev.target.scrollLeft]); }, true);
    root.addEventListener('mousedown', ev => {
        if (ev.target.closest?.('button[data-act]')) ev.preventDefault();   // no focus on a button: the redraw must not move the view
    });
    root.addEventListener('change', ev => {
        const el = ev.target;
        if (el.dataset?.in === 'job') { make.job = +el.value; render(); }
        else if (el.dataset?.in === 'lv1') make.lv1 = el.checked;
        else if (el.dataset?.in === 'st' && edit) {
            const s = sel(); if (!s) return;
            const i = +el.dataset.i;
            edit.st[i] = Math.max(1, Math.min(s.max[i] || 130, Math.floor(+el.value) || 1));
            render();
        }
        else if (el.dataset?.in === 'tr' && edit) {
            const s = sel(); if (!s) return;
            const i = +el.dataset.i;
            edit.tr[i] = Math.max(0, Math.min(s.tmax[i] || 100, Math.floor(+el.value) || 0));
            render();
        }
    });
    root.addEventListener('input', ev => {
        if (ev.target.dataset?.in === 'name') make.name = ev.target.value;
        if (ev.target.dataset?.in === 'amt') { amount = ev.target.value.replace(/[^0-9]/g, '').slice(0, 5); if (ev.target.value !== amount) ev.target.value = amount; }
    });

    // ---- open / refresh ------------------------------------------------------------------------------------------------
    let poll = 0;
    const editing = () => {
        const s = sel();
        return (edit && s && (edit.st.some((v, i) => v !== s.st[i]) || edit.tr.some((v, i) => v !== s.tr[i]))) || (lookEdit && s && (lookEdit.hair !== s.hair || lookEdit.hc !== s.hc || lookEdit.cc !== s.cc))
            || (sk && s && sk.cid === s.cid && sk.edit && skChanged())
            || root.querySelector('input:focus, select:focus');
    };
    async function refresh() {
        if (!win.isOpen() && !cwin?.isOpen()) { clearInterval(poll); return; }
        if (busy || cb.busy || npcTalk()) return;
        await load();
        if (win.isOpen() && !editing()) render();
        cbRender();
    }
    async function open() {
        if (!inGame) return;
        win.show();
        say('');
        await load();
        if (tab === 'new' && list.length) tab = list[0].cid;
        render();
        clearInterval(poll);
        poll = setInterval(refresh, 3000);
    }
    function toggle() { hideSkTip(); if (win.isOpen()) win.hide(); else open(); }
    win.onClose?.(hideSkTip);   // the 3 s look stops by itself when both windows are closed (refresh)

    const dock = getDock(here('./assets/servant.png'));
    const hIc = dock.add('servant', { title: 'My Servant', icon: here('./assets/servant.png'), order: 50, onClick: toggle });
    const setShown = () => hIc.setVisible(inGame);
    // 0.3.45 HP panel: a small floating list (icon, name, HP, SP) of the Servants that are out, from op vit. Every row
    // has the same size; it is dragged like the launcher button and remembers its place.
    const hud = (() => {
        const KEY = 'ro-servant-hud';
        let st = { on: true, x: 10, y: 200 };
        try { st = { ...st, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
        const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch {} };
        const host = document.createElement('div'), sh = host.attachShadow({ mode: 'open' });
        sh.innerHTML = `<style>
            .p { position: fixed; z-index: 8998; display: none; width: 178px; padding: 5px; border-radius: 12px; border: 1px solid rgba(255, 255, 255, .9); background: rgba(246, 243, 253, .86); box-shadow: 0 3px 10px rgba(80, 70, 140, .35);
                font: 11px/14px "Segoe UI", Tahoma, Verdana, sans-serif; color: #5b5679; cursor: pointer; touch-action: none; user-select: none; -webkit-user-select: none; }
            .p.show { display: block; }
            .r { display: flex; align-items: center; gap: 6px; height: 36px; padding: 0 4px; border-radius: 8px; } .r:hover { background: rgba(255, 255, 255, .7); }
            .r img { width: 28px; height: 28px; flex: none; image-rendering: pixelated; -webkit-user-drag: none; pointer-events: none; }
            .c { flex: 1; min-width: 0; } .t { display: flex; gap: 4px; height: 14px; } .n { flex: 1; min-width: 0; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
            .v { width: 34px; flex: none; text-align: right; font-weight: 700; }
            .b { height: 6px; margin-top: 2px; border-radius: 3px; background: #dcd6ee; overflow: hidden; } .b.s { height: 4px; } .b i { display: block; height: 100%; background: #5fc48f; } .b.s i { background: #6f9bf0; }
            .low .b.h i { background: #e2546f; } .low .v { color: #d4617a; } .dead { opacity: .55; filter: grayscale(1); }
            @container style(--ro-game-cursor: on) { * { cursor: none !important; } }</style><div class="p"></div>`;
        const p = sh.querySelector('.p');
        let vis = false, n = 0, down = null;
        const place = () => {   // on the screen, whatever its size
            const x = Math.min(Math.max(0, st.x), Math.max(0, window.innerWidth - 180)), y = Math.min(Math.max(0, st.y), Math.max(0, window.innerHeight - Math.max(48, n * 36 + 12)));
            p.style.left = `${x}px`; p.style.top = `${y}px`;
        };
        const show = () => { const v = st.on && vis && n > 0; if (v) place(); p.classList.toggle('show', v); };
        p.addEventListener('pointerdown', e => {
            if (e.button) return;
            const q = p.getBoundingClientRect();
            down = { dx: e.clientX - q.left, dy: e.clientY - q.top, x0: e.clientX, y0: e.clientY, moved: false, cid: +(e.target.closest?.('.r')?.dataset.cid || 0) };
            try { p.setPointerCapture(e.pointerId); } catch {}
        });
        p.addEventListener('pointermove', e => {
            if (!down || (!down.moved && Math.hypot(e.clientX - down.x0, e.clientY - down.y0) < 4)) return;
            down.moved = true; st.x = Math.round(e.clientX - down.dx); st.y = Math.round(e.clientY - down.dy); place();
        });
        p.addEventListener('pointerup', e => {
            if (!down) return;
            const d = down; down = null;
            try { p.releasePointerCapture(e.pointerId); } catch {}
            if (d.moved) { st.x = parseInt(p.style.left, 10) || 0; st.y = parseInt(p.style.top, 10) || 0; keep(); } else if (d.cid) openAt(d.cid);
        });
        p.addEventListener('pointercancel', () => { down = null; });
        // a click here must not reach the game (the character would walk there)
        for (const t of ['mousedown', 'mouseup', 'click', 'dblclick', 'contextmenu', 'pointerdown', 'pointerup', 'touchstart', 'touchend', 'wheel']) host.addEventListener(t, e => e.stopPropagation());
        document.body.append(host);
        window.addEventListener('resize', place);
        return {
            get on() { return st.on; },
            set(v) { st.on = Boolean(v); keep(); show(); },
            visible(v) { vis = v; if (!v) n = 0; show(); },
            update(rows) {   // [{ cid, hp, mhp, sp, msp, job, name }]
                if (rows.map(x => x.cid).join() !== [...p.children].map(e => e.dataset.cid).join())
                    p.innerHTML = rows.map(x => `<div class="r" data-cid="${x.cid}"><img alt="" draggable="false"><div class="c"><div class="t"><span class="n"></span><span class="v"></span></div><div class="b h"><i></i></div><div class="b s"><i></i></div></div></div>`).join('');
                rows.forEach((x, i) => {
                    const e = p.children[i], hp = Math.max(0, Math.min(100, x.hp / x.mhp * 100)), sp = x.msp > 0 ? Math.max(0, Math.min(100, x.sp / x.msp * 100)) : 0;
                    const key = `${x.hp},${x.mhp},${x.sp},${x.msp},${x.job},${x.name}`;
                    if (e.dataset.k === key) return;
                    e.dataset.k = key;
                    const src = here(classIcon(x.job)), im = e.querySelector('img');
                    if (im.src !== src) im.src = src;
                    e.className = `r${x.hp <= 0 ? ' dead' : hp < 30 ? ' low' : ''}`;
                    e.title = `${x.name}\nHP ${x.hp.toLocaleString()} / ${x.mhp.toLocaleString()}\nSP ${x.sp.toLocaleString()} / ${x.msp.toLocaleString()}`;
                    e.querySelector('.n').textContent = x.name;
                    e.querySelector('.v').textContent = x.hp <= 0 ? 'Down' : `${Math.ceil(hp)}%`;
                    e.querySelector('.h i').style.width = `${hp}%`; e.querySelector('.s i').style.width = `${sp}%`;
                });
                n = rows.length; show();
            },
            remove() { window.removeEventListener('resize', place); host.remove(); },
        };
    })();
    async function openAt(cid) {
        if (!win.isOpen()) await open();
        if (list.some(x => x.cid === cid) && tab !== cid) { tab = cid; edit = null; lookEdit = null; gear = null; items = null; stat = null; sk = null; skTried = ''; say(''); render(); }
    }
    // 0.3.11 (Sensei): HP / SP / AP bars under each Servant in the game, like the game's own bar under you (it draws
    // none for companions: they get no HP packets). roBrowser's Entity.life (Renderer/Entity/EntityLife.js) is filled
    // once a second from op vit; reached through window.roAgent (the app's agent hook, as other mods do).
    let vitTimer = 0, vitBusy = false, EM = null;
    const entities = () => {
        if (EM) return EM;
        try { EM = window.roAgent?.modules?.EntityManager || null; } catch {}
        if (!EM) { try { if (localStorage.getItem('roAgent') !== '1') localStorage.setItem('roAgent', '1'); } catch {} }
        return EM;
    };
    async function vitTick() {
        if (!inGame || vitBusy || npcTalk()) return;
        const em = entities();
        if (!em && !hud.on) return;
        vitBusy = true;
        try {
            const r = await ask('vit');
            const rows = r.ok && inGame ? r.rest.split(';').filter(Boolean) : [];
            if (r.ok && inGame) hud.update(rows.map(e => { const f = e.split(','); return { cid: +f[0], hp: +f[1], mhp: +f[2], sp: +f[3], msp: +f[4], job: +f[7], name: f[9] || '' }; }).filter(x => x.mhp > 0));
            if (em) for (const e of rows) {
                const [cid, hp, mhp, sp, msp, ap, map] = e.split(',').map(Number);
                const ent = EM.get?.(cid), L = ent?.life;
                if (!L || !(mhp > 0)) continue;
                if (!L.entity) L.entity = ent;
                const apOn = map > 0;
                if (L.display && L.hp === hp && L.hp_max === mhp && L.sp === sp && L.sp_max === msp && L.ap === (apOn ? ap : -1)) continue;
                L.hp = hp; L.hp_max = mhp; L.sp = sp; L.sp_max = msp; L.ap = apOn ? ap : -1; L.ap_max = apOn ? map : -1;
                try { L.update(); } catch {}
            }
        } catch {}
        vitBusy = false;
    }
    api.on('map:enter', () => { inGame = true; cb.hunt = null; setShown(); hud.visible(true); clearInterval(vitTimer); setTimeout(() => { if (inGame) { clearInterval(vitTimer); vitTimer = setInterval(vitTick, 1000); } }, 2000); }, { replay: true });
    api.on('map:leave', () => { hideSkTip(); inGame = false; setShown(); hud.visible(false); clearInterval(poll); clearInterval(vitTimer); if (win.isOpen()) win.hide(); for (const w of [ewin, cwin]) { try { if (w?.isOpen()) w.hide(); } catch {} } });
    api.on('server:event', ({ command, text }) => { if (command === 'servant' && text === 'open' && inGame) open(); });
    api.cleanup(() => { hIc.remove(); hud.remove(); skTip?.remove(); clearInterval(poll); clearInterval(vitTimer); try { stage?.dispose(); } catch {} try { win.hide(); } catch {} for (const w of [ewin, cwin]) { try { w?.hide(); } catch {} } });
}
