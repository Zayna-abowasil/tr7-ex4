// scripts/index.js
import {
  handleShowInfo,
  handleEquals,
  handleSameQuadrant,
  handleDistance,
} from './functions.js';

document.querySelector('#show').addEventListener('click', handleShowInfo);
document.querySelector('#equalsBtn').addEventListener('click', handleEquals);
document.querySelector('#sameQBtn').addEventListener('click', handleSameQuadrant);
document.querySelector('#distanceBtn').addEventListener('click', handleDistance);
