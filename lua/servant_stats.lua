-- Servant 0.3.6: a Servant's stats as the game counts them (gear, cards, buffs, passives), for its window.
-- A script can only read the stats you gave it (readparam = sd->status). The server calls a learned skill's
-- `stats` hook at the end of every status calculation (status_calc_bl_main -> skill_lua_stats) with the totals
-- in use; every Servant has Basic Skill (NV_BASIC), so the hook sits there. It runs for every player who has
-- Basic Skill: only companions (char id 95000000 + index) in a party, that npc/servant.txt marked with
-- "on.<char id>" (op status), are written, to the mod store as "tot.<char id>" =
-- "str,agi,vit,int,dex,luk,batk,atk,matk_min,matk_max,hit,flee,flee2,cri,maxhp,maxsp,amotion".
-- The hook only reads `s` (it changes nothing).
local last = {}

skill("NV_BASIC", {
  priority = 10, -- after other mods' stats hooks: it sees their changes too
  stats = function(c, s)
    local u = c.caster
    if u == nil or u.char_id == nil or u.char_id < 95000000 or (u.party_id or 0) == 0 then
      return
    end
    local id = u.char_id
    if store.get("on." .. id) ~= 1 then
      return
    end
    local v = table.concat({ s.str, s.agi, s.vit, s.int, s.dex, s.luk, s.batk, s.atk, s.matk_min, s.matk_max,
      s.hit, s.flee, s.flee2, s.cri, s.maxhp, s.maxsp, s.amotion }, ",")
    if last[id] ~= v or not store.exists("tot." .. id) then
      last[id] = v
      store.set("tot." .. id, v)
    end
  end,
})
