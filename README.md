# Medivac Militia

A VR light-gun rail shooter. You ride with an armed medical rescue squad through Neo Kowloon Arc, a sun-bleached megacity, from a desert motel to Arc Tower. Hold the line behind cover, beat the clock and get the civilians out alive.

## Play
- **Quest (VR):** open the GitHub Pages link in the Meta Quest Browser and press **ENTER VR**. Your right hand is the gun and your left hand holds a riot shield (swap hands in the headset menu). The trigger fires. Squeeze grip or point at the floor to reload. Physically crouch behind the barricade to duck: you can't be hit, and your pistol reloads.
- **Desktop:** pick a mission and click **PLAY ON DESKTOP**. Mouse aims, click fires, R reloads, hold **Space** to duck, hold **Shift** to raise the shield, M toggles music, Esc opens the menu.

## Missions
1. **Dune Rest Extraction** (morning): clear the desert motel. Boss: GRISTLE.
2. **Skyway Lockdown** (noon): fight along the elevated highway. Boss: WASP QUEEN, a heavy drone.
3. **Market Street Triage** (golden hour): civilians everywhere, watch your fire. Boss: KIKO BOOM, a grenadier.
4. **Rooftop Relay** (sunset): snipers on the rooftops. Boss: KESTREL, who changes perch.
5. **Arc Tower Siege** (dusk): everything at once. Boss: HEX-9 ENFORCER.

## Tower Run (roguelike)
Fight up 20 floors of Halcyon Stack, a locked-down residential tower built around an open central shaft, to get a wounded witness to the medivac on the roof.
- **One run, 3 lives, no continues.** Your best floor and score are saved.
- **A new maze every run:** each floor is a 12 by 12 grid of rooms around an open central shaft, with a corridor loop, two switchback stairwells (north and south, climbing in opposite directions) and a lift in front of each. Dice decide every wall (solid, doorway, smashed through or gone), which corridor cells are barricaded, whether each stairwell has collapsed, whether each lift works, and how many holes are broken into the ceiling. Every floor is always connected. See the floor dice data sheet for every roll.
- **Pick your way up** by shooting a sign: the other stairwell, a working lift, or a hole in the ceiling (climb a ladder up through it). The rail winds through flats and corridors on the cheapest path, and long routes break into up to 3 fights per floor, with a new choice after each.
- **Shortcuts:** a lift skips the rest of the floor (+1000, but an elite ambush and no perk), a clear stairwell can be sprinted 2 or 3 floors, and stacked ceiling holes climb 2 floors. Skipped floors earn no Supply, score or perks, and shortcuts never skip a lieutenant.
- **Floor events:** blackout (lit only by red emergency lights), lockdown (shorter timer, bigger bonus) or a sniper nest across the shaft.
- **Perks** every other floor and after each boss: medkit, riot plating, comms relay (+time), trauma vest, speed loader, hollow points, scavenger, steady nerves, **Guardian Angel** (each civilian survives your first stray hit) and **Bullet Time** (once per fight press A or X, or Q on desktop, to slow time for 4 seconds, 6 at level 2).
- **Pistol Upgrade** perk card: each pick rolls one random upgrade for the Kitsune KP-9 from a pool: Extended Mag (+2 rounds, up to 5), Quick Mag (15% faster reload, up to 5), Hot Loads (+40% damage, up to 5), Armour Piercing (+50% vs armour and bosses, up to 5), Suppressor (quiet, one fewer enemy each fight, 1), Rapid Fire (full auto, then faster, up to 2) and Smart Link (aim assist, 1). Maxed upgrades leave the pool.
- **Bosses:** a Kilnborn lieutenant on floors 5, 10 and 15, in a random order each run, and the Kiln King on floor 20.

### Squad Base (progress between runs)
Every Tower Run earns **Supply**, and you keep it when you die. You earn it for floors climbed, score, rescues, lieutenants killed and reaching the roof. Spend it at the Squad Base before each run:
- **Permanent upgrades:** Field Training (+lives), Shield Workshop, Armourer (+pistol rounds), Intel Desk (+time per floor), Quartermaster (more crates), R&D Lab (unlocks 4 locked perks), Recruiter (fewer quirks) and Stairwell Keys (start from floor 6 or 11 once you've reached them).
- **Recruits:** pick 1 of 3 random medics. Each has a trait (Tough, Steady Hands, Quick Hands, Hoarder, Bruiser, Scrounger, Sharpshooter or Lucky) and sometimes a quirk (Glass Jaw, Shaky, Impatient or Butterfingers).
- **Memorial:** fallen medics are listed with the floor they reached.

## Story missions
Each mission is its own place: a desert motel strip, a jammed elevated skyway, a night market street closed to traffic with rows of yellow canopy stalls down the road and cars parked along the kerb, a rooftop run where snipers fire from balconies across the alley, and the plaza at the foot of Arc Tower. Between fights the squad moves cover to cover: the rail weaves left, right and forward, pausing behind cover on the way, and never passes through anything solid. Your cover at each stop is part of the scene, and the rail steps around it when you move on. Enemies stand up from a crouch or step out from behind cover, and always have a clear line of fire to you. Medivac squadmates and carriers work the scenes with you. Clearing a mission plays a 6-panel comic page that leads into the next one.

## Debug mode
Turn it on with the DEBUG button on the menu (in VR it's under Reset Height). In a mission or Tower Run, look straight down for two targets on the floor: shoot **SKIP** to jump to the next mission or floor, and **GOD** to toggle invulnerability. On desktop, N skips and G toggles god mode while debug is on.

## Enemies
Grunts, red-armoured elites, rushers who charge in for melee, armoured heavies, snipers with laser sights, drones and grenadiers. Grenades can be shot out of the air. An enemy with a red **!** is lining up a danger shot that always hits: duck or block it with the shield.

## Arcade rules
- Each area has a countdown. Run out and you lose a life. Leftover seconds become bonus points.
- **Armoury** (all original designs): you start with the **Kitsune KP-9** smart pistol. Shoot weapon crates for the **Thunderhead .50** heavy revolver, **Sparrowhawk MP-4** SMG, **Breaker 12** pump shotgun, **Squall AR-7** assault rifle or **Grindhouse M90** light machine gun. Crates turn up at random spots and enemies sometimes drop their gun. Each one comes with a spare magazine (reload with grip, R or right-click; it reloads itself when empty). Picked-up guns are two-handed: the shield is stowed and both hands go on the gun until you're back on the pistol. Every gun has a small display showing its rounds left and spare mags.
- The riot shield is strapped across your forearm, and in VR the HUD sits on its inner face just under the top bar: raise your arm across your face to block bullets and grenades. Cracks spread across it as it takes hits, and it shatters if it takes too much and recovers much faster while you're in cover.
- **Cover matters:** duck behind the barricade at each stop to dodge every shot and reload. Stay up for more than 3 seconds and you're EXPOSED: enemies start finding their aim.
- **Body armour** soaks 3 hits before it breaks and drops off. Shoot a green armour crate to strap on a fresh set.
- Every route and perk choice has a 5 second timer.
- Red markers at the edge of your view show where off-screen shots are coming from.
- **Reset height:** press B or Y, or click a thumbstick (also on the main menu in VR).
- Scoring: body 100, headshot +200, Justice Shot (hit their weapon) 500, all multiplied by combo. Shooting a civilian costs 1,000 and a life. A clean area gives a PERFECT bonus.

Built with Three.js and WebXR. One HTML file, no build step.
