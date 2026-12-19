// Ancho y alto de un JPEG, leídos de su cabecera.
import { readFileSync } from 'node:fs';

export function jpegSize(path) {
  const data = readFileSync(path);
  let i = 2;
  while (i < data.length) {
    const marker = data[i + 1];
    // SOF0-SOF15 llevan las dimensiones; C4, C8 y CC son otros segmentos.
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { width: data.readUInt16BE(i + 7), height: data.readUInt16BE(i + 5) };
    }
    i += 2 + data.readUInt16BE(i + 2);
  }
  throw new Error(`No se encuentran las dimensiones de ${path}`);
}
