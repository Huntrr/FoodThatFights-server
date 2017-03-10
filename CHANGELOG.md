# Change log
All notable changes will be (to the best of my ability) documented here.

## [Unreleased]
### Changed
 - Walls widened in The Pantry
 - Camera shifted back in The Pantry
 - New music tracks (by Kevin and Finn)


## [0.3.3] - Adorable Anchovy - 2016-09-12
### Added
 - New stage: The Pantry (shelves)

### Changed
 - Decoupled gamemode data from phone client so the Unity server can dictate
   available gamemodes (makes modes more accessible to a future modding
   update and makes it easier for me to add new modes)
 - Overhauled camera zoom movement. Should get a better experience with >1
   players now.


## [0.3.2] - Angry Anchovy - 2016-08-19
### Added
 - Support for home screen icons on iOS and Android
 - Added an arrow and help text to the controller to help players orient
   their phones

### Changed
 - Changed textures on the RoundTable model
 - `LevelInfo` now supports setting of level-specific kill plane distances
 - Camera stops tracking players when they are behind the camera
 - Camera speed determined by how far it has to move to catch up to players

### Fixed
 - Bug on Android where accelerometer data doesn't get sent to server
 - Same bug, prevents Android users from jumping
 - Fixed null pointer bug with Tot Bomb despawn


## [0.3.1] - Abrupt Anchovy - 2016-08-15
### Added
 - Short invulnerability period after recovering from a knockout
 - Added global kill planes in all direction (to the sides and above)
 - Adds cost to ACTIVATE Chip's ice walk ability (nerfs Chip overall)
 - Added an `AllCharactersLoaded():void` hook to the GameMode API

### Changed
 - Control curve switched to a tweakable cubic function
 - Default gravity set to 64cm/s^2
 - Knockout time shortened
 - Greatly reduced stamina cost of jumping in-line with playtests
 - Tweaked mango physics
 - Modified KotD so the pickle only spawns once all players have spawned
   (this fixed a problem with more than 7 players where the pickle would clip
   spawning players)
 - Reduces cost to activate Say Cheese!'s cheese string

### Fixed
 - Fixed a bug where Tate's bombs no longer despawned on death
 - Fixed a bug where Say Cheese! was unable to swing when attached to
   rigidbodies


## [0.3.0] - Antsy Anchovy - 2016-08-14
### Added
 - Electron to package the Node server into a single executable
     - The Electron app includes a single BrowserWindow with console readout
 - Adds various game modes: King of the Dill, Catch the Ketchup, and Race
 - Adds sfx for jumping


## [0.2.7] - Articulate Apricot - 2016-08-12
### Added
 - New playable character: Chip the Ice Cream Sandwich
     - Special is "Cool Walk" where he walks on ice.
 - Gravity level now controllable from the game lobby


## [0.2.6] - Absurd Apricot - 2016-08-11
### Fixed
 - Numerous tweaks to the physics systems and collision mechanics


## [0.2.5] - Academic Apricot - 2016-08-10
### Added
 - A user accessible application-wide options menu for changing volume,
   resolution, quality, and various other visual effects toggles

### Fixed
 - Solved issue with Hot Diggity breaking the physics system on respawn


## [0.2.4] - Agreeable Apricot - 2016-08-10
### Added
 - Teams and colors

### Changed
 - Overhauled the Character and Level loading system so adding new stages and
   characters will be easy in the future.
     - All level and character info now stored in Unity application
     - Added side effect of allowing multiple versions of the game (with
       different characters/stages) to be run off the same version of the
       server
 - Controller made more responsive


## [0.2.3] - Acidic Apricot - 2016-08-08
### Added
 - Damage dealt to players upon being hit
 - Objects now "thump" when they collide
 - General sfx added (when special abilities are used, etc.)

### Fixes
 - Damage percent option in lobby menu now accurately affects gameplay


## [0.2.1] - Audacious Apricot - 2016-08-08
### Added
 - Boombox framework for working with ambient music loops
 - Kevin MacLeod produced music loops

### Fixed
 - Multiple bugs with Hot Diggity's Ketchup Cannon particles


## [0.2.0] - Anxious Apricot - 2016-08-07
### Changed
 - Camera movement code reimplemented from scratch
     - Camera should be much better at tracking action now
 

## No change log maintained for earlier versions
Version names catalogued here for historical purposes.

 - 0.1.0: Anxious Almond
 - 0.0.7: Arduous Apple
 - 0.0.1: Anxious Apple
