// Canvas2D portrait sampled directly from the supplied source photograph.
export async function createMoteScene(canvas, options = {}) {
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = motionPreference.matches || Boolean(options.reducedMotion);
  const sourceBitmap = new Image();
  sourceBitmap.src = './assets/particle-portrait.png';
  await sourceBitmap.decode();
  const sourceWidth = sourceBitmap.naturalWidth;
  const sourceHeight = sourceBitmap.naturalHeight;
  const sourceCanvas = document.createElement('canvas');
  const sourceContext = sourceCanvas.getContext('2d', { willReadFrequently: true });
  sourceCanvas.width = sourceWidth;
  sourceCanvas.height = sourceHeight;
  sourceContext.drawImage(sourceBitmap, 0, 0);
  const sampledPixels = sourceContext.getImageData(0, 0, sourceWidth, sourceHeight).data;
  const requestedDensity = Number(new URLSearchParams(location.search).get('portrait-density'));
  const targetCount = [15000, 25000, 35000].includes(requestedDensity) ? requestedDensity : 15000;
  const gridStep = Math.max(2, Math.sqrt((sourceWidth * sourceHeight) / (targetCount * 2.35)));
  const selectedSamples = [];
  const circularCenterX = sourceWidth * 0.5;
  const circularCenterY = sourceHeight * 0.5;
  const sourceCircleRadius = Math.min(sourceWidth, sourceHeight) * 0.5;
  const sourceCircleRadiusSquared = sourceCircleRadius * sourceCircleRadius;
  const columns = Math.ceil(sourceWidth / gridStep);
  const rows = Math.ceil(sourceHeight / gridStep);
  for (let row = 0; row < rows; row++) {
    const cellY = Math.floor(row * gridStep);
    const endY = Math.min(sourceHeight, Math.floor((row + 1) * gridStep));
    for (let column = 0; column < columns; column++) {
      const cellX = Math.floor(column * gridStep);
      const endX = Math.min(sourceWidth, Math.floor((column + 1) * gridStep));
      let bestOffset = -1, bestScore = 22;
      for (let y = cellY; y < endY; y++) {
        for (let x = cellX; x < endX; x++) {
          const offset = (y * sourceWidth + x) * 4;
          const circleDX = x + 0.5 - circularCenterX;
          const circleDY = y + 0.5 - circularCenterY;
          if (circleDX * circleDX + circleDY * circleDY > sourceCircleRadiusSquared) continue;
          const luminance = sampledPixels[offset] * 0.22 + sampledPixels[offset + 1] * 0.62 + sampledPixels[offset + 2] * 0.16;
          if (luminance < 19) continue;
          const left = Math.max(0, offset - 4), right = Math.min(sampledPixels.length - 4, offset + 4);
          const above = Math.max(0, offset - sourceWidth * 4), below = Math.min(sampledPixels.length - 4, offset + sourceWidth * 4);
          const edge = Math.abs(sampledPixels[right + 1] - sampledPixels[left + 1]) + Math.abs(sampledPixels[below + 1] - sampledPixels[above + 1]);
          const score = luminance + edge * 0.16;
          if (score > bestScore) { bestScore = score; bestOffset = offset; }
        }
      }
      if (bestOffset >= 0) selectedSamples.push(bestOffset);
    }
  }
  if (selectedSamples.length > targetCount) {
    const completeSamples = selectedSamples;
    for (let i = 0; i < targetCount; i++) selectedSamples[i] = completeSamples[Math.floor(i * completeSamples.length / targetCount)];
    selectedSamples.length = targetCount;
  }
  const particleCount = selectedSamples.length;
  canvas.dataset.particles = String(particleCount);
  const targets = new Float32Array(particleCount * 2);
  const positions = new Float32Array(particleCount * 2);
  const velocities = new Float32Array(particleCount * 2);
  const sourcePositions = new Float32Array(particleCount * 2);
  const particleColors = new Uint8ClampedArray(particleCount * 3);
  const radii = new Float32Array(particleCount);
  const seeds = new Float32Array(particleCount);
  let particle = 0;
  let randomState = 0x2f6e2b1;
  const random = () => {
    randomState = (randomState * 1664525 + 1013904223) >>> 0;
    return randomState / 4294967296;
  };
  for (const pixelOffset of selectedSamples) {
    const pixelIndex = pixelOffset / 4;
    const py = Math.floor(pixelIndex / sourceWidth);
    const px = pixelIndex - py * sourceWidth;
    const colorOffset = particle * 3;
    particleColors[colorOffset] = sampledPixels[pixelOffset];
    particleColors[colorOffset + 1] = sampledPixels[pixelOffset + 1];
    particleColors[colorOffset + 2] = sampledPixels[pixelOffset + 2];
    const lum = sampledPixels[pixelOffset] * 0.22 + sampledPixels[pixelOffset + 1] * 0.62 + sampledPixels[pixelOffset + 2] * 0.16;
    const edge = Math.abs(sampledPixels[Math.min(sampledPixels.length - 3, pixelOffset + 5)] - sampledPixels[Math.max(1, pixelOffset - 3)])
      + Math.abs(sampledPixels[Math.min(sampledPixels.length - 3, pixelOffset + sourceWidth * 4 + 1)] - sampledPixels[Math.max(1, pixelOffset - sourceWidth * 4 + 1)]);
    radii[particle] = 0.58 + Math.min(0.34, edge / 850) + lum / 255 * 0.2 + random() * 0.12;
    seeds[particle] = random() * Math.PI * 2;
    sourcePositions[particle * 2] = px + 0.5;
    sourcePositions[particle * 2 + 1] = py + 0.5;
    particle++;
  }

  const context = canvas.getContext('2d', { alpha: true });
  if (!context) throw new Error('Canvas 2D is not available');
  const photoLayer = canvas.parentElement?.querySelector('.portrait-photo');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const abort = new AbortController();
  let width = 1, height = 1, dpr = 1, renderScale = 1, scale = 1, left = 0, top = 0;
  let renderImage = null;
  const stampOffsets = new Array(24);
  const stampCoverages = new Array(24);
  const stampLengths = new Uint8Array(24);
  let pointerX = -10000, pointerY = -10000, pointerActive = false;
  let frame = 0, startTime = 0, previousTime = 0, disposed = false;
  let visible = true, quality = 1, fpsWindow = 0, fpsFrames = 0, lastQualityCheck = 0;
  let lastPhase = '';
  let photoOpacity = reducedMotion ? 1 : 0;

  function resize(scheduleFrame = true) {
    const rect = canvas.getBoundingClientRect();
    const nextWidth = Math.max(1, rect.width);
    const nextHeight = Math.max(1, rect.height);
    const oldWidth = width, oldHeight = height;
    width = nextWidth; height = nextHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    canvas.dataset.renderScale = renderScale.toFixed(2);
    canvas.width = Math.round(width * dpr * renderScale);
    canvas.height = Math.round(height * dpr * renderScale);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    renderImage = context.createImageData(canvas.width, canvas.height);
    for (let bin = 0; bin < 24; bin++) {
      const radius = bin / 8;
      const extent = Math.ceil(radius + 0.5);
      const offsets = [];
      const coverages = [];
      for (let dy = -extent; dy <= extent; dy++) {
        for (let dx = -extent; dx <= extent; dx++) {
          const distance = Math.sqrt(dx * dx + dy * dy);
          const coverage = Math.round(Math.max(0, Math.min(1, radius + 0.5 - distance)) * 255);
          if (coverage) { offsets.push(dx, dy); coverages.push(coverage); }
        }
      }
      stampOffsets[bin] = Int8Array.from(offsets);
      stampCoverages[bin] = Uint8Array.from(coverages);
      stampLengths[bin] = coverages.length;
    }
    // Preserve source proportions while mapping a centered circular crop.
    scale = Math.min(width, height) * 0.92 / (sourceCircleRadius * 2);
    left = width * 0.5 - circularCenterX * scale;
    top = height * 0.5 - circularCenterY * scale;

    for (let i = 0; i < particleCount; i++) {
      const x = left + sourcePositions[i * 2] * scale;
      const y = top + sourcePositions[i * 2 + 1] * scale;
      targets[i * 2] = x;
      targets[i * 2 + 1] = y;
      if (oldWidth > 1 && oldHeight > 1) {
        positions[i * 2] *= width / oldWidth;
        positions[i * 2 + 1] *= height / oldHeight;
        velocities[i * 2] *= width / oldWidth;
        velocities[i * 2 + 1] *= height / oldHeight;
      } else {
        if (reducedMotion) {
          positions[i * 2] = x;
          positions[i * 2 + 1] = y;
        } else {
          const angle = random() * Math.PI * 2;
          const radius = Math.sqrt(random()) * Math.min(width, height) * 0.46;
          positions[i * 2] = width * 0.5 + Math.cos(angle) * radius;
          positions[i * 2 + 1] = height * 0.5 + Math.sin(angle) * radius;
        }
        velocities[i * 2] = reducedMotion ? 0 : (random() - 0.5) * 180;
        velocities[i * 2 + 1] = reducedMotion ? 0 : (random() - 0.5) * 180;
      }
    }
    if (scheduleFrame && !frame && !reducedMotion) frame = requestAnimationFrame(animate);
    else if (reducedMotion) draw(0, 1);
  }

  function setPhase(name) {
    if (name === lastPhase) return;
    lastPhase = name;
    canvas.dataset.phase = name;
  }

  function draw(time, assembly) {
    const pixels = renderImage.data;
    pixels.fill(0);
    const pixelWidth = renderImage.width;
    const pixelHeight = renderImage.height;
    const pixelScale = dpr * renderScale;
    for (let i = 0; i < particleCount; i++) {
      if (seeds[i] / (Math.PI * 2) > quality) continue;
      const centerX = Math.round(positions[i * 2] * pixelScale);
      const centerY = Math.round(positions[i * 2 + 1] * pixelScale);
      const radiusBin = Math.min(23, Math.round(radii[i] * pixelScale * 8));
      const offsets = stampOffsets[radiusBin];
      const coverages = stampCoverages[radiusBin];
      const colorOffset = i * 3;
      for (let stamp = 0; stamp < stampLengths[radiusBin]; stamp++) {
        const x = centerX + offsets[stamp * 2];
        const y = centerY + offsets[stamp * 2 + 1];
        if (y < 0 || y >= pixelHeight) continue;
        if (x < 0 || x >= pixelWidth) continue;
        const coverageByte = coverages[stamp];
        const pixelOffset = (y * pixelWidth + x) * 4;
        const oldAlpha = pixels[pixelOffset + 3];
        const coverage = coverageByte / 255;
        if (!oldAlpha) {
          pixels[pixelOffset] = particleColors[colorOffset];
          pixels[pixelOffset + 1] = particleColors[colorOffset + 1];
          pixels[pixelOffset + 2] = particleColors[colorOffset + 2];
          pixels[pixelOffset + 3] = coverageByte;
        } else {
          const inverse = 1 - coverage;
          pixels[pixelOffset] = pixels[pixelOffset] * inverse + particleColors[colorOffset] * coverage;
          pixels[pixelOffset + 1] = pixels[pixelOffset + 1] * inverse + particleColors[colorOffset + 1] * coverage;
          pixels[pixelOffset + 2] = pixels[pixelOffset + 2] * inverse + particleColors[colorOffset + 2] * coverage;
          pixels[pixelOffset + 3] = coverageByte + oldAlpha * inverse;
        }
      }
    }
    context.putImageData(renderImage, 0, 0);
  }

  function animate(now) {
    frame = 0;
    if (disposed || !visible || document.hidden || reducedMotion) return;
    if (!startTime) startTime = now;
    const frameElapsed = (now - (previousTime || now)) / 1000;
    const delta = Math.min(frameElapsed, 0.04);
    previousTime = now;
    const elapsed = (now - startTime) / 1000;
    const assembly = Math.max(0, Math.min(1, (elapsed - 0.85) / 2.8));
    const easedAssembly = assembly * assembly * (3 - 2 * assembly);
    setPhase(pointerActive ? 'repelled' : assembly < 1 ? (assembly ? 'assembling' : 'dispersed') : 'assembled');

    const photoTarget = easedAssembly * (pointerActive ? 0.035 : 0.78);
    photoOpacity += (photoTarget - photoOpacity) * (1 - Math.exp(-4.8 * delta));
    if (photoLayer) photoLayer.style.opacity = photoOpacity.toFixed(3);

    const spring = elapsed < 0.85 ? 0.08 : 0.7 + easedAssembly * 9.2;
    const damping = Math.exp((elapsed < 0.85 ? -1.8 : -5.2) * delta);
    const centerX = width * 0.5, centerY = height * 0.5;
    const livingMotion = 1 - photoOpacity * 0.8;
    const breathe = 1 + Math.sin(elapsed * 0.7) * 0.005 * easedAssembly * livingMotion;
    const waveX = Math.sin(elapsed * 0.8) * 0.35 * easedAssembly * livingMotion;
    const waveY = Math.cos(elapsed * 0.65) * 0.35 * easedAssembly * livingMotion;
    const radius = Math.max(110, Math.min(width, height) * 0.28);
    const radiusSquared = radius * radius;
    for (let i = 0; i < particleCount; i++) {
      const offset = i * 2;
      let x = positions[offset], y = positions[offset + 1];
      let vx = velocities[offset], vy = velocities[offset + 1];
      const tx = centerX + (targets[offset] - centerX) * breathe + waveX;
      const ty = centerY + (targets[offset + 1] - centerY) * breathe + waveY;
      let ax = (tx - x) * spring;
      let ay = (ty - y) * spring;
      if (pointerActive) {
        const dx = x - pointerX, dy = y - pointerY;
        const distanceSquared = dx * dx + dy * dy;
        if (distanceSquared < radiusSquared && distanceSquared > 0.01) {
          const distance = Math.sqrt(distanceSquared);
          const force = (1 - distance / radius) * 380;
          const swirl = force * 0.14;
          ax += (dx / distance) * force - (dy / distance) * swirl;
          ay += (dy / distance) * force + (dx / distance) * swirl;
        }
      }
      vx = (vx + ax * delta) * damping;
      vy = (vy + ay * delta) * damping;
      x += vx * delta;
      y += vy * delta;
      positions[offset] = x;
      positions[offset + 1] = y;
      velocities[offset] = vx;
      velocities[offset + 1] = vy;
    }

    draw(elapsed, easedAssembly);
    if (now - lastQualityCheck > 1800) {
      const fps = fpsFrames / Math.max(0.001, fpsWindow / 1000);
      quality = fps > 52 ? Math.min(1, quality + 0.04) : fps < 26 ? Math.max(0.78, quality - 0.06) : quality;
      const nextRenderScale = fps < 38 ? Math.max(0.66, renderScale - 0.1) : fps > 55 ? Math.min(1, renderScale + 0.04) : renderScale;
      if (nextRenderScale !== renderScale) {
        renderScale = nextRenderScale;
        resize(false);
      }
      canvas.dataset.fps = String(Math.round(fps));
      fpsFrames = 0; fpsWindow = 0; lastQualityCheck = now;
    }
    fpsFrames++;
    fpsWindow += frameElapsed * 1000;
    frame = requestAnimationFrame(animate);
  }

  function onPointerMove(event) {
    const rect = canvas.getBoundingClientRect();
    pointerX = event.clientX - rect.left;
    pointerY = event.clientY - rect.top;
    pointerActive = true;
  }
  function onPointerLeave() { pointerActive = false; }
  function onPointerUp(event) {
    if (event.pointerType !== 'mouse') onPointerLeave();
  }
  function onVisibilityChange() {
    if (!document.hidden && visible && !reducedMotion && !frame) {
      previousTime = 0;
      frame = requestAnimationFrame(animate);
    }
  }
  function onReducedMotionChange() {
    reducedMotion = motionPreference.matches;
    if (reducedMotion) {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 2] = targets[i * 2];
        positions[i * 2 + 1] = targets[i * 2 + 1];
        velocities[i * 2] = velocities[i * 2 + 1] = 0;
      }
      setPhase('assembled');
      photoOpacity = 1;
      if (photoLayer) photoLayer.style.opacity = '1';
      draw(0, 1);
    } else if (!frame && visible && !document.hidden) {
      startTime = performance.now() - 3.35 * 1000;
      frame = requestAnimationFrame(animate);
    }
  }

  canvas.addEventListener('pointermove', onPointerMove, { passive: true, signal: abort.signal });
  canvas.addEventListener('pointerleave', onPointerLeave, { passive: true, signal: abort.signal });
  canvas.addEventListener('pointerdown', onPointerMove, { passive: true, signal: abort.signal });
  canvas.addEventListener('pointerup', onPointerUp, { passive: true, signal: abort.signal });
  document.addEventListener('visibilitychange', onVisibilityChange, { signal: abort.signal });
  if (motionPreference.addEventListener) motionPreference.addEventListener('change', onReducedMotionChange, { signal: abort.signal });
  const observer = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
  if (observer) observer.observe(canvas.parentElement || canvas);
  const intersection = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    visible = entries.some((entry) => entry.isIntersecting);
    if (visible) onVisibilityChange();
    else if (frame) { cancelAnimationFrame(frame); frame = 0; }
  }, { rootMargin: '100px' }) : null;
  if (intersection) intersection.observe(canvas);
  resize();
  if (reducedMotion) setPhase('assembled');
  if (photoLayer && reducedMotion) photoLayer.style.opacity = '1';

  return {
    particleCount,
    resize,
    dispose() {
      disposed = true;
      if (frame) cancelAnimationFrame(frame);
      abort.abort();
      observer?.disconnect();
      intersection?.disconnect();
      sourceCanvas.width = sourceCanvas.height = 1;
      canvas.width = canvas.height = 1;
    },
  };
}
