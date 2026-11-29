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
- **Every floor has the same plan:** an open central shaft ringed by a corridor loop, apartments on the outside, and a stair core and a lift core at each end. You arrive by one stairwell and leave by the one on the far side, so every floor is a crossing.
- **Pick your route** by shooting a sign: the **East** or **West Hall** (corridor over the shaft, crossfire from other floors, guaranteed weapon crate) or the **East** or **West Flats** (walk-through apartments joined by broken walls, close quarters, rescues pay double). Barricades and rubble close some routes each floor.
- **Shortcuts:** sometimes the **Lift** is running (skip a floor, but you step out into an elite ambush and get no perk), and sometimes the **stairwell is clear** (sprint up 2 or 3 floors with no fights, but you earn no Supply, score or perks for the floors you skip). Shortcuts never skip a lieutenant.
- **Floor events:** blackout (lit only by red emergency lights), lockdown (shorter timer, bigger bonus) or a sniper nest across the shaft.
- **Perks** every other floor and after each boss: medkit, extended mag, riot plating, comms relay (+time), trauma vest, speed loader, hollow points, scavenger and steady nerves. They stack for the whole run.
- **Bosses:** a Kilnborn lieutenant on floors 5, 10 and 15, in a random order each run, and the Kiln King on floor 20.

### Squad Base (progress between runs)
Every Tower Run earns **Supply**, and you keep it when you die. You earn it for floors climbed, score, rescues, lieutenants killed and reaching the roof. Spend it at the Squad Base before each run:
- **Permanent upgrades:** Field Training (+lives), Shield Workshop, Armourer (+pistol rounds), Intel Desk (+time per floor), Quartermaster (more crates), R&D Lab (unlocks 4 locked perks), Recruiter (fewer quirks) and Stairwell Keys (start from floor 6 or 11 once you've reached them).
- **Recruits:** pick 1 of 3 random medics. Each has a trait (Tough, Steady Hands, Quick Hands, Hoarder, Bruiser, Scrounger, Sharpshooter or Lucky) and sometimes a quirk (Glass Jaw, Shaky, Impatient or Butterfingers).
- **Memorial:** fallen medics are listed with the floor they reached.

## Enemies
Grunts, red-armoured elites, rushers who charge in for melee, armoured heavies, snipers with laser sights, drones and grenadiers. Grenades can be shot out of the air. An enemy with a red **!** is lining up a danger shot that always hits: duck or block it with the shield.

## Arcade rules
- Each area has a countdown. Run out and you lose a life. Leftover seconds become bonus points.
- **Armoury** (all original designs): you start with the **Kitsune KP-9** smart pistol. Shoot weapon crates for the **Thunderhead .50** heavy revolver, **Sparrowhawk MP-4** SMG, **Breaker 12** pump shotgun, **Squall AR-7** assault rifle or **Grindhouse M90** light machine gun. Each one has its own ammo icons on the HUD, and you go back to the pistol when it runs dry.
- The shield blocks bullets and grenades, but it cracks if it takes too much and needs a few seconds to recover.
- Scoring: body 100, headshot +200, Justice Shot (hit their weapon) 500, all multiplied by combo. Shooting a civilian costs 1,000 and a life. A clean area gives a PERFECT bonus.

Built with Three.js and WebXR. One HTML file, no build step.
