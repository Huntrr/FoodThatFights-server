# Change log
All notable changes will be (to the best of my ability) documented here.

## [Unreleased]
No changes in current release candidate.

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


## No change log maintained for earlier versions
Version names catalogued here for historical purposes.

 - 0.3.0: Antsy Anchovy
 - 0.2.7: Articulate Apricot
 - 0.2.6: Absurd Apricot
 - 0.2.5: Academic Apricot
 - 0.2.4: Agreeable Apricot
 - 0.2.3: Acidic Apricot
 - 0.2.1: Audacious Apricot
 - 0.2.0: Anxious Apricot
 - 0.1.0: Anxious Almond
 - 0.0.7: Arduous Apple
 - 0.0.1: Anxious Apple
