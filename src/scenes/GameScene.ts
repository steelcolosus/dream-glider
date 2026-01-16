import Phaser from 'phaser';
import { SCENE_KEYS } from '../constants/scenes';
import { Player } from '../objects/Player';
import { createPlatforms } from '../objects/Platform';
import { Ring, createRings } from '../objects/Ring';
import { GoalFlag } from '../objects/GoalFlag';
import { EnergyBar } from '../ui/EnergyBar';
import { ScoreDisplay } from '../ui/ScoreDisplay';

/**
 * GameScene - The main gameplay scene
 * This is where the core game logic happens
 */
export class GameScene extends Phaser.Scene {
  private player!: Player;
  private platforms!: Phaser.Physics.Arcade.StaticGroup;
  private rings!: Phaser.Physics.Arcade.Group;
  private goalFlag!: GoalFlag;
  private energyBar!: EnergyBar;
  private scoreDisplay!: ScoreDisplay;
  private levelComplete: boolean = false;

  constructor() {
    super({ key: SCENE_KEYS.GAME });
  }

  create(): void {
    this.levelComplete = false;
    
    // Set world bounds (larger than camera for scrolling later)
    this.physics.world.setBounds(0, 0, 1600, 600);
    
    // Create background
    this.createBackground();
    
    // Create level elements
    this.createLevel();
    
    // Create player
    this.player = new Player(this, 100, 400);
    
    // Create UI
    this.energyBar = new EnergyBar(this);
    this.scoreDisplay = new ScoreDisplay(this);
    
    // Setup collisions
    this.setupCollisions();
    
    // Setup player events
    this.player.events.on('energy-changed', (energy: number) => {
      this.energyBar.setEnergy(energy);
    });
    
    // Camera follows player
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);
    this.cameras.main.setBounds(0, 0, 1600, 600);
    
    // Add back to menu button
    this.createMenuButton();
  }

  private createBackground(): void {
    // Simple gradient background
    const graphics = this.add.graphics();
    graphics.fillGradientStyle(0x1a1a2e, 0x1a1a2e, 0x16213e, 0x16213e, 1);
    graphics.fillRect(0, 0, 1600, 600);
    
    // Add some cloud/atmosphere effects
    for (let i = 0; i < 10; i++) {
      const cloud = this.add.circle(
        Phaser.Math.Between(0, 1600),
        Phaser.Math.Between(50, 200),
        Phaser.Math.Between(30, 80),
        0xffffff,
        0.05
      );
      
      // Slow cloud drift
      this.tweens.add({
        targets: cloud,
        x: cloud.x + 100,
        duration: Phaser.Math.Between(5000, 10000),
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
    }
  }

  private createLevel(): void {
    // Test level layout - platforms
    const platformDefs = [
      // Starting area
      { x: 0, y: 500, width: 5 },
      
      // First gap - easy jump
      { x: 250, y: 500, width: 3 },
      
      // Second section - needs glide
      { x: 500, y: 450, width: 2 },
      { x: 650, y: 400, width: 2 },
      
      // Long glide section
      { x: 850, y: 350, width: 2 },
      
      // Landing platforms after glide
      { x: 1100, y: 400, width: 2 },
      { x: 1250, y: 450, width: 2 },
      
      // Final platform with goal
      { x: 1400, y: 500, width: 4 },
    ];
    
    this.platforms = createPlatforms(this, platformDefs);
    
    // Ring positions - placed in risky areas
    const ringPositions = [
      // Easy rings near platforms
      { x: 300, y: 450 },
      { x: 350, y: 430 },
      
      // Rings requiring glide
      { x: 550, y: 380 },
      { x: 600, y: 360 },
      { x: 700, y: 340 },
      
      // Long glide ring path
      { x: 900, y: 300 },
      { x: 950, y: 280 },
      { x: 1000, y: 300 },
      { x: 1050, y: 320 },
    ];
    
    this.rings = createRings(this, ringPositions);
    
    // Goal flag at the end
    this.goalFlag = new GoalFlag(this, 1550, 500);
  }

  private setupCollisions(): void {
    // Player vs platforms
    this.physics.add.collider(this.player, this.platforms);
    
    // Player vs rings
    this.physics.add.overlap(this.player, this.rings, (_player, ring) => {
      if (ring instanceof Ring) {
        const points = ring.collect();
        if (points > 0) {
          this.scoreDisplay.addPoints(points);
        }
      }
    });
    
    // Player vs goal flag
    this.physics.add.overlap(this.player, this.goalFlag, () => {
      this.reachGoal();
    });
  }

  private reachGoal(): void {
    if (this.levelComplete) return;
    
    if (this.goalFlag.reach()) {
      this.levelComplete = true;
      this.showLevelComplete();
    }
  }

  private showLevelComplete(): void {
    const width = this.cameras.main.width;
    const height = this.cameras.main.height;
    const centerX = this.cameras.main.scrollX + width / 2;
    const centerY = this.cameras.main.scrollY + height / 2;
    
    // Dim overlay
    const overlay = this.add.rectangle(centerX, centerY, width, height, 0x000000, 0.7);
    overlay.setDepth(150);
    
    // Victory text
    const victoryText = this.add.text(centerX, centerY - 50, 'Level Complete!', {
      fontFamily: 'Arial',
      fontSize: '48px',
      color: '#4ecca3',
      fontStyle: 'bold'
    });
    victoryText.setOrigin(0.5, 0.5);
    victoryText.setDepth(151);
    
    // Score text
    const scoreText = this.add.text(centerX, centerY + 20, `Rings: ${this.scoreDisplay.getScore()}`, {
      fontFamily: 'Arial',
      fontSize: '24px',
      color: '#ffd93d'
    });
    scoreText.setOrigin(0.5, 0.5);
    scoreText.setDepth(151);
    
    // Continue button
    const continueBtn = this.add.text(centerX, centerY + 80, 'Back to Menu', {
      fontFamily: 'Arial',
      fontSize: '20px',
      color: '#ffffff',
      backgroundColor: '#4ecca3',
      padding: { x: 20, y: 10 }
    });
    continueBtn.setOrigin(0.5, 0.5);
    continueBtn.setDepth(151);
    continueBtn.setInteractive({ useHandCursor: true });
    
    continueBtn.on('pointerdown', () => {
      this.scene.start(SCENE_KEYS.MAIN_MENU);
    });
  }

  private createMenuButton(): void {
    const backButton = this.add.text(750, 20, '← Menu', {
      fontFamily: 'Arial',
      fontSize: '18px',
      color: '#888888'
    });
    backButton.setOrigin(0.5, 0);
    backButton.setScrollFactor(0);
    backButton.setDepth(100);
    backButton.setInteractive({ useHandCursor: true });
    
    backButton.on('pointerover', () => {
      backButton.setStyle({ color: '#ffffff' });
    });

    backButton.on('pointerout', () => {
      backButton.setStyle({ color: '#888888' });
    });

    backButton.on('pointerdown', () => {
      this.scene.start(SCENE_KEYS.MAIN_MENU);
    });
  }

  update(_time: number, delta: number): void {
    if (this.levelComplete) return;
    
    this.player.update(delta);
    
    // Check if player fell off the world
    if (this.player.y > 650) {
      this.restartLevel();
    }
  }

  private restartLevel(): void {
    this.scene.restart();
  }
}
