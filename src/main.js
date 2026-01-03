import Phaser from 'phaser';
import WorldScene from './scenes/WorldScene.js';

const config = {
  type: Phaser.AUTO,
  parent: 'game-container',
  width: 800,
  height: 600,
  backgroundColor: '#111',
  scene: [WorldScene]
};

window.game = new Phaser.Game(config);
