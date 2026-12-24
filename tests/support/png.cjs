// ABOUTME: Decodes an 8-bit RGB or RGBA PNG (not interlaced) into its pixels, for checking screenshots.
// ABOUTME: decode(buffer) returns {width, height, channels, pixels} with rows top to bottom.

const zlib = require('node:zlib');

function decode(png) {
  let width = 0, height = 0, channels = 0;
  const data = [];
  for (let at = 8; at < png.length;) {
    const length = png.readUInt32BE(at), type = png.toString('latin1', at + 4, at + 8), body = png.subarray(at + 8, at + 8 + length);
    if (type === 'IHDR') {
      width = body.readUInt32BE(0); height = body.readUInt32BE(4);
      const depth = body[8], colour = body[9], interlace = body[12];
      if (depth !== 8 || (colour !== 2 && colour !== 6) || interlace) throw Error(`unsupported PNG: depth ${depth}, colour type ${colour}, interlace ${interlace}`);
      channels = colour === 6 ? 4 : 3;
    }
    if (type === 'IDAT') data.push(body);
    at += 12 + length;
  }
  const raw = zlib.inflateSync(Buffer.concat(data)), stride = width * channels;
  const pixels = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)], line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    for (let x = 0; x < stride; x++) {
      const left = x >= channels ? pixels[y * stride + x - channels] : 0;
      const up = y ? pixels[(y - 1) * stride + x] : 0;
      const upLeft = y && x >= channels ? pixels[(y - 1) * stride + x - channels] : 0;
      let predicted = 0;
      if (filter === 1) predicted = left;
      else if (filter === 2) predicted = up;
      else if (filter === 3) predicted = (left + up) >> 1;
      else if (filter === 4) {
        const p = left + up - upLeft, a = Math.abs(p - left), b = Math.abs(p - up), c = Math.abs(p - upLeft);
        predicted = a <= b && a <= c ? left : b <= c ? up : upLeft;
      }
      pixels[y * stride + x] = (line[x] + predicted) & 255;
    }
  }
  return {width, height, channels, pixels};
}

// The number of pixels in the rectangle that differ from the colour of its top-left pixel.
function inkedPixels({width, channels, pixels}, {x, y, w, h}) {
  const at = (px, py) => (py * width + px) * channels;
  const paper = pixels.subarray(at(x, y), at(x, y) + 3);
  let inked = 0;
  for (let py = y; py < y + h; py++) for (let px = x; px < x + w; px++) {
    const i = at(px, py);
    if (pixels[i] !== paper[0] || pixels[i + 1] !== paper[1] || pixels[i + 2] !== paper[2]) inked++;
  }
  return inked;
}

// The number of pixels in the rectangle whose colour differs between two images of the same size.
function changedPixels(a, b, {x, y, w, h}) {
  const at = (px, py) => (py * a.width + px) * a.channels;
  let changed = 0;
  for (let py = y; py < y + h; py++) for (let px = x; px < x + w; px++) {
    const i = at(px, py);
    if (a.pixels[i] !== b.pixels[i] || a.pixels[i + 1] !== b.pixels[i + 1] || a.pixels[i + 2] !== b.pixels[i + 2]) changed++;
  }
  return changed;
}

module.exports = {decode, inkedPixels, changedPixels};
