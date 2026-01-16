import Phaser from 'phaser';
import { PLAYER, PHYSICS, PlayerState, ENERGY } from '../constants/game';

/**
 * Player class - Handles all player movement, jumping, and gliding
 */
export class Player extends Phaser.GameObjects.Container {
  private sprite: Phaser.GameObjects.Sprite;
  private glideSprite: Phaser.GameObjects.Sprite;
  declare body: Phaser.Physics.Arcade.Body;
  
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private spaceKey!: Phaser.Input.Keyboard.Key;
  private wasd!: { up: Phaser.Input.Keyboard.Key; left: Phaser.Input.Keyboard.Key; right: Phaser.Input.Keyboard.Key };
  
  private _playerState: PlayerState = PlayerState.IDLE;
  private _isGrounded: boolean = false;
  private _isGliding: boolean = false;
  private _energy: number = ENERGY.MAX;
  private _facingRight: boolean = true;
  
  // Events
  public readonly events: Phaser.Events.EventEmitter;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y);
    
    this.events = new Phaser.Events.EventEmitter();
    
    // Create sprites - scale to proper display size
    this.sprite = scene.add.sprite(0, 0, 'player');
    this.sprite.setOrigin(0.5, 1);
    this.sprite.setDisplaySize(32, 48); // Scale to game size
    
    this.glideSprite = scene.add.sprite(0, -10, 'player_glide');
    this.glideSprite.setOrigin(0.5, 1);
    this.glideSprite.setDisplaySize(32, 64); // Taller for parachute
    this.glideSprite.setVisible(false);
    
    this.add([this.sprite, this.glideSprite]);
    
    // Add to scene and enable physics
    scene.add.existing(this);
    scene.physics.add.existing(this);
    
    // Configure physics body - centered on the container position
    this.body.setSize(24, 40);
    this.body.setOffset(-12, -44);
    this.body.setMaxVelocityY(PHYSICS.MAX_FALL_SPEED);
    this.body.setGravityY(PHYSICS.GRAVITY);
    // Don't collide with world bounds - player should fall and die
    
    // Setup input
    this.setupInput();
  }
  
  private setupInput(): void {
    if (!this.scene.input.keyboard) return;
    
    this.cursors = this.scene.input.keyboard.createCursorKeys();
    this.spaceKey = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    this.wasd = {
      up: this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
      left: this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
      right: this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
    };
  }
  
  public update(delta: number): void {
    this.updateGroundedState();
    this.handleMovement(delta);
    this.handleJump();
    this.handleGlide(delta);
    this.updatePlayerState();
    this.updateVisuals();
  }
  
  private updateGroundedState(): void {
    this._isGrounded = this.body.blocked.down || this.body.touching.down;
    
    // Regenerate energy when grounded
    if (this._isGrounded && this._energy < ENERGY.MAX) {
      this._energy = Math.min(ENERGY.MAX, this._energy + ENERGY.REGEN_RATE * (1/60));
      this.events.emit('energy-changed', this._energy);
    }
  }
  
  private handleMovement(delta: number): void {
    const isLeft = this.cursors.left.isDown || this.wasd.left.isDown;
    const isRight = this.cursors.right.isDown || this.wasd.right.isDown;
    
    if (this._isGrounded) {
      // Ground movement with acceleration
      if (isLeft) {
        this.body.setVelocityX(Math.max(
          this.body.velocity.x - PLAYER.GROUND_ACCELERATION * (delta / 1000),
          -PLAYER.GROUND_SPEED
        ));
        this._facingRight = false;
      } else if (isRight) {
        this.body.setVelocityX(Math.min(
          this.body.velocity.x + PLAYER.GROUND_ACCELERATION * (delta / 1000),
          PLAYER.GROUND_SPEED
        ));
        this._facingRight = true;
      } else {
        // Deceleration
        if (this.body.velocity.x > 0) {
          this.body.setVelocityX(Math.max(0, this.body.velocity.x - PLAYER.GROUND_DECELERATION * (delta / 1000)));
        } else if (this.body.velocity.x < 0) {
          this.body.setVelocityX(Math.min(0, this.body.velocity.x + PLAYER.GROUND_DECELERATION * (delta / 1000)));
        }
      }
    } else if (this._isGliding) {
      // Glide movement - more control
      if (isLeft) {
        this.body.setVelocityX(Math.max(
          this.body.velocity.x - PLAYER.GLIDE_HORIZONTAL_CONTROL * (delta / 1000),
          -PLAYER.GLIDE_HORIZONTAL_SPEED
        ));
        this._facingRight = false;
      } else if (isRight) {
        this.body.setVelocityX(Math.min(
          this.body.velocity.x + PLAYER.GLIDE_HORIZONTAL_CONTROL * (delta / 1000),
          PLAYER.GLIDE_HORIZONTAL_SPEED
        ));
        this._facingRight = true;
      }
    } else {
      // Air movement - limited control
      if (isLeft) {
        this.body.setVelocityX(Math.max(
          this.body.velocity.x - PLAYER.AIR_CONTROL * (delta / 1000),
          -PLAYER.GROUND_SPEED
        ));
        this._facingRight = false;
      } else if (isRight) {
        this.body.setVelocityX(Math.min(
          this.body.velocity.x + PLAYER.AIR_CONTROL * (delta / 1000),
          PLAYER.GROUND_SPEED
        ));
        this._facingRight = true;
      }
    }
  }
  
  private handleJump(): void {
    const jumpPressed = Phaser.Input.Keyboard.JustDown(this.cursors.up) || 
                        Phaser.Input.Keyboard.JustDown(this.wasd.up);
    
    if (jumpPressed && this._isGrounded) {
      this.body.setVelocityY(PLAYER.JUMP_FORCE);
      this._isGrounded = false;
    }
  }
  
  private handleGlide(delta: number): void {
    const glideHeld = this.spaceKey.isDown;
    
    if (glideHeld && !this._isGrounded && this._energy > 0) {
      // Start or continue gliding
      this._isGliding = true;
      
      // Reduce fall speed
      if (this.body.velocity.y > PLAYER.GLIDE_FALL_SPEED) {
        this.body.setVelocityY(PLAYER.GLIDE_FALL_SPEED);
      }
      
      // Drain energy
      this._energy = Math.max(0, this._energy - ENERGY.DRAIN_RATE * (delta / 1000));
      this.events.emit('energy-changed', this._energy);
      
      // Energy depleted
      if (this._energy <= 0) {
        this._isGliding = false;
        this.events.emit('energy-depleted');
      }
    } else {
      this._isGliding = false;
    }
  }
  
  private updatePlayerState(): void {
    if (this._isGrounded) {
      if (Math.abs(this.body.velocity.x) > 10) {
        this._playerState = PlayerState.RUNNING;
      } else {
        this._playerState = PlayerState.IDLE;
      }
    } else if (this._isGliding) {
      this._playerState = PlayerState.GLIDING;
    } else if (this.body.velocity.y < 0) {
      this._playerState = PlayerState.JUMPING;
    } else {
      this._playerState = PlayerState.FALLING;
    }
  }
  
  private updateVisuals(): void {
    // Show/hide glide sprite
    this.sprite.setVisible(!this._isGliding);
    this.glideSprite.setVisible(this._isGliding);
    
    // Flip based on direction
    this.sprite.setFlipX(!this._facingRight);
    this.glideSprite.setFlipX(!this._facingRight);
  }
  
  // Getters
  get playerState(): PlayerState { return this._playerState; }
  get isGrounded(): boolean { return this._isGrounded; }
  get isGliding(): boolean { return this._isGliding; }
  get energy(): number { return this._energy; }
  
  // For collision
  get physicsBody(): Phaser.Physics.Arcade.Body { return this.body; }
}
