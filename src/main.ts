import Phaser from 'phaser';
import { GameConfig } from './config/game.config';

// Create the Phaser game instance
const game = new Phaser.Game(GameConfig);

// Handle window focus events (pause/resume)
window.addEventListener('blur', () => {
  game.scene.scenes.forEach(scene => {
    if (scene.scene.isActive()) {
      scene.scene.pause();
    }
  });
});

window.addEventListener('focus', () => {
  game.scene.scenes.forEach(scene => {
    if (scene.scene.isPaused()) {
      scene.scene.resume();
    }
  });
});

export default game;
