import Phaser from 'phaser';
import { UI } from '../constants/game';

/**
 * ScoreDisplay - Shows collected rings count
 */
export class ScoreDisplay extends Phaser.GameObjects.Container {
  private scoreText: Phaser.GameObjects.Text;
  private ringIcon: Phaser.GameObjects.Sprite;
  private score: number = 0;

  constructor(scene: Phaser.Scene) {
    super(scene, UI.SCORE_X, UI.SCORE_Y);
    
    // Ring icon
    this.ringIcon = scene.add.sprite(0, 0, 'ring');
    this.ringIcon.setDisplaySize(24, 24);
    this.ringIcon.setOrigin(0, 0);
    
    // Score text
    this.scoreText = scene.add.text(32, 2, '0', {
      fontFamily: 'Arial',
      fontSize: '20px',
      color: '#ffd93d',
      fontStyle: 'bold'
    });
    this.scoreText.setOrigin(0, 0);
    
    this.add([this.ringIcon, this.scoreText]);
    
    scene.add.existing(this);
    
    // Make it fixed to camera
    this.setScrollFactor(0);
    this.setDepth(100);
  }

  /**
   * Add points to the score
   */
  public addPoints(points: number): void {
    this.score += points;
    this.scoreText.setText(this.score.toString());
    
    // Pop animation
    this.scene.tweens.add({
      targets: this.scoreText,
      scale: 1.3,
      duration: 100,
      yoyo: true
    });
  }

  /**
   * Get current score
   */
  public getScore(): number {
    return this.score;
  }

  /**
   * Reset score
   */
  public reset(): void {
    this.score = 0;
    this.scoreText.setText('0');
  }
}
