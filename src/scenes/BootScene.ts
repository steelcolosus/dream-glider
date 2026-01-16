import Phaser from 'phaser';
import { SCENE_KEYS } from '../constants/scenes';

/**
 * BootScene - First scene that loads
 * Used for initial setup and loading minimal assets needed for the preloader
 */
export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: SCENE_KEYS.BOOT });
  }

  preload(): void {
    // Load any assets needed for the preloader here
    // For example: loading bar graphics, logo, etc.
  }

  create(): void {
    // Transition to the preloader scene
    this.scene.start(SCENE_KEYS.PRELOADER);
  }
}
