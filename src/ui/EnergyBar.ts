import Phaser from 'phaser';
import { UI, ENERGY } from '../constants/game';

/**
 * EnergyBar - Visual representation of player energy
 */
export class EnergyBar extends Phaser.GameObjects.Container {
  private background: Phaser.GameObjects.Rectangle;
  private fill: Phaser.GameObjects.Rectangle;
  private border: Phaser.GameObjects.Rectangle;
  private currentEnergy: number = ENERGY.MAX;

  constructor(scene: Phaser.Scene) {
    super(scene, UI.ENERGY_BAR_X, UI.ENERGY_BAR_Y);
    
    // Background (dark)
    this.background = scene.add.rectangle(
      0, 0,
      UI.ENERGY_BAR_WIDTH, UI.ENERGY_BAR_HEIGHT,
      0x222222
    );
    this.background.setOrigin(0, 0);
    
    // Fill (colored based on energy level)
    this.fill = scene.add.rectangle(
      2, 2,
      UI.ENERGY_BAR_WIDTH - 4, UI.ENERGY_BAR_HEIGHT - 4,
      0x4ecca3
    );
    this.fill.setOrigin(0, 0);
    
    // Border
    this.border = scene.add.rectangle(
      0, 0,
      UI.ENERGY_BAR_WIDTH, UI.ENERGY_BAR_HEIGHT,
      0xffffff, 0
    );
    this.border.setOrigin(0, 0);
    this.border.setStrokeStyle(2, 0xffffff, 0.5);
    
    this.add([this.background, this.fill, this.border]);
    
    scene.add.existing(this);
    
    // Make it fixed to camera
    this.setScrollFactor(0);
    this.setDepth(100);
  }

  /**
   * Update the energy bar display
   */
  public setEnergy(value: number): void {
    this.currentEnergy = Phaser.Math.Clamp(value, 0, ENERGY.MAX);
    
    const percentage = this.currentEnergy / ENERGY.MAX;
    const newWidth = (UI.ENERGY_BAR_WIDTH - 4) * percentage;
    
    this.fill.setSize(newWidth, UI.ENERGY_BAR_HEIGHT - 4);
    
    // Color based on energy level
    if (percentage > 0.5) {
      this.fill.setFillStyle(0x4ecca3); // Green
    } else if (percentage > 0.25) {
      this.fill.setFillStyle(0xffd93d); // Yellow
    } else {
      this.fill.setFillStyle(0xff6b6b); // Red
    }
  }
}
