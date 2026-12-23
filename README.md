# Verdanskio — Pure Nostalgia

**[Download the Windows launcher](https://github.com/verdanskio/verdanskio/releases/latest/download/VerdanskioLauncher.exe)** · [All releases](https://github.com/verdanskio/verdanskio/releases/) · [Play in your browser](https://verdanskio.github.io/verdanskio/)

Drop back into Verdansk, fight for the last safe zone on Rebirth Island, or set up a quick Team Deathmatch on Shipment. Verdanskio is a free, fan-made first-person shooter inspired by the original Warzone and Modern Warfare (2019). Play locally against bots without an Activision account or a matchmaking queue.

## 🎮 Choose your map

| Mode | Map | What to expect |
| --- | --- | --- |
| Battle Royale | **Verdansk** | Pick a landing spot, hunt for supplies and take on up to 100 bots across the city and countryside. |
| Battle Royale | **Rebirth Island** | A smaller island with short rotations and frequent close-range fights. |
| Team Deathmatch | **Shipment** | Tight container lanes and fast respawns. |
| Team Deathmatch | **Mos Eisley** | Flank the other team through desert streets and alleyways. |
| Team Deathmatch | **Hoth** | Cross snowy trenches and fight for control of the hangars. |

## ⚡ Why play Verdanskio?

If you miss the MW2019 era, Verdanskio puts classic Battle Royale maps and custom Team Deathmatch arenas in one place. You can play on your own schedule and choose how crowded each match gets.

- **Free to play.** No purchase of Modern Warfare (2019) or separate Warzone installation required.
- **Local matches.** Choose your bot count, set Team Deathmatch score and time limits, and start when you're ready.
- **Classic Battle Royale mechanics.** Open supply boxes, complete contracts, spend cash at Buy Stations and fight for a second chance in the Gulag on Verdansk.
- **Loadout variety.** Choose from over 80 weapons and more than 140 operator variants. Get around by ground vehicle or helicopter.
- **Custom maps.** Take a break from Shipment with a match on Mos Eisley or Hoth.

## 🖥️ Windows — Recommended

[**Download VerdanskioLauncher.exe**](https://github.com/verdanskio/verdanskio/releases/latest/download/VerdanskioLauncher.exe)

Open the launcher, choose your game folder and let it download the game files. Use the launcher to keep your installation up to date. You can also find the latest version on the [GitHub Releases page](https://github.com/verdanskio/verdanskio/releases/).

## 🌐 Browser — Experimental

[**Play Verdanskio in your browser**](https://verdanskio.github.io/verdanskio/)

> [!WARNING]
> Development focuses on Windows. The browser version may be incompatible with recent updates. Some features may be missing, performance may vary, and the game may fail to load. For the best experience, use the Windows launcher.

Use a recent desktop browser with WebGL 2 and hardware acceleration enabled. Choose a username and click **Enter Verdansk**. The first download can take several minutes. Keep the tab open while the game loads.

---

*Verdanskio is an unofficial fan project built with Godot. It is not affiliated with or endorsed by Activision or Infinity Ward. This repository distributes playable builds. The editable project source is maintained separately.*

## Controls

- WASD: move; mouse: look; left click: fire; right click: aim.
- R: reload; 1/2: weapons; 3: fists.
- Shift: sprint; double Shift: tactical sprint; Shift while scoped: steady aim.
- Space: jump/vault, leave plane, deploy/cut parachute.
- Hold C: crouch/slide; Z: prone.
- M / AZERTY comma: full map; backtick/tilde: console; type `help`.
- Escape: pause/settings; V: weapon melee; T: third person and K: noclip require `sv_cheats 1`.

The browser may release pointer lock on Escape or tab changes. Click inside the game to recapture it. Browser-reserved shortcuts remain controlled by your browser.

<details>
<summary>Hosting, technical limitations and previous build notes</summary>

## Hosting

All runtime files are at repository root. `assets.json` lists numbered data chunks, sizes and SHA256 hashes. The loader reconstructs the exported game pack before startup. Keep filenames intact. Serve over HTTP(S), not file://. GitHub Pages can use the main branch/root folder; `.nojekyll` is supplied. No APK, emulator, account login or external game CDN is needed.

## Export differences and limits

This is a browser export of the current native Godot prototype. Terrain uses every fourth source grid sample with tile boundaries preserved. Selected large texture imports are capped for the web; native files are unchanged. Browser defaults use shorter draw distances and shadows off. Resource loading is incremental on the main thread, so large geometry/collision loads may still stutter.

Original speech samples are connected to implemented match events, not the complete native event graph. Native movement/IK, full map POI registration and some source meshes/material bindings remain unresolved. The browser version has additional WebGL/memory limitations; a 120-bot match is not promised.

Use the local export report and browser-test report for the actual checks performed on this build.

## Current browser test

The build reached the main menu and local Verdansk warmup with 21 participants. Pointer lock, map and console input were checked. WebGL draw-buffer warnings remain and rendering/performance are experimental. A full browser match and 120 bots have not been validated. See `build-info.json`.

Audio update: explicit Web Audio sample playback and gesture resume. Actual menu-music output was measured in Chromium; the earlier stream build produced zero output.

## Interaction update - 26 November 2026

- Mouse wheel zooms the tactical map under the cursor. Drag to pan; left-click to place a local ping; right-click to remove it. The recovered original ping image and location/confirmation audio are used. Pings appear on the map, minimap and in the world.
- Coarse original terrain remains visible until the detailed tile is resident, reducing the blue circular holes. Original cloud texture is retained with capped sky fog blending.
- Step traversal and narrow fence detection are improved. A nine-step staircase and 1.5-metre fence passed the GPU fixture; this does not verify every source building or door.
- Original supply-box opening now ejects 3D loot. Nearby supplies enter inventory; use E to take/equip weapons and G to throw a recovered frag model. Movement, outline, pickup and grenade logic are reconstructed Godot behavior. Some pickup material bindings and the original frag detonation sound remain unresolved.
- Normal sprint includes the recovered original static offset plus movement loop.
- Original dust and bullet-hole textures have not been positively identified. No temporary impact textures have been added.

The updated browser reached the menu and Verdansk with no captured runtime/JavaScript errors. Music output was measured above zero. Known WebGL draw-buffer warnings and streaming stutter remain; full-match and 120-bot stability were not tested.

## Equipment, lighting and loading update - 26 November 2026

- Press 4 to insert a plate; hold 4 to repeat. The original raise, insert-cycle and drop clips replace the earlier gesture. The source open, raise, insertion and close sound events follow the recovered animation notifies. The rifle is hidden throughout the action and restored afterward. Inventory changes at the original insertion notify. Fire/reload/weapon switching can interrupt an unfinished plate without spending it.
- G uses the original two-handed mobile frag preparation, hold and throw clips. It does not use a flashbang animation. Quick taps finish preparation before release; holding G cooks the fuse. The recovered original player pin-pull sample and original bounce samples are connected.
- Five original smoke/spark flipbook atlases were recovered through the original frag particle system's material references. Godot emission, blending and timing are reconstructed. Only low-resolution local stream levels were available; the complete original particle graph is not ported. The exact detonation sound and separate pin/lever skin animation remain unresolved.
- Escape > Settings includes a 60-120 degree FOV slider, applied while paused and saved locally.
- Console commands set_night and set_day change actual directional light, ambient illumination, sky exposure and atmospheric scattering. Day restores the stored daytime state. Night is a reconstructed moonlit preset, not an original recovered night map.
- The deployment countdown is 30 seconds. Streaming continues during this time; this does not guarantee every distant asset is resident.
- Collision generation now includes opaque source bark geometry for all 31 imported tree models. Transparent foliage and billboard impostors remain excluded. This validates the model collision builders, not every placement across the entire map.
- Full player movement without jumping previously passed three original stair meshes. The original world waypoint pin and confirmation sound remain connected.

Validation: native GPU action/inventory/interruption and source-effect cleanup fixtures; 31 tree-model collision builders; reversible light changes; paused FOV; browser main menu and Verdansk startup; pointer lock, map, console commands and FOV interaction; nonzero music output. Known WebGL draw-buffer warnings remain. A full match and 120 bots have not been validated.

## MW2019 menus - 27 November 2026

The startup screen now uses the original MW2019 mode-selection background movie and Campaign, Multiplayer and Co-op blade movies. Their positions, invisible hit regions, idle captions and masked 200 ms reveal / 100 ms collapse are reconstructed from the local 1.20 UI scripts. Select Multiplayer to enter the second screen, the tabbed Multiplayer lobby.

Both screens use the actual MW2019 Bio Sans Regular/Bold fonts. The original main-menu theme and 17 original focus, confirmation, back, deny, blade and tab samples were recovered from the local sound banks. The music is imported losslessly; its runtime PCM hash matches the recovered source. The Bink movies were converted to Theora and fully decode-checked.

The Multiplayer lobby offers Play, Weapons, Operators, Barracks, Battle Pass and Store tabs. Quick Play starts the existing local Verdansk prototype; Private Match shows its actual BR map and bot count. Weapons selects the X12 (default), M4 or Kar98k starting weapon. Settings retains graphics, audio, FOV and input options. Keyboard, pointer and gamepad shoulder tab navigation are supported.

This is a reconstruction in Godot, not a complete port of the original UI runtime. The original animated 3D Multiplayer lobby/operator scene is not recovered; its original fallback image is used. Campaign and Co-op gameplay, network challenges, store purchases and a complete original loadout system are not implemented. Not every widget, text effect or submenu has exact original parity.

Validation: native rendered menu snapshots, all three blade videos, lossless music PCM, mode/lobby navigation, controller shoulder tabs, modal focus, Escape, settings and real starting weapon equip. Chromium also reached both new menus and the existing Verdansk scene, and measured audible music. This test does not validate a complete match or 120 bots.
## Drop, pistol and terrain update - 27 November 2026

The default starting weapon is now the recovered X12 / pi_golf17 pistol with its original component meshes, UVs, available textures, source animations and sound samples. Empty reload and last-round fire are connected. The locally available pistol albedos are only 64-128 pixels; this is not a recovered high-resolution texture set. Stationary weapons use recovered moving-idle data; the Kar98k uses shared additive hand/gun motion because a complete Kar-specific idle clip was not recovered.

The altimeter samples the original 4097 x 4097 terrain heightfield under the player, independently of streamed collision loading. It reports terrain distance, not distance to a roof. The airborne loadout panel hides after five seconds. The original sky image is unchanged; cloud cards during the drop reuse that image. Flight runs from DAM toward Prison. Sixty prototype bots are prepared incrementally, frozen during flight, then redeployed after landing using staged clearance checks. They can open shared supply boxes and collect physical loot. This is reconstructed AI, not the native game's complete navigation and event logic.

Original closed-box presence/hum and open samples are connected to supply crates. The source altimeter graphics are used with reconstructed layout. Shader depth bias, terrain coverage and source-height clipping of a specific grass material address observed stretched ground surfaces and z fighting. Explicit caulk/sky helper surfaces are excluded from appropriate visible/collision geometry. Roof-edge vaults can finish in open air while retaining clearance checks. The sky texture itself was not recolored.

Validation: the current browser build reached both menu screens and Verdansk, with a running AudioContext and measured nonzero music. Native component and GPU fixtures passed pistol skinning/audio/reload, source-height sampling, the five-second panel timer, roof-edge vaulting, active idle and depth/grass clipping. Earlier native tests prepared and redeployed all 60 bots. A complete 60-bot browser match and every map location have not been validated; there is no claim of complete original-game parity or 120-bot support.

## Slide, loot and landing update - 27 November 2026

First-person slide: uses original Ghost leg triangles (2674 of the source body's 11755 triangles), original UVs, textures, skin weights and bind poses, driven by sdr_mp_me_strafe_slide_8. The first-person framing is reconstructed. The body also contains a cape that obscured the legs; first-person slide now renders only the existing leg triangles. Full original body remains available in third person.

Bot death: hide the loose weapon immediately, stop firing and collisions, stop the source actor pose, and remove the corpse after eight seconds. The loose receiver now receives its recovered M4 albedo instead of rendering white. Physical drops use recovered weapon, armor plate, ammo, cash and grenade meshes. Inventory is dropped once; collected cash/ammo/plates/grenades are retained in the quantities on the bot. The default prototype bot has M4, 60 ammo, one plate and one grenade. Loot collection uses the existing physical pickup path.

Eliminations award +100 XP once, including melee/grenade kills, with a HEADSHOT label for a fatal headshot. Bullet headshot attribution is cleared for other damage types. The XP value is the requested local rule, not a recovered original native score table. Font assets are original; notification layout/timing and the offline combat rules are reconstructed in Godot.

Audio: the existing recovered ui_hitmarker_classic and armor-break samples remain connected. mp_hit_alert_headshot was found twice in ingame_shared_mp.ff.raw, at offsets 60677956 and 62594036, but its encoded sample reference is not yet resolved. A distinct original kill/headshot cue is NOT claimed recovered; no synthetic replacement sound has been added.

Landing: wait briefly before incremental bot activation, stagger target decisions and source animation advancement, simulate distant bots at 15 Hz and close bots at 30 Hz with distance-preserving movement. Source collider triangles are partitioned into batches of at most 2048 triangles per BVH build. Continuous swept ballistic rays adapt their subdivisions to a 1 cm parabolic chord-error bound rather than performing four identical near-linear sweeps each normal frame. NPC bullet pressure is bounded separately from player shots. Inactive prop/model/collider and world texture-cache references are released during streaming.

Tests: source slide rendered on NVIDIA/OpenGL; inventory/death/XP fixture passed; exact collider triangle preservation passed. Real Verdansk loaded, prepared and redeployed all 60 bots in the headless native fixture. In one local comparison the 95th percentile activation frame changed from 64.81 ms to 22.041 ms (median 16.658 ms). These timings are a local headless measurement, not a guarantee for all browsers or a completed battle royale match. See artifacts/landing-budget-profile.json for the current measurements. Chromium also completed the 60-bot preparation, flight, fall, landing and staged activation, and rendered first-person slide legs without script/JavaScript errors. During the browser landing/activation sample, frame timing was median 16.7 ms, 95th percentile 33.4 ms and maximum 350 ms. Occasional asset-loading spikes remain; a full match was not completed.

## Local username start screen — 2026-11-28

The browser starts downloading the engine and map files when the page opens. Choose a local username and press **Enter Verdansk** to open the main menu. There is one username field, no email or password. The name is saved in this browser's local storage and used by the lobby, identity panel and match HUD. It is a local display name, not an Activision account or a globally reserved username.

The dark two-column start screen follows the supplied reference style and uses recovered menu fonts and a recovered background. The page fills the browser viewport. Validated in Chromium: automatic preload before clicking, empty-name validation, main-menu launch, saved name restored on reload, and full-size canvas at 1440×900.

## Gameplay and asset update — 2026-11-28

This release includes the current gameplay changes, alongside the Verdanskio username page:

- Corrected loading-screen columns, original loading artwork, moving background and completion cue.
- Higher-resolution original hand textures, recovered fist locomotion and separate left/right punches.
- Grenade model attached to the animated palm; quieter, non-stacking prone audio; faster semi-automatic X12 input.
- Directional parachute hand poses; fall damage and upward ascender interactions with recovered models, animations and attach/detach sounds.
- Original resident MW2019 bullet-hole mask and small original-texture muzzle smoke.
- Separate close-up weapon rendering to improve world-camera depth precision.
- Recovered 2048px original MW2019 Verdansk HDR sky, preserving original texture data with explicit preview exposure normalization.
- Developer console using the recovered MW2019 developer font, command history and completion.
- Aircraft drops gated on completed narration, spread over the moving Dam-to-Prison flight route with distributed landing targets and original red-trail density.
- Local bot navigation generated from recovered collision geometry.

Validation: script compilation; three loading-screen resolutions; rendered loading screen and HDR sky; palm attachment; fist motion and pistol timing; fall-damage/parachute protection; aircraft narration gate, actual plane exits and target separation; navigation around a wall; Chromium main-menu, map, 60-participant flight and deployment smoke test.

Remaining fidelity limits: traversal/fall constants and parts of the animation controllers are reconstructed, not the original native engine. The navigation mesh is generated from recovered collisions; the original WZM navmesh binary has not been recovered. The precise aircraft horn remains unidentified and is not substituted. Bullet marks currently use the original resident 32px mask, not its unrecovered full 512px streamed atlas. This update does not establish that every terrain overlap, texture discrepancy or performance hitch is resolved. Chromium still reports the pre-existing WebGL draw-buffer warnings; these are recorded separately from script/JavaScript errors. During the unattended drop test the player was eliminated after landing, so post-deployment input dispatch is not a successful live-combat validation.

Application icon placement: the Modern Warfare executable icon is used only for the browser tab and retained for the Windows application/export icon. It is not displayed inside the main menu.

Fullscreen menu correction: header/footer background bands and full-screen shades extend to the viewport edges while menu controls retain their reference layout. Checked at 1920x1003, 1920x1080, 2560x1080, 1280x1024 and 1280x720, including resizing between those dimensions.

## Startup, private match size, sky compatibility and pickup feedback

The startup card now uses the supplied Activision/studios image, with 24 source pixels removed from each side. The card replaces the Godot boot image and also covers browser engine startup. Browser-tab and future Windows application icons retain the Modern Warfare icon; that icon remains absent from the main menu.

Private Match has left/right buttons for **0 through 125 bots**, with the chosen value saved in local settings. The actual match preparation target, countdown population display and loading progress use that value. Native preparation of all 125 actual bot actors was verified; a complete 125-bot match was not tested. Chromium selected two bots through the new buttons and prepared that exact count.

The same recovered **2048x2048 original MW2019 sky_mp_donetsk** texture now uses standard RGBA8 sqrt-RGBM storage instead of a floating-point texture. It is a format conversion of the original HDR pixels, not a replacement cloud image. Source provenance records the quantization error and original HDR hash. Native exposure calibration remains unresolved. Chromium with floating-point linear-filter extensions deliberately unavailable rendered the original clouds rather than an all-white sky. Three native camera directions were also checked.

Crate rewards eject after 0.18 seconds instead of 0.32, with a lower upward impulse and faster downward acceleration. Items become interactable after 0.20 seconds. Collection now dispatches the recovered original **br_pickup_generic** cue, or the original **grenade_pickup** cue for grenades. The imported PCM matches the recovered source sample hashes; a failed or duplicate collection does not play or award the item again. Category-specific aliases take priority when available, with the original generic cue as fallback.

The previous fullscreen menu-band correction remains included. Existing terrain/rendering fidelity limitations, collision-derived navigation and the unidentified aircraft horn are unchanged. The pre-existing Chromium WebGL draw-buffer warnings remain recorded separately from script/JavaScript errors.

## Browser audio, tactical sprint and texture filtering update

Browser audio voices explicitly use sample playback. The custom engine JavaScript now runs forward loops natively in Web Audio rather than restarting them from main-thread ended events, and shares decoded sample buffers between independent playback nodes instead of copying PCM for each shot/footstep. A Web Audio compressor protects the final mix because native Godot bus effects do not process samples. The sample driver also preserves append order when adding audio buses, preventing a circular Master route. Original audio samples remain unchanged.

An automated AudioWorklet regression measured continuous audio during a forced 1.8-second main-thread stall: zero silent blocks after the fix, versus silence throughout the measured stall with the former streaming path. Repeated playback also verified decoded buffer reuse. A complete exported game was checked in Chromium through menu, map loading and aircraft deployment, including a forced stall while actual menu audio played. These are measured continuity checks, not a claim that every device/browser has been audibly evaluated.

The original single-pistol golf17 tactical sprint transition and static additive pose have been recovered and are now composed with its original loop. A native render shows the pistol raised in one hand. Native weapon IK/mask fidelity remains incomplete.

The loading-screen lower gradient spans the viewport and fades in without inset panel edges. Browser terrain now retains the existing source 1024-pixel color layer array and intermediate meshes derived from the original full 4097-height field. Mipmaps are generated for 1690 world/prop texture imports. Three rooftop source textures retain their full available resolution and preserve RGB in alpha-zero pixels. Source pixel values and mip chains were verified from the exported pack.

These changes improve filtering and source-data retention. The original terrain micro-blend shader and some material/mesh fidelity issues remain unresolved; this release does not claim an exact reconstruction of every surface. Existing WebGL draw-buffer warnings remain recorded separately from script/JavaScript errors.

## Playtest and source-material tuning update

Automated browser rounds were played through the regular menu, five-bot private match, briefing, aircraft exit, parachute, landing and combat. Rounds ended in defeat; this does not claim a victory, balanced AI, or a full-map/125-bot endurance test. The final standalone build was tested without an external patch and without script/JavaScript errors.

Short mouse clicks are now retained between physics ticks, with expiry and freefall guards. One combat test changed from seven dispatched clicks producing no shots to seven actual shots and seven consumed rounds. Separate tests cover X12, M4 and Kar98k and prevent duplicate shots. The HUD weapon silhouette waits for a calibrated source sight before accessing bones. Buffered jumping retries contextual wall mantling, verified against a 1.2-metre wall and ordinary jumping.

A profile identified synchronous SCISSOR_TEST queries as a browser-driver bottleneck. The frontend now tracks that capability through real enable/disable calls and resets it on context restoration. WebGL1/WebGL2 tests verify pixels, capability queries and lost/restored contexts. A stationary post-round comparison retained 823 draw calls and improved median FPS from 38 to 47.5; this is one measured scene, not a frame-rate guarantee for every map or device. Graphics quality and source textures are unchanged by this optimization.

All 2577 exported prop models retain source-matching primary UVs. Missing original vertex-color and secondary-UV streams were restored to 1267 models; imported mesh attributes were verified. A world audit matched 230 exported tiles, 40261 surfaces and 5288142 vertices to original source UV data. A limited two-layer material reconstruction is enabled only for the verified source technique family; the full native material and terrain micro-blend shaders remain unresolved. This is not a claim that all garage, rooftop or terrain surfaces now match the original game.

Original pistol animation keyframes and recovered audio samples are retained. Movement constants, weapon damage/spread, native IK masks and some shader operations remain reconstructed rather than fully recovered native code. The final pack contains 12257 payloads verified against original or corrected file hashes.

## Windows runtime update

[Download the Windows runtime update](windows-runtime/Verdanskio-runtime-update.zip). Extract into an existing Windows installation and keep its current gameplay pack, Weapons.pck and addons. This is an executable update, not the complete game. The Windows runtime now uses a verified release build. Dense areas remain demanding; no fixed FPS is guaranteed.

## Windows update — 2026-12-16

2026-12-16 — Windows Verdansk visibility and combat update

Fixed the reproduced black-player lighting problem with LIGHT REFLECTIONS enabled: the probe no longer replaces the environment's diffuse ambient light with a black capture.
Original world geometry is partitioned into visibility cells without removing source triangles or collisions. Range checks include each part's extent so long nearby walls do not disappear because their centre is far away. Grounded players keep original building detail. Bot navigation now collects nearby original static geometry instead of repeatedly parsing the entire world.
Actual TDM and Battle Royale kills show the defeated bot's name and a recovered calling-card texture at the bottom of the screen. Fixed opposing-leader Kingslayer checks, stacked animated yellow feedback, lead-announcer spam, Shipment tactical map/ambience, shell-by-shell shotgun counts, and original shotgun/tactical reticle pixels.
Weapons: one selectable RPG, bare Kar98k native irons/reload clips and five-round capacity, five reconstructed cartridge surfaces on original animated attachment bones, recovered crossbow arms/wire, and 75 original MW2019 M13 audio recordings for M13B. New MW2019 gasmask geometry uses recovered original lens opacity. Fixed immediate pickup gesture, duplicate removal, ladder mounting through walls, forward ladder jumps, once-only BR inventory drops, gulag countdown capture conditions and yellow ping beam.

Windows release validation: normal loading, 100 bots, aircraft/drop, physics enabled and 120 seconds of controller-driven walking/sliding. Real TDM and BR kill cards verified. During that randomized walking route, median of per-second median frame times was 28.980 ms; worst per-second median 49.791 ms. One isolated 1021.234 ms frame remained. Dense areas and short spikes remain; this is not a fixed-FPS or stutter-free guarantee. GPU: RTX 2070 SUPER, 1280x720, 50% render scale, 150 m world / 50 m props, low settings. Other routes/hardware can differ.
All active pack checksums, unchanged baseline entries, original project settings, source/mirror/native-test game-payload parity and complete physical-file privacy scans passed. Original release executable and offline Weapons.pck unchanged. Browser and Steam Deck playability were not tested in this Windows-focused update. Recovered assets use Godot integration adapters; full proprietary shader, UI animation and audio mixing graphs are not ported.



## Windows update — 2026-12-16

2026-12-16 — Windows full-map building visibility update



Distant building geometry now remains visible across the entire Verdansk map. Loading a nearby tile no longer removes the rest of that tile's distant buildings. The global layer preserves all 3,307,609 resident source building triangles while using simpler distance materials; the old geometric simplification could erase whole facades, including Stadium. Another 1,046 architectural model types remain represented in 383 distant chunks. The global layer finishes loading before gameplay begins. Exactly 28,086 duplicate model-and-transform placements were collapsed; every unique pose and all dynamic doors remain.



Terrain distance meshes now have bounded height error (0.5 m midrange / 2 m far range) and original shared border samples. Fine terrain keeps its original geometry. Native portal/bridge cuts are retained. Some native cutout replacement surfaces remain unresolved; this update does not claim that every terrain gap or material difference has been fixed.



Drivers cannot insert armor plates; passengers still can. Switching into the driver seat cancels an uncommitted plate without spending it. Vehicle view-pings exclude the occupied body and all child collision/interaction objects, including automatic nearby-vehicle tagging. Plate artwork stays hidden during the original parked/grab transition and its top grip follows the animated fingers. Gas incoming/moving/relocated notices now show recovered original MW2019 biohazard/warning artwork instead of a plain centre text label; layout/timing remain a local adapter.

Both Kar98k variants register and finish their full bolt cycle after each shot. Six original bolt notifications and fourteen original reload notifications per variant are routed to their corresponding recovered WZM sounds. Reconstructed cartridges follow the original animated tags and align their rims with the actual native stripper-clip rail. Pings work in the actual movement-locked aircraft phase and can intersect original distant terrain without streaming all collision meshes.



Windows release test: complete global layer, 100 bots, ordinary aircraft/drop, physics enabled and 120 seconds of walking/sliding. Median of per-second frame medians 31.198 ms; worst per-second median 73.956 ms; largest isolated frame 183.623 ms on that route. RTX 2070 SUPER / 1280x720 / 50% render scale / 150 m detail / 50 m props / low settings. Other routes/hardware can differ; short spikes remain possible. Browser and Steam Deck playability were not tested.



Source and playable-data privacy/integrity audits passed. Official Windows executable and offline Weapons.pck unchanged. Native material, audio-mixing and animation graphs are not fully ported.





## Windows update — 2026-12-17

2026-12-17 — Windows Hoth Team Deathmatch

HOTH is available through Local Multiplayer > Private Match > Game Setup > Map. Hovering/focusing HOTH displays its own preview. The map uses original Battlefront II Classic Hoth meshes, texture pixels, native indexed terrain/cutouts, collision data, source steam/snow/mist placements, original Hoth ambient loops and the original Hoth music segment selection. The Verdansk skybox is used as requested. Coalition starts in the snowspeeder hangar; Allegiance starts beside the original AT-AT placements. Original AT-AT idle and vehicle source animation clips are retained. The vehicles are map landmarks, not new driveable Battlefront vehicles.

Faction names now appear above the corresponding Team Deathmatch scoreboard logos. Allegiance remains red. Hoth routes retain distinct native planning layers instead of replacing identically named hubs from different layers. Import handedness and native primitive orientation are corrected; the map and its collisions are resident before play.

The official Windows release test verified map/menu selection, match start, autonomous bot movement and gunfire, native music, ambience and effects. Local Godot adapters implement TDM, AI, rendering, particles and mixing; complete original engine graphs are not ported. Existing Verdansk terrain replacement surfaces and material differences remain unresolved. Frame spikes can still occur and other routes/hardware can differ. Browser/Steam Deck gameplay was not tested.

Private source and public playable-data integrity/privacy checks passed. The pinned Windows executable and Weapons.pck are unchanged.


## Windows update â€” 2026-12-17

2026-12-17 — Windows Verdansk distance visibility and native doorway repair

Original source textures are now resident across 231 BSP tiles and 756 architectural/door chunks before aircraft gameplay. This retains 60,041 source placements, including all 2,798 supported door placements. The distant source albedo layer uses 128px textures; full local material detail remains streamed. Distant geometry is render-only and never supplies simplified collision meshes.

Restored model bounds now support both original source-unit extents and recovered native metre-space mesh bounds, so restored walls, roofs, stairs and tunnel parts also enter the resident layer. Missing imported LODs are generated for distant rendering only; full local source geometry and its collisions are retained.

The root cause of nearby buildings changing into sealed shells was a second set of 307 merged-map model types (435 source placements) being loaded on top of the original source world. These shells are now excluded from local rendering and physics; proper source buildings remain globally resident. A full-game capsule probe identified model33652 as a remaining obstruction even after the real door opened.

Eleven verified native dynamic door entrances also had static facade planes obstructing opened leaves. Exact source-transform apertures now match between rendering and original collision triangles; capsule passage checks changed from blocked to clear at all eleven. Existing hospital access remains clear. The native dynamic-placement audit covers 1,547 leaves. Broader decorative/static placements are not automatically carved through unrelated walls without verified interiors.

Windows bots no longer repeat their collision/AI catch-up steps several times within a single rendered image during overload. Elapsed movement time is retained and reset phases are staggered; collisions, simulation and rendering remain enabled. A repeated dense100bot diagnostic kept all actors active and moving and measured the effect of only this guard. This diagnostic is not a general gameplay-FPS promise. NPC distance LODs are cached from the same source vertices while preserving the original compressed full-detail vertex, attribute, skinning and full-index buffers. The original source head/body bind and animations are verified in the official executable. Player and lobby full-detail source models are retained. The resident source material also now preserves the existing source-world height discard.

The official Windows release test covers a normal aircraft drop and 120 seconds of grounded movement with 100 bots. Existing Hoth functionality is retained. Original terrain replacement surfaces, complete native engine material/physics graphs and frame spikes remain unresolved. This update does not claim every decorative doorway is enterable or all frame drops are fixed. Browser/Steam Deck gameplay was not tested. Private source and public game-data integrity/privacy checks passed; the executable and Weapons.pck remain unchanged.


## Windows startup update - 2026-12-17

2026-12-17 - Windows intro and menu readiness fix

Unavailable optional operator downloads no longer prevent a visible native menu. The prepared bundled preview remains available while saved selections are retained. The selected optional operator retries when entering the lobby. Early skip input is remembered until local menu preparation finishes. Full playback also transitions to the menu. Both paths were checked with the official Windows executable and saved optional selections; Hoth remains visible in map selection.


## Windows match loading update - 2026-12-17

2026-12-17 - Windows operator completeness and match crash repair

Native packaging no longer implies that all optional operator files are present. First-person hands, legs, body, head, material data and referenced texture files are checked together. Native match entry uses a complete resident operator; an unavailable saved cosmetic choice is preserved while a bundled operator is used for that match. First-person hands, third-person body and action voice resolve through the same fixed match identity. The previous missing-hands access violation was reproduced through the ordinary menu. Shipment, Hoth, Mos Eisley and Verdansk are tested through menu entry with the saved optional selection. Earlier startup skip fixes and map contents are retained.

</details>
