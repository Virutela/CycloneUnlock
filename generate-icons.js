import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Script para generar iconos PWA básicos
// Este script crea iconos SVG simples que pueden ser usados como placeholders
// Para producción, reemplaza con iconos profesionales

const icon192 = `<svg width="192" height="192" viewBox="0 0 192 192" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="192" height="192" rx="24" fill="#1a73e8"/>
  <rect x="48" y="48" width="96" height="96" rx="12" fill="#ffffff"/>
  <rect x="72" y="72" width="48" height="48" rx="6" fill="#1a73e8"/>
  <rect x="84" y="60" width="24" height="12" rx="2" fill="#ffffff"/>
  <rect x="78" y="84" width="36" height="6" rx="3" fill="#ffffff"/>
  <rect x="78" y="96" width="36" height="6" rx="3" fill="#ffffff"/>
  <rect x="78" y="108" width="24" height="6" rx="3" fill="#ffffff"/>
</svg>`;

const icon512 = `<svg width="512" height="512" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" rx="64" fill="#1a73e8"/>
  <rect x="128" y="128" width="256" height="256" rx="32" fill="#ffffff"/>
  <rect x="192" y="192" width="128" height="128" rx="16" fill="#1a73e8"/>
  <rect x="224" y="160" width="64" height="32" rx="4" fill="#ffffff"/>
  <rect x="208" y="224" width="96" height="16" rx="8" fill="#ffffff"/>
  <rect x="208" y="256" width="96" height="16" rx="8" fill="#ffffff"/>
  <rect x="208" y="288" width="64" height="16" rx="8" fill="#ffffff"/>
</svg>`;

const iconSVG = `<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="48" height="48" rx="8" fill="#1a73e8"/>
  <rect x="12" y="12" width="24" height="24" rx="4" fill="#ffffff"/>
  <rect x="18" y="18" width="12" height="12" rx="2" fill="#1a73e8"/>
  <rect x="21" y="15" width="6" height="3" rx="1" fill="#ffffff"/>
  <rect x="19.5" y="21" width="9" height="1.5" rx="0.75" fill="#ffffff"/>
  <rect x="19.5" y="24" width="9" height="1.5" rx="0.75" fill="#ffffff"/>
  <rect x="19.5" y="27" width="6" height="1.5" rx="0.75" fill="#ffffff"/>
</svg>`;

// Crear directorio si no existe
const iconsDir = path.join(__dirname, 'public', 'icons');
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

// Generar iconos
fs.writeFileSync(path.join(iconsDir, 'icon-192.png'), icon192);
fs.writeFileSync(path.join(iconsDir, 'icon-512.png'), icon512);
fs.writeFileSync(path.join(iconsDir, 'icon.svg'), iconSVG);

console.log('✅ Iconos PWA generados en public/icons/');
console.log('📝 NOTA: Estos son iconos SVG placeholder. Para producción, reemplaza con PNG reales.');