import Phaser from 'phaser';
import { RING } from '../constants/game';

/**
 * Ring - Collectible that gives points
 */
export class Ring extends Phaser.GameObjects.Sprite {
  declare body: Phaser.Physics.Arcade.Body;
  private collected: boolean = false;
  private floatTween!: Phaser.Tweens.Tween;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 'ring');
    
    // Add to scene
    scene.add.existing(this);
    scene.physics.add.existing(this);
    
    // Configure physics body
    this.body.setAllowGravity(false);
    this.body.setSize(RING.WIDTH, RING.HEIGHT);
    
    // Add floating animation
    this.floatTween = scene.tweens.add({
      targets: this,
      y: y - 5,
      duration: 1000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
    
    // Scale to proper size
    this.setDisplaySize(RING.WIDTH, RING.HEIGHT);
  }

  /**
   * Collect the ring - returns points value
   */
  public collect(): number {
    if (this.collected) return 0;
    
    this.collected = true;
    
    // Stop floating
    this.floatTween.stop();
    
    // Collection animation
    this.scene.tweens.add({
      targets: this,
      scale: 1.5,
      alpha: 0,
      duration: 200,
      onComplete: () => {
        this.destroy();
      }
    });
    
    return RING.POINTS;
  }

  get isCollected(): boolean {
    return this.collected;
  }
}

/**
 * Create a group of rings from an array of positions
 */
export function createRings(
  scene: Phaser.Scene,
  positions: Array<{ x: number; y: number }>
): Phaser.Physics.Arcade.Group {
  const group = scene.physics.add.group({
    allowGravity: false
  });
  
  positions.forEach(pos => {
    const ring = new Ring(scene, pos.x, pos.y);
    group.add(ring);
  });
  
  return group;
}
