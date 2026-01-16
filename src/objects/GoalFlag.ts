import Phaser from 'phaser';

/**
 * GoalFlag - End of level trigger
 */
export class GoalFlag extends Phaser.GameObjects.Sprite {
  declare body: Phaser.Physics.Arcade.Body;
  private reached: boolean = false;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 'goal_flag');
    
    // Add to scene
    scene.add.existing(this);
    scene.physics.add.existing(this);
    
    // Configure physics body
    this.body.setAllowGravity(false);
    this.body.setSize(32, 64);
    
    this.setOrigin(0.5, 1);
    this.setDisplaySize(32, 64);
    
    // Subtle flag wave animation
    scene.tweens.add({
      targets: this,
      scaleX: 0.95,
      duration: 500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
  }

  /**
   * Trigger when player reaches the flag
   */
  public reach(): boolean {
    if (this.reached) return false;
    
    this.reached = true;
    
    // Victory animation
    this.scene.tweens.add({
      targets: this,
      scaleY: 1.2,
      scaleX: 1.2,
      duration: 300,
      yoyo: true,
      repeat: 2
    });
    
    return true;
  }

  get isReached(): boolean {
    return this.reached;
  }
}
