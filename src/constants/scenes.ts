/**
 * Scene Keys - Centralized scene identifiers
 * Using constants prevents typos and makes refactoring easier
 */
export const SCENE_KEYS = {
  BOOT: 'BootScene',
  PRELOADER: 'PreloaderScene',
  MAIN_MENU: 'MainMenuScene',
  GAME: 'GameScene',
} as const;

export type SceneKey = typeof SCENE_KEYS[keyof typeof SCENE_KEYS];
