import Phaser from 'phaser';
import { SCENE_KEYS } from '../constants/scenes';

/**
 * MainMenuScene - The main menu of the game
 * Contains title, play button, and other menu options
 */
export class MainMenuScene extends Phaser.Scene {
  constructor() {
    super({ key: SCENE_KEYS.MAIN_MENU });
  }

  create(): void {
    const width = this.cameras.main.width;
    const height = this.cameras.main.height;

    // Game title
    const title = this.add.text(width / 2, height / 3, 'Dream Glider', {
      fontFamily: 'Arial',
      fontSize: '64px',
      color: '#4ecca3',
      fontStyle: 'bold'
    });
    title.setOrigin(0.5, 0.5);

    // Play button
    const playButton = this.add.text(width / 2, height / 2, 'Play', {
      fontFamily: 'Arial',
      fontSize: '32px',
      color: '#ffffff',
      backgroundColor: '#4ecca3',
      padding: { x: 40, y: 15 }
    });
    playButton.setOrigin(0.5, 0.5);
    playButton.setInteractive({ useHandCursor: true });

    // Button hover effects
    playButton.on('pointerover', () => {
      playButton.setStyle({ backgroundColor: '#3db892' });
    });

    playButton.on('pointerout', () => {
      playButton.setStyle({ backgroundColor: '#4ecca3' });
    });

    playButton.on('pointerdown', () => {
      this.scene.start(SCENE_KEYS.GAME);
    });

    // Instructions
    const instructions = this.add.text(width / 2, height - 100, 'Click Play to start the game', {
      fontFamily: 'Arial',
      fontSize: '18px',
      color: '#888888'
    });
    instructions.setOrigin(0.5, 0.5);
  }
}
