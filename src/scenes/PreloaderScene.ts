import Phaser from 'phaser';
import { SCENE_KEYS } from '../constants/scenes';

/**
 * PreloaderScene - Loads all game assets
 * Shows a loading bar while assets are being loaded
 */
export class PreloaderScene extends Phaser.Scene {
  constructor() {
    super({ key: SCENE_KEYS.PRELOADER });
  }

  preload(): void {
    // Create loading bar
    const width = this.cameras.main.width;
    const height = this.cameras.main.height;
    
    // Loading text
    const loadingText = this.add.text(width / 2, height / 2 - 50, 'Loading...', {
      fontFamily: 'Arial',
      fontSize: '24px',
      color: '#ffffff'
    });
    loadingText.setOrigin(0.5, 0.5);

    // Progress bar background
    const progressBarBg = this.add.rectangle(width / 2, height / 2, 400, 30, 0x222222);
    progressBarBg.setOrigin(0.5, 0.5);

    // Progress bar fill
    const progressBar = this.add.rectangle(width / 2 - 195, height / 2, 0, 20, 0x4ecca3);
    progressBar.setOrigin(0, 0.5);

    // Update progress bar as assets load
    this.load.on('progress', (value: number) => {
      progressBar.width = 390 * value;
    });

    // Load game assets
    this.load.image('player', 'assets/images/player.png');
    this.load.image('player_glide', 'assets/images/player_glide.png');
    this.load.image('platform', 'assets/images/platform.png');
    this.load.image('ring', 'assets/images/ring.png');
    this.load.image('goal_flag', 'assets/images/goal_flag.png');
  }

  create(): void {
    // Transition to main menu
    this.scene.start(SCENE_KEYS.MAIN_MENU);
  }
}
