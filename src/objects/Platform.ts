import Phaser from 'phaser';
import { LEVEL } from '../constants/game';

/**
 * Platform - Static collision platform for the player to stand on
 */
export class Platform extends Phaser.GameObjects.Sprite {
  declare body: Phaser.Physics.Arcade.StaticBody;

  constructor(scene: Phaser.Scene, x: number, y: number, width: number = 1) {
    super(scene, x, y, 'platform');
    
    // Set origin BEFORE adding physics
    this.setOrigin(0, 0);
    
    // Scale platform horizontally for width
    this.setDisplaySize(LEVEL.TILE_SIZE * width, LEVEL.TILE_SIZE);
    
    // Add to scene
    scene.add.existing(this);
    scene.physics.add.existing(this, true); // true = static body
    
    // Update physics body to match display size and refresh
    this.body.setSize(LEVEL.TILE_SIZE * width, LEVEL.TILE_SIZE);
    this.body.setOffset(0, 0);
    this.body.updateFromGameObject(); // Refresh body position
  }
}

/**
 * Create a group of platforms from an array of definitions
 */
export function createPlatforms(
  scene: Phaser.Scene, 
  definitions: Array<{ x: number; y: number; width?: number }>
): Phaser.Physics.Arcade.StaticGroup {
  const group = scene.physics.add.staticGroup();
  
  definitions.forEach(def => {
    const platform = new Platform(scene, def.x, def.y, def.width || 1);
    group.add(platform);
  });
  
  return group;
}
