/**
 * Game Constants - Centralized configuration for tuning gameplay
 */

// Player Movement
export const PLAYER = {
  // Ground movement
  GROUND_SPEED: 200,
  GROUND_ACCELERATION: 800,
  GROUND_DECELERATION: 600,
  
  // Jump
  JUMP_FORCE: -400,
  
  // Air movement (without parachute)
  AIR_CONTROL: 100, // Reduced horizontal control in air
  
  // Glide movement (with parachute)
  GLIDE_HORIZONTAL_SPEED: 250,
  GLIDE_FALL_SPEED: 50, // Max fall speed while gliding
  GLIDE_HORIZONTAL_CONTROL: 400, // Acceleration in air while gliding
} as const;

// Physics
export const PHYSICS = {
  GRAVITY: 800,
  MAX_FALL_SPEED: 600,
} as const;

// Energy System
export const ENERGY = {
  MAX: 100,
  DRAIN_RATE: 20, // Per second while gliding
  REGEN_RATE: 30, // Per second while grounded
  REGEN_DELAY: 200, // Ms delay before regen starts
} as const;

// Collectibles
export const RING = {
  POINTS: 100,
  WIDTH: 32,
  HEIGHT: 32,
} as const;

// UI
export const UI = {
  ENERGY_BAR_WIDTH: 200,
  ENERGY_BAR_HEIGHT: 20,
  ENERGY_BAR_X: 20,
  ENERGY_BAR_Y: 20,
  SCORE_X: 20,
  SCORE_Y: 50,
} as const;

// Level
export const LEVEL = {
  TILE_SIZE: 32,
} as const;

// Player States
export enum PlayerState {
  IDLE = 'idle',
  RUNNING = 'running',
  JUMPING = 'jumping',
  FALLING = 'falling',
  GLIDING = 'gliding',
}
