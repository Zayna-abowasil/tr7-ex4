// scripts/functions.js
import { Point } from './models/point.model';

function readPoints() {
  const x1 = Number(document.querySelector('#x1').value);
  const y1 = Number(document.querySelector('#y1').value);
  const x2 = Number(document.querySelector('#x2').value);
  const y2 = Number(document.querySelector('#y2').value);

  if ([x1, y1, x2, y2].some(v => Number.isNaN(v))) {
    throw new Error('الرجاء إدخال أرقام صحيحة لكل الحقول');
  }
  return [new Point(x1, y1), new Point(x2, y2)];
}

function write(id, text) {
  document.querySelector(id).textContent = text;
}

export function handleShowInfo() {
  try {
    const [p1, p2] = readPoints();
    write('#p1', p1.toString());
    write('#p2', p2.toString());
    write('#axis1', p1.isOnAxis() ?? 'لا');
    write('#axis2', p2.isOnAxis() ?? 'لا');
    write('#quad1', p1.quadrant() ?? 'على محور');
    write('#quad2', p2.quadrant() ?? 'على محور');
  } catch (e) { alert(e.message); }
}

export function handleEquals() {
  try {
    const [p1, p2] = readPoints();
    write('#equals', p1.equals(p2) ? 'نعم، متساويتان' : 'لا، غير متساويتين');
  } catch (e) { alert(e.message); }
}

export function handleSameQuadrant() {
  try {
    const [p1, p2] = readPoints();
    write('#sameQ', p1.sameQuadrant(p2) ? 'نعم، في نفس الربع' : 'لا، ليسا في نفس الربع (أو نقطة على محور)');
  } catch (e) { alert(e.message); }
}

export function handleDistance() {
  try {
    const [p1, p2] = readPoints();
    write('#distance', p1.distanceTo(p2).toFixed(3));
  } catch (e) { alert(e.message); }
}
