(function () {
  "use strict";

  const config = window.SITE_CONFIG || {};

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el && typeof text === "string") {
      el.textContent = text;
    }
  }

  const storySparks = [];

  function spawnStorySparks(x, y, count = 6, mode = "gold") {
    for (let i = 0; i < count; i += 1) {
      if (storySparks.length >= 64) break;
      const angle = Math.random() * Math.PI * 2;
      const speed =
        mode === "purr"
          ? 18 + Math.random() * 24
          : mode === "magma"
            ? 38 + Math.random() * 88
            : 30 + Math.random() * 68;
      storySparks.push({
        x: x + (Math.random() - 0.5) * 14,
        y: y + (Math.random() - 0.5) * 10,
        vx: Math.cos(angle) * speed * (mode === "magma" ? 0.85 : 1),
        vy:
          mode === "purr"
            ? -26 - Math.random() * 28
            : mode === "magma"
              ? Math.sin(angle) * speed * 0.65 - 62
              : Math.sin(angle) * speed - 24,
        r:
          mode === "purr"
            ? 1.5 + Math.random() * 1.4
            : mode === "magma"
              ? 1.5 + Math.random() * 2.1
              : 1.3 + Math.random() * 1.8,
        life: 0,
        maxLife:
          mode === "purr"
            ? 0.9 + Math.random() * 0.4
            : mode === "magma"
              ? 0.48 + Math.random() * 0.4
              : 0.55 + Math.random() * 0.35,
        mode,
      });
    }
  }

  function hydrateIdentity() {
    if (config.pageTitle) {
      document.title = config.pageTitle;
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && config.pageDescription) {
      metaDesc.setAttribute("content", config.pageDescription);
    }

    const cp = config.centerpiece || {};
    const avatarLink = document.getElementById("avatar-link");
    if (avatarLink) {
      if (cp.githubUrl) {
        avatarLink.href = cp.githubUrl;
      }
      if (cp.name) {
        avatarLink.setAttribute("aria-label", `Visit ${cp.name} on GitHub`);
      }
    }

    const avatarImg = document.getElementById("center-avatar");
    const avatarFallback = document.getElementById("center-avatar-fallback");
    if (avatarFallback && config.monogram) {
      avatarFallback.textContent = config.monogram;
    }

    if (avatarImg && cp.avatarUrl) {
      avatarImg.src = cp.avatarUrl;
      avatarImg.alt = cp.avatarAlt || cp.name || "Portrait";
      avatarImg.setAttribute("draggable", "false");
      avatarImg.addEventListener("error", () => {
        avatarImg.classList.add("is-hidden");
        if (avatarFallback) avatarFallback.classList.remove("is-hidden");
      });
    } else if (avatarImg && avatarFallback) {
      avatarImg.classList.add("is-hidden");
      avatarFallback.classList.remove("is-hidden");
    }

    setText("name-veil", cp.name || "Loongyuan Lee");
    setText("name-true", cp.trueName || "Li Haolong");
    setText("sig-prefix", cp.signaturePrefix || "“Who was ");
    setText("sig-suffix", cp.signatureSuffix || "?”");
  }

  /* ========================================================================
     Living Nature Canvas:
     Left Botanical Petals & Pollen + Right Fluid Steering Fish Stream
     ======================================================================== */
  function setupNatureCanvas() {
    const canvas = document.getElementById("nature-canvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let pointer = {
      x: -9999,
      y: -9999,
      prevX: -9999,
      prevY: -9999,
      vx: 0,
      vy: 0,
      lastMoveMs: 0,
      lastRipple: 0,
      lastPawMs: 0,
      lastPawX: -9999,
      lastPawY: -9999,
      pawSide: 1,
    };
    const crestCenter = { x: 0, y: 0 };
    const lightState = { current: 0.8, target: 0.8, applied: -1 };
    const floraRect = { left: 0, top: 0, width: 533, height: 800, right: 533 };

    function updateLayoutOrigins() {
      const crestEl = document.querySelector(".crest-svg");
      if (!crestEl) {
        crestCenter.x = width * 0.5;
        crestCenter.y = height * 0.34;
      } else {
        const rect = crestEl.getBoundingClientRect();
        crestCenter.x = rect.left + rect.width * 0.5;
        crestCenter.y = rect.top + rect.height * 0.5;
      }
      document.documentElement.style.setProperty("--crest-x", `${crestCenter.x.toFixed(1)}px`);
      document.documentElement.style.setProperty("--crest-y", `${crestCenter.y.toFixed(1)}px`);

      const floraEl = document.querySelector(".flora-svg");
      if (floraEl) {
        const fRect = floraEl.getBoundingClientRect();
        floraRect.left = fRect.left;
        floraRect.top = fRect.top;
        floraRect.width = fRect.width || width * 0.45;
        floraRect.height = fRect.height || height;
        floraRect.right = fRect.right;
      }
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      updateLayoutOrigins();
    }

    resize();

    // Hover wheel control across the entire crest backdrop (including seafood pins)
    const crestBackdrop = document.getElementById("crest-backdrop");
    const crestHit = document.getElementById("crest-hit");
    if (crestBackdrop) {
      crestBackdrop.addEventListener(
        "wheel",
        (event) => {
          if (crestBackdrop.classList.contains("is-magma-charged")) return;
          event.preventDefault();
          const normalized =
            Math.sign(event.deltaY) *
            (Math.min(Math.abs(event.deltaY), 120) / 120);
          lightState.target = Math.max(
            0,
            Math.min(1, lightState.target - normalized * 0.14)
          );
        },
        { passive: false }
      );
    }
    if (crestHit) {
      // Gentle tap cycle for touch devices without a scroll wheel
      crestHit.addEventListener("pointerup", (event) => {
        if (event.pointerType !== "touch") return;
        if (crestBackdrop && crestBackdrop.classList.contains("is-magma-ready")) return;
        const stops = [0.1, 0.42, 0.92];
        const next =
          stops.find((s) => s > lightState.target + 0.08) ?? stops[0];
        lightState.target = next;
      });
    }

    // Left-side floating botanical pollen motes
    const pollen = Array.from({ length: 26 }, (_, i) => ({
      rx: 0.03 + ((i * 0.037) % 0.39),
      ry: i / 26,
      r: 0.8 + (i % 4) * 0.4,
      vx: 0.05 + (i % 5) * 0.025,
      vy: -0.1 - (i % 4) * 0.04,
      phase: i * 0.9,
      alpha: 0.22 + (i % 4) * 0.09,
    }));

    // Left-side wind-spring SVG botanical elements (sakura twig + 4 spider lilies) & fading paw-pad stamps
    const windZones = [
      { el: document.getElementById("wind-sakura"), sx: 155, sy: 120, radius: 220, maxAngle: 7.5, k: 24, damp: 4.0, dirSign: -1, angle: 0, vel: 0, active: false },
      { el: document.getElementById("wind-lily-1"), sx: 198, sy: 347, radius: 195, maxAngle: 9.5, k: 27, damp: 4.1, dirSign: 1, angle: 0, vel: 0, active: false },
      { el: document.getElementById("wind-lily-2"), sx: 292, sy: 438, radius: 185, maxAngle: 10.5, k: 29, damp: 4.2, dirSign: 1, angle: 0, vel: 0, active: false },
      { el: document.getElementById("wind-lily-3"), sx: 96, sy: 446, radius: 185, maxAngle: 10.5, k: 28, damp: 4.2, dirSign: 1, angle: 0, vel: 0, active: false },
      { el: document.getElementById("wind-lily-4"), sx: 222, sy: 603, radius: 190, maxAngle: 9.0, k: 30, damp: 4.3, dirSign: 1, angle: 0, vel: 0, active: false },
    ];
    const pawPrints = [];
    let maxLightNotified = false;

    function floraToScreen(sx, sy) {
      return {
        x: floraRect.left + (sx / 600) * floraRect.width,
        y: floraRect.top + (sy / 900) * floraRect.height,
      };
    }

    function updateFloraWind(dt) {
      const pointerSpeed = Math.hypot(pointer.vx, pointer.vy);
      const isLeftActive = pointer.x > -1000 && pointer.x < Math.max(width * 0.48, floraRect.right + 40);

      for (let i = 0; i < windZones.length; i += 1) {
        const z = windZones[i];
        if (!z.el) continue;

        if (isLeftActive && pointerSpeed > 14) {
          const pos = floraToScreen(z.sx, z.sy);
          const dx = pos.x - pointer.x;
          const dy = pos.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < z.radius) {
            const falloff = Math.pow(1 - dist / z.radius, 1.7);
            const gust = (pointer.vx * 0.048 + (dx > 0 ? 6 : -6)) * z.dirSign;
            z.vel += gust * falloff * dt * 24;
          }
        }

        // Damped spring return
        const acc = -z.k * z.angle - z.damp * z.vel;
        z.vel += acc * dt;
        z.angle = Math.max(-z.maxAngle, Math.min(z.maxAngle, z.angle + z.vel * dt));

        if (Math.abs(z.angle) > 0.03 || Math.abs(z.vel) > 0.03) {
          z.active = true;
          z.el.style.transform = `rotate(${z.angle.toFixed(2)}deg)`;
        } else if (z.active) {
          z.active = false;
          z.angle = 0;
          z.vel = 0;
          z.el.style.transform = "";
        }
      }
    }

    function streamPoint(progress, laneOffset, timeSec) {
      const isNarrow = width < 820;
      const baseAnchor = isNarrow ? 0.83 : 0.79;
      const waveSpan = isNarrow ? width * 0.055 : Math.min(width * 0.085, 78);

      const y = height + 110 - progress * (height + 220);
      const sCurve =
        Math.sin(progress * Math.PI * 1.9 + timeSec * 0.3) * waveSpan +
        Math.cos(progress * Math.PI * 3.1 - timeSec * 0.2) * (waveSpan * 0.3);

      let x = width * (baseAnchor + laneOffset) + sCurve;
      const minRightX = isNarrow ? width * 0.6 : width * 0.56;
      x = Math.max(minRightX, Math.min(width - 18, x));
      return { x, y };
    }

    const SPAN = 1.24;
    const rawFishSpecs = [
      // Hero Koi
      { offset: 0.18, speed: 0.048, lane: -0.025, length: 92, thickness: 14.5, swimRate: 5.2, swimPhase: 0.2, tone: "gold", alpha: 0.88 },
      { offset: 0.54, speed: 0.044, lane: 0.04, length: 84, thickness: 13.0, swimRate: 4.9, swimPhase: 2.1, tone: "ivory", alpha: 0.78 },
      { offset: 0.88, speed: 0.051, lane: -0.05, length: 78, thickness: 12.0, swimRate: 5.5, swimPhase: 4.3, tone: "gold", alpha: 0.76 },
      // Medium Stream Companions
      { offset: 0.06, speed: 0.056, lane: 0.055, length: 58, thickness: 8.8, swimRate: 6.1, swimPhase: 1.1, tone: "champagne", alpha: 0.68 },
      { offset: 0.32, speed: 0.053, lane: -0.07, length: 54, thickness: 8.2, swimRate: 6.3, swimPhase: 3.5, tone: "ivory", alpha: 0.62 },
      { offset: 0.45, speed: 0.058, lane: 0.02, length: 52, thickness: 7.9, swimRate: 6.5, swimPhase: 0.7, tone: "gold", alpha: 0.66 },
      { offset: 0.72, speed: 0.055, lane: -0.015, length: 56, thickness: 8.4, swimRate: 6.0, swimPhase: 2.9, tone: "champagne", alpha: 0.65 },
      { offset: 0.99, speed: 0.054, lane: 0.06, length: 50, thickness: 7.6, swimRate: 6.2, swimPhase: 5.1, tone: "ivory", alpha: 0.58 },
      // Sleek Minnows
      { offset: 0.12, speed: 0.066, lane: -0.01, length: 36, thickness: 5.4, swimRate: 7.4, swimPhase: 0.4, tone: "ivory", alpha: 0.55 },
      { offset: 0.39, speed: 0.069, lane: 0.075, length: 34, thickness: 5.0, swimRate: 7.6, swimPhase: 1.9, tone: "champagne", alpha: 0.52 },
      { offset: 0.64, speed: 0.063, lane: -0.058, length: 38, thickness: 5.6, swimRate: 7.2, swimPhase: 4.8, tone: "gold", alpha: 0.58 },
      { offset: 0.82, speed: 0.068, lane: 0.068, length: 33, thickness: 4.8, swimRate: 7.7, swimPhase: 3.1, tone: "ivory", alpha: 0.5 },
    ];

    function seedFishTrail(fish, progress, timeSec) {
      const p0 = streamPoint(progress, fish.lane, timeSec);
      const pAhead = streamPoint(progress + 0.014, fish.lane, timeSec);
      const heading = Math.atan2(pAhead.y - p0.y, pAhead.x - p0.x);
      fish.x = p0.x;
      fish.y = p0.y;
      fish.heading = heading;
      fish.lastProgress = progress;
      fish.boost = 0;
      fish.trail = [];
      const steps = 28;
      const stepLen = (fish.length * 1.35) / steps;
      for (let i = 0; i <= steps; i += 1) {
        fish.trail.push({
          x: p0.x - Math.cos(heading) * i * stepLen,
          y: p0.y - Math.sin(heading) * i * stepLen,
        });
      }
    }

    const COLLISION_FRACS = [0.09, 0.34, 0.62, 0.88];

    const fishSchool = rawFishSpecs.map((spec) => {
      const fish = {
        ...spec,
        mass: spec.length * spec.thickness,
        x: 0,
        y: 0,
        heading: -Math.PI / 2,
        boost: 0,
        lastProgress: spec.offset,
        trail: [],
        nodes: [],
      };
      seedFishTrail(fish, spec.offset - 0.06, 0);
      return fish;
    });

    function refreshFishNodes(fish) {
      const radii = [
        fish.thickness * 0.92 + 5,
        fish.thickness + 6,
        fish.thickness * 0.72 + 5,
        fish.thickness * 0.48 + 5,
      ];
      fish.nodes = COLLISION_FRACS.map((u, idx) => {
        const pt = sampleTrailAtDistance(fish.trail, u * fish.length, fish.heading);
        return { x: pt.x, y: pt.y, r: radii[idx] };
      });
    }

    fishSchool.forEach(refreshFishNodes);
    for (let initPass = 0; initPass < 5; initPass += 1) {
      resolveFishCollisions();
    }

    function nudgeFishBody(fish, dx, dy) {
      fish.x += dx;
      fish.y += dy;
      const n = fish.trail.length;
      for (let i = 0; i < n; i += 1) {
        const w = 1 - (i / Math.max(1, n - 1)) * 0.45;
        fish.trail[i].x += dx * w;
        fish.trail[i].y += dy * w;
      }
      for (let i = 0; i < fish.nodes.length; i += 1) {
        const w = 1 - (i / Math.max(1, fish.nodes.length - 1)) * 0.35;
        fish.nodes[i].x += dx * w;
        fish.nodes[i].y += dy * w;
      }
    }

    // Multi-pass capsule squeeze solver preventing any two fish from overlapping
    function resolveFishCollisions() {
      const PASSES = 4;
      const GAP = 8;
      const minRight = width < 820 ? width * 0.5 : width * 0.48;
      const maxRight = width - 16;

      for (let pass = 0; pass < PASSES; pass += 1) {
        for (let i = 0; i < fishSchool.length; i += 1) {
          const a = fishSchool[i];
          for (let j = i + 1; j < fishSchool.length; j += 1) {
            const b = fishSchool[j];
            if (
              Math.abs(a.x - b.x) > a.length + b.length + 44 ||
              Math.abs(a.y - b.y) > a.length + b.length + 44
            ) {
              continue;
            }

            const invA = 1 / a.mass;
            const invB = 1 / b.mass;
            const shareA = invA / (invA + invB);
            const shareB = invB / (invA + invB);

            for (let na = 0; na < a.nodes.length; na += 1) {
              const nodeA = a.nodes[na];
              for (let nb = 0; nb < b.nodes.length; nb += 1) {
                const nodeB = b.nodes[nb];
                const dx = nodeA.x - nodeB.x;
                const dy = nodeA.y - nodeB.y;
                const minDist = nodeA.r + nodeB.r + GAP;
                const distSq = dx * dx + dy * dy;

                if (distSq < minDist * minDist) {
                  const dist = Math.sqrt(distSq);
                  const nx = dist > 0.01 ? dx / dist : (i % 2 === 0 ? 1 : -1);
                  const ny = dist > 0.01 ? dy / dist : 0;
                  const pen = (minDist - dist) * 0.72;

                  nudgeFishBody(a, nx * pen * shareA, ny * pen * shareA);
                  nudgeFishBody(b, -nx * pen * shareB, -ny * pen * shareB);
                }
              }
            }
          }

          if (pass < PASSES - 1) {
            if (a.x < minRight) {
              nudgeFishBody(a, (minRight - a.x) * 0.6, 0);
            } else if (a.x > maxRight) {
              nudgeFishBody(a, (maxRight - a.x) * 0.6, 0);
            }
          }
        }
      }
    }

    // Ambient + pointer-spawned water ripples
    const ripples = [
      { x: 0, y: 0, progress: 0.25, lane: -0.02, radius: 6, maxRadius: 48, alpha: 0.26, ambient: true },
      { x: 0, y: 0, progress: 0.62, lane: 0.03, radius: 24, maxRadius: 52, alpha: 0.2, ambient: true },
      { x: 0, y: 0, progress: 0.44, lane: -0.05, radius: 38, maxRadius: 46, alpha: 0.18, ambient: true },
    ];
    const pointerRipples = [];

    function fishProfileHalfWidth(u, maxHalf) {
      if (u < 0.18) {
        const t = u / 0.18;
        return maxHalf * Math.sin(t * (Math.PI / 2)) * 0.92;
      }
      if (u < 0.35) {
        const t = (u - 0.18) / 0.17;
        return maxHalf * (0.92 + 0.08 * Math.sin(t * Math.PI));
      }
      const t = (u - 0.35) / 0.65;
      return maxHalf * Math.pow(1 - t, 1.35) * 0.95 + 0.7;
    }

    function getFishPalette(tone, alpha) {
      if (tone === "gold") {
        return {
          head: `rgba(237, 215, 164, ${(alpha * 0.92).toFixed(3)})`,
          tail: `rgba(180, 142, 74, ${(alpha * 0.26).toFixed(3)})`,
          stroke: `rgba(237, 215, 164, ${(alpha * 0.82).toFixed(3)})`,
          fin: `rgba(212, 180, 117, ${(alpha * 0.38).toFixed(3)})`,
        };
      }
      if (tone === "ivory") {
        return {
          head: `rgba(243, 237, 226, ${(alpha * 0.84).toFixed(3)})`,
          tail: `rgba(212, 180, 117, ${(alpha * 0.22).toFixed(3)})`,
          stroke: `rgba(243, 237, 226, ${(alpha * 0.65).toFixed(3)})`,
          fin: `rgba(243, 237, 226, ${(alpha * 0.3).toFixed(3)})`,
        };
      }
      return {
        head: `rgba(212, 180, 117, ${(alpha * 0.76).toFixed(3)})`,
        tail: `rgba(140, 116, 72, ${(alpha * 0.2).toFixed(3)})`,
        stroke: `rgba(212, 180, 117, ${(alpha * 0.6).toFixed(3)})`,
        fin: `rgba(212, 180, 117, ${(alpha * 0.3).toFixed(3)})`,
      };
    }

    // Update each fish with smooth steering physics + trail-following spine
    function updateFish(fish, dt, timeSec) {
      const progress = ((fish.offset + timeSec * fish.speed) % SPAN) - 0.06;

      // Clean wrap at off-screen bottom
      if (progress < fish.lastProgress - 0.5) {
        seedFishTrail(fish, progress, timeSec);
        return;
      }
      fish.lastProgress = progress;

      const anchor = streamPoint(progress, fish.lane, timeSec);
      const anchorAhead = streamPoint(progress + 0.015, fish.lane, timeSec);
      const tdx = anchorAhead.x - anchor.x;
      const tdy = anchorAhead.y - anchor.y;
      const tLen = Math.hypot(tdx, tdy) || 1;
      const tx = tdx / tLen;
      const ty = tdy / tLen;

      const baseSpeedPx = fish.speed * (height + 220);

      // Soft spring pull back to stream lane
      const pullX = (anchor.x - fish.x) * 2.6;
      const pullY = (anchor.y - fish.y) * 2.6;

      let desVx = tx * baseSpeedPx + pullX;
      let desVy = ty * baseSpeedPx + pullY;

      // Pre-emptive steering avoidance around neighboring fish so fast minnows overtake cleanly
      for (let k = 0; k < fishSchool.length; k += 1) {
        const other = fishSchool[k];
        if (other === fish) continue;
        const sepR = fish.thickness + other.thickness + 38;
        for (let nb = 0; nb < other.nodes.length; nb += 1) {
          const nOther = other.nodes[nb];
          const sdx = fish.x - nOther.x;
          const sdy = fish.y - nOther.y;
          const sDist = Math.hypot(sdx, sdy);
          if (sDist < sepR) {
            const w = Math.pow(1 - sDist / sepR, 2);
            const ux = sDist > 0.5 ? sdx / sDist : 1;
            const uy = sDist > 0.5 ? sdy / sDist : 0;
            const cross = tx * uy - ty * ux;
            const side = cross >= 0 ? 1 : -1;
            desVx += (ux * 0.75 + -uy * side * 0.55) * 165 * w;
            desVy += (uy * 0.75 + ux * side * 0.55) * 165 * w;
          }
        }
      }

      // Smooth tangential + radial cursor avoidance
      fish.boost = Math.max(0, fish.boost - dt * 1.6);
      if (pointer.x > -1000) {
        const dx = fish.x - pointer.x;
        const dy = fish.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        const AVOID_R = 155;

        if (dist < AVOID_R) {
          const strength = Math.pow(1 - dist / AVOID_R, 2);
          fish.boost = Math.max(fish.boost, strength);

          const ux = dist > 1 ? dx / dist : 1;
          const uy = dist > 1 ? dy / dist : 0;

          // Choose side-swerve direction consistently via cross product against current heading
          const hx = Math.cos(fish.heading);
          const hy = Math.sin(fish.heading);
          const cross = hx * uy - hy * ux;
          const side = cross >= 0 ? 1 : -1;
          const tangX = -uy * side;
          const tangY = ux * side;

          const steerX = ux * 0.72 + tangX * 0.58;
          const steerY = uy * 0.72 + tangY * 0.58;
          const steerNorm = Math.hypot(steerX, steerY) || 1;
          const avoidSpeed = 250 * strength;

          desVx += (steerX / steerNorm) * avoidSpeed;
          desVy += (steerY / steerNorm) * avoidSpeed;
        }
      }

      const desiredSpeed = Math.min(310, Math.max(baseSpeedPx * 0.75, Math.hypot(desVx, desVy)));
      const desiredAngle = Math.atan2(desVy, desVx);
      const angleDelta = Math.atan2(
        Math.sin(desiredAngle - fish.heading),
        Math.cos(desiredAngle - fish.heading)
      );

      // Rate-limited smooth turning prevents snapping or 180-deg flip
      const maxTurn = (3.8 + fish.boost * 3.8) * dt;
      fish.heading += Math.max(-maxTurn, Math.min(maxTurn, angleDelta));

      fish.x += Math.cos(fish.heading) * desiredSpeed * dt;
      fish.y += Math.sin(fish.heading) * desiredSpeed * dt;

      // Keep fish gracefully within right canvas zone
      const minRight = width < 820 ? width * 0.52 : width * 0.5;
      if (fish.x < minRight) {
        fish.x += (minRight - fish.x) * Math.min(1, dt * 4);
      }

      // Advance tail undulation faster when startled
      fish.swimPhase += dt * fish.swimRate * (1 + fish.boost * 1.45);

      // Push head into trail for curved S-turn body following
      const head = fish.trail[0];
      if (!head || Math.hypot(fish.x - head.x, fish.y - head.y) >= 2.2) {
        fish.trail.unshift({ x: fish.x, y: fish.y });
        if (fish.trail.length > 42) {
          fish.trail.pop();
        }
      } else {
        head.x = fish.x;
        head.y = fish.y;
      }
    }

    function sampleTrailAtDistance(trail, targetDist, fallbackHeading) {
      if (trail.length === 0) return { x: 0, y: 0 };
      if (targetDist <= 0 || trail.length === 1) return { ...trail[0] };

      let accum = 0;
      for (let i = 0; i < trail.length - 1; i += 1) {
        const a = trail[i];
        const b = trail[i + 1];
        const seg = Math.hypot(b.x - a.x, b.y - a.y);
        if (accum + seg >= targetDist && seg > 0.001) {
          const t = (targetDist - accum) / seg;
          return {
            x: a.x + (b.x - a.x) * t,
            y: a.y + (b.y - a.y) * t,
          };
        }
        accum += seg;
      }

      const last = trail[trail.length - 1];
      const rem = targetDist - accum;
      return {
        x: last.x - Math.cos(fallbackHeading) * rem,
        y: last.y - Math.sin(fallbackHeading) * rem,
      };
    }

    function drawArticulatedFish(fish, lightMul) {
      const edgeFade =
        Math.min(1, Math.max(0, (fish.y + 85) / 145)) *
        Math.min(1, Math.max(0, (height + 85 - fish.y) / 145));
      const mobileScale = width < 820 ? 0.58 : 1;
      const effectiveAlpha = Math.min(1, fish.alpha * edgeFade * mobileScale * lightMul);
      if (effectiveAlpha <= 0.02) return;

      const palette = getFishPalette(fish.tone, effectiveAlpha);
      const SEGMENTS = 14;
      const baseSpine = [];

      for (let i = 0; i < SEGMENTS; i += 1) {
        const u = i / (SEGMENTS - 1);
        baseSpine.push(sampleTrailAtDistance(fish.trail, u * fish.length, fish.heading));
      }

      // Add smooth traveling swimming sine wave perpendicular to local trail tangent
      const spine = [];
      for (let i = 0; i < SEGMENTS; i += 1) {
        const u = i / (SEGMENTS - 1);
        const curr = baseSpine[i];
        const prev = baseSpine[Math.max(0, i - 1)];
        const next = baseSpine[Math.min(SEGMENTS - 1, i + 1)];
        const tx = prev.x - next.x;
        const ty = prev.y - next.y;
        const len = Math.hypot(tx, ty) || 1;
        const perpX = -ty / len;
        const perpY = tx / len;

        const amp = fish.length * (0.1 + fish.boost * 0.03) * Math.pow(u, 1.42);
        const sway = Math.sin(fish.swimPhase - u * 3.8) * amp;

        spine.push({
          x: curr.x + perpX * sway,
          y: curr.y + perpY * sway,
        });
      }

      const leftPts = [];
      const rightPts = [];
      for (let i = 0; i < SEGMENTS; i += 1) {
        const u = i / (SEGMENTS - 1);
        const curr = spine[i];
        const prev = spine[Math.max(0, i - 1)];
        const next = spine[Math.min(SEGMENTS - 1, i + 1)];
        const tx = next.x - prev.x;
        const ty = next.y - prev.y;
        const len = Math.hypot(tx, ty) || 1;
        const nx = -ty / len;
        const ny = tx / len;
        const hw = fishProfileHalfWidth(u, fish.thickness);

        leftPts.push({ x: curr.x + nx * hw, y: curr.y + ny * hw });
        rightPts.push({ x: curr.x - nx * hw, y: curr.y - ny * hw });
      }

      // Pectoral Fins aligned to local body tangent at shoulder (segment 3)
      const finAnchor = spine[3];
      const shoulderDir = Math.atan2(spine[1].y - spine[4].y, spine[1].x - spine[4].x);
      const sPerpX = -Math.sin(shoulderDir);
      const sPerpY = Math.cos(shoulderDir);
      const finSway = Math.sin(fish.swimPhase - 0.8) * 0.18;
      const finLen = fish.length * 0.29;
      [-1, 1].forEach((side) => {
        const finAngle = shoulderDir + side * (2.28 + finSway);
        const tipX = finAnchor.x + Math.cos(finAngle) * finLen;
        const tipY = finAnchor.y + Math.sin(finAngle) * finLen;
        const ctrlX =
          finAnchor.x + Math.cos(finAngle - side * 0.35) * (finLen * 0.65);
        const ctrlY =
          finAnchor.y + Math.sin(finAngle - side * 0.35) * (finLen * 0.65);

        ctx.beginPath();
        ctx.moveTo(finAnchor.x, finAnchor.y);
        ctx.quadraticCurveTo(ctrlX, ctrlY, tipX, tipY);
        ctx.quadraticCurveTo(
          spine[5].x + sPerpX * side * (fish.thickness * 0.5),
          spine[5].y + sPerpY * side * (fish.thickness * 0.5),
          spine[5].x,
          spine[5].y
        );
        ctx.closePath();
        ctx.fillStyle = palette.fin;
        ctx.fill();
      });

      // Flowing Forked Caudal Tail Fin
      const tailRoot = spine[SEGMENTS - 1];
      const tailPre = spine[SEGMENTS - 3];
      const tailDir = Math.atan2(tailRoot.y - tailPre.y, tailRoot.x - tailPre.x);
      const tailLen = fish.length * 0.38;
      const tailWhip = Math.sin(fish.swimPhase - 4.1) * 0.26;

      const lobe1Angle = tailDir + 0.42 + tailWhip;
      const lobe2Angle = tailDir - 0.42 + tailWhip;
      const notchX = tailRoot.x + Math.cos(tailDir + tailWhip * 0.7) * (tailLen * 0.48);
      const notchY = tailRoot.y + Math.sin(tailDir + tailWhip * 0.7) * (tailLen * 0.48);

      ctx.beginPath();
      ctx.moveTo(tailRoot.x, tailRoot.y);
      ctx.quadraticCurveTo(
        tailRoot.x + Math.cos(lobe1Angle - 0.2) * (tailLen * 0.55),
        tailRoot.y + Math.sin(lobe1Angle - 0.2) * (tailLen * 0.55),
        tailRoot.x + Math.cos(lobe1Angle) * tailLen,
        tailRoot.y + Math.sin(lobe1Angle) * tailLen
      );
      ctx.quadraticCurveTo(
        notchX,
        notchY,
        tailRoot.x + Math.cos(lobe2Angle) * tailLen,
        tailRoot.y + Math.sin(lobe2Angle) * tailLen
      );
      ctx.quadraticCurveTo(
        tailRoot.x + Math.cos(lobe2Angle + 0.2) * (tailLen * 0.55),
        tailRoot.y + Math.sin(lobe2Angle + 0.2) * (tailLen * 0.55),
        tailRoot.x,
        tailRoot.y
      );
      ctx.closePath();
      ctx.fillStyle = palette.fin;
      ctx.fill();

      // Main Tapered Body
      ctx.beginPath();
      ctx.moveTo(spine[0].x, spine[0].y);
      for (let i = 1; i < SEGMENTS; i += 1) {
        const prev = leftPts[i - 1];
        const curr = leftPts[i];
        ctx.quadraticCurveTo(
          prev.x,
          prev.y,
          (prev.x + curr.x) * 0.5,
          (prev.y + curr.y) * 0.5
        );
      }
      ctx.lineTo(tailRoot.x, tailRoot.y);
      for (let i = SEGMENTS - 1; i >= 1; i -= 1) {
        const curr = rightPts[i];
        const next = rightPts[i - 1];
        ctx.quadraticCurveTo(
          curr.x,
          curr.y,
          (curr.x + next.x) * 0.5,
          (curr.y + next.y) * 0.5
        );
      }
      ctx.closePath();

      const bodyGrad = ctx.createLinearGradient(
        spine[0].x,
        spine[0].y,
        tailRoot.x,
        tailRoot.y
      );
      bodyGrad.addColorStop(0, palette.head);
      bodyGrad.addColorStop(1, palette.tail);
      ctx.fillStyle = bodyGrad;
      ctx.fill();

      ctx.lineWidth = 0.85;
      ctx.strokeStyle = palette.stroke;
      ctx.stroke();
    }

    function drawWaterRibbons(timeSec, lightMul) {
      const lanes = [-0.08, -0.02, 0.035, 0.085];
      const ribbonFade = (width < 820 ? 0.55 : 1) * lightMul;

      lanes.forEach((lane, idx) => {
        ctx.beginPath();
        const steps = 32;
        for (let s = 0; s <= steps; s += 1) {
          const p = s / steps;
          const pt = streamPoint(
            p,
            lane + Math.sin(timeSec * 0.65 + idx + p * 3.5) * 0.015,
            timeSec
          );
          if (s === 0) {
            ctx.moveTo(pt.x, pt.y);
          } else {
            ctx.lineTo(pt.x, pt.y);
          }
        }
        const grad = ctx.createLinearGradient(0, height, 0, 0);
        grad.addColorStop(0, "rgba(212, 180, 117, 0)");
        grad.addColorStop(0.25, `rgba(212, 180, 117, ${Math.min(0.22, 0.075 * ribbonFade).toFixed(3)})`);
        grad.addColorStop(0.75, `rgba(237, 215, 164, ${Math.min(0.26, 0.11 * ribbonFade).toFixed(3)})`);
        grad.addColorStop(1, "rgba(212, 180, 117, 0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = idx % 2 === 0 ? 1.1 : 0.75;
        ctx.stroke();
      });
    }

    function drawRipples(dt, timeSec, lightMul) {
      const mobileScale = (width < 820 ? 0.58 : 1) * lightMul;

      ripples.forEach((r) => {
        r.radius += dt * 15;
        r.progress += dt * 0.025;
        if (r.radius > r.maxRadius || r.progress > 0.92) {
          r.radius = 4;
          r.progress = 0.14 + Math.random() * 0.68;
          r.lane = (Math.random() - 0.5) * 0.12;
        }
        const life = 1 - r.radius / r.maxRadius;
        const pt = streamPoint(r.progress, r.lane, timeSec);
        ctx.beginPath();
        ctx.ellipse(pt.x, pt.y, r.radius, r.radius * 0.62, 0.25, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(237, 215, 164, ${Math.min(0.45, r.alpha * life * mobileScale).toFixed(3)})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      });

      for (let i = pointerRipples.length - 1; i >= 0; i -= 1) {
        const pr = pointerRipples[i];
        pr.radius += dt * 36;
        pr.y -= dt * 14;
        if (pr.radius >= pr.maxRadius) {
          pointerRipples.splice(i, 1);
          continue;
        }
        const life = 1 - pr.radius / pr.maxRadius;
        ctx.beginPath();
        ctx.ellipse(pr.x, pr.y, pr.radius, pr.radius * 0.66, 0.2, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(237, 215, 164, ${Math.min(0.55, 0.34 * life * lightMul).toFixed(3)})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }
    }

    function drawFloraParticles(dt, timeSec, lightMul) {
      const leftAlpha = (width < 820 ? 0.6 : 1) * lightMul;
      const leftZoneLimit = Math.max(width * 0.48, floraRect.right + 40);
      const pointerSpeed = Math.hypot(pointer.vx, pointer.vy);

      // Ambient pollen motes (swirling softly in left pointer breeze)
      pollen.forEach((m) => {
        m.rx += (m.vx * dt) / Math.max(width, 600);
        m.ry += (m.vy * dt) / Math.max(height, 600);
        if (m.ry < -0.05 || m.rx > 0.48) {
          m.rx = 0.02 + Math.random() * 0.34;
          m.ry = 1.04;
        }
        let px = m.rx * width + Math.sin(timeSec * 1.1 + m.phase) * 10;
        let py = m.ry * height;

        if (pointer.x > -1000 && pointer.x < leftZoneLimit && pointerSpeed > 18) {
          const dx = px - pointer.x;
          const dy = py - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            const f = Math.pow(1 - dist / 130, 1.5);
            m.rx += (pointer.vx * 0.24 * f * dt) / Math.max(width, 600);
            m.ry += (pointer.vy * 0.24 * f * dt) / Math.max(height, 600);
            px = m.rx * width + Math.sin(timeSec * 1.1 + m.phase) * 10;
            py = m.ry * height;
          }
        }

        const shimmer = 0.65 + 0.35 * Math.sin(timeSec * 1.6 + m.phase);
        ctx.beginPath();
        ctx.arc(px, py, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(237, 215, 164, ${Math.min(0.75, m.alpha * shimmer * leftAlpha).toFixed(3)})`;
        ctx.fill();
      });

      // Translucent embossed cat paw-pad stamp shadows along left pointer path
      for (let i = pawPrints.length - 1; i >= 0; i -= 1) {
        const paw = pawPrints[i];
        paw.life += dt;
        if (paw.life >= paw.maxLife) {
          pawPrints.splice(i, 1);
          continue;
        }

        const p = paw.life / paw.maxLife;
        const pressIn = Math.min(1, paw.life * 9.5);
        const fadeOut = 1 - Math.pow(p, 1.45);
        const alpha = pressIn * fadeOut * leftAlpha;
        if (alpha <= 0.01) continue;

        const scale = paw.scale * (1.1 - 0.1 * pressIn);
        ctx.save();
        ctx.translate(paw.x, paw.y);
        ctx.rotate(paw.angle);
        ctx.scale(scale, scale);

        const fillCol = `rgba(212, 180, 117, ${(0.28 * alpha).toFixed(3)})`;
        const strokeCol = `rgba(237, 215, 164, ${(0.52 * alpha).toFixed(3)})`;
        ctx.fillStyle = fillCol;
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = 0.85;

        // Soft obsidian halo beneath stamp so pad silhouettes stay distinct over dark flowers
        ctx.shadowColor = `rgba(4, 3, 6, ${(0.65 * alpha).toFixed(3)})`;
        ctx.shadowBlur = 6;

        // Metacarpal central trilobed paw cushion
        ctx.beginPath();
        ctx.moveTo(0, -1.2);
        ctx.bezierCurveTo(2.4, -2.2, 6.2, 1.0, 5.4, 4.4);
        ctx.bezierCurveTo(4.6, 7.0, 1.8, 6.8, 0, 5.5);
        ctx.bezierCurveTo(-1.8, 6.8, -4.6, 7.0, -5.4, 4.4);
        ctx.bezierCurveTo(-6.2, 1.0, -2.4, -2.2, 0, -1.2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Four fanning toe beans
        const toes = [
          [-6.6, -3.5, 2.0, 2.6, -0.4],
          [-2.3, -6.5, 2.15, 2.85, -0.14],
          [2.3, -6.5, 2.15, 2.85, 0.14],
          [6.6, -3.5, 2.0, 2.6, 0.4],
        ];
        for (let t = 0; t < toes.length; t += 1) {
          const [tx, ty, rx, ry, rot] = toes[t];
          ctx.beginPath();
          ctx.ellipse(tx, ty, rx, ry, rot, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    let lastTime = performance.now();
    let animId = 0;

    function renderFrame(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const timeSec = now * 0.001;

      // Decay pointer velocity smoothly when cursor stops
      pointer.vx *= Math.exp(-dt * 6.5);
      pointer.vy *= Math.exp(-dt * 6.5);

      // Smoothly ease crest light intensity & sync CSS custom property
      lightState.current += (lightState.target - lightState.current) * Math.min(1, dt * 8.5);
      if (Math.abs(lightState.current - lightState.applied) > 0.001) {
        lightState.applied = lightState.current;
        document.documentElement.style.setProperty("--crest-t", lightState.current.toFixed(4));
      }
      if (!maxLightNotified && (lightState.target >= 0.99 || lightState.current >= 0.985)) {
        maxLightNotified = true;
        if (crestBackdrop) {
          crestBackdrop.dispatchEvent(new CustomEvent("crest:maxlight"));
        }
      }
      const lightMul = 0.82 + lightState.current * 0.44;

      updateFloraWind(dt);
      ctx.clearRect(0, 0, width, height);

      drawFloraParticles(dt, timeSec, lightMul);
      drawWaterRibbons(timeSec, lightMul);
      drawRipples(dt, timeSec, lightMul);

      fishSchool.forEach((fish) => {
        updateFish(fish, dt, timeSec);
        refreshFishNodes(fish);
      });

      resolveFishCollisions();

      fishSchool.forEach((fish) => {
        drawArticulatedFish(fish, lightMul);
      });

      // Story sparks (fish crumbs, wiggle glitter, cat purr notes)
      for (let i = storySparks.length - 1; i >= 0; i -= 1) {
        const sp = storySparks[i];
        sp.life += dt;
        if (sp.life >= sp.maxLife) {
          storySparks.splice(i, 1);
          continue;
        }
        sp.vx *= Math.exp(-dt * 2.5);
        if (sp.mode === "magma") {
          sp.vy -= 44 * dt;
        } else if (sp.mode !== "purr") {
          sp.vy += 120 * dt;
        }
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        const life = 1 - sp.life / sp.maxLife;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r * (0.45 + 0.55 * life), 0, Math.PI * 2);
        if (sp.mode === "magma") {
          ctx.fillStyle =
            life > 0.48
              ? `rgba(255, 212, 122, ${(0.96 * life).toFixed(3)})`
              : `rgba(246, 86, 22, ${(Math.min(1, life * 1.45)).toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(237, 215, 164, ${(0.85 * life * lightMul).toFixed(3)})`;
        }
        ctx.fill();
      }

      animId = requestAnimationFrame(renderFrame);
    }

    animId = requestAnimationFrame(renderFrame);

    window.addEventListener("resize", resize, { passive: true });

    window.addEventListener(
      "pointermove",
      (e) => {
        const nowMs = performance.now();
        const prevX = pointer.x > -1000 ? pointer.x : e.clientX;
        const prevY = pointer.y > -1000 ? pointer.y : e.clientY;
        const moveDt = Math.max(0.008, (nowMs - (pointer.lastMoveMs || nowMs - 16)) / 1000);

        const rawVx = Math.max(-900, Math.min(900, (e.clientX - prevX) / moveDt));
        const rawVy = Math.max(-900, Math.min(900, (e.clientY - prevY) / moveDt));
        pointer.vx = pointer.vx * 0.45 + rawVx * 0.55;
        pointer.vy = pointer.vy * 0.45 + rawVy * 0.55;
        pointer.lastMoveMs = nowMs;

        pointer.prevX = prevX;
        pointer.prevY = prevY;
        pointer.x = e.clientX;
        pointer.y = e.clientY;

        const speed = Math.hypot(pointer.vx, pointer.vy);
        const leftZoneLimit = Math.max(width * 0.46, floraRect.right + 16);

        // Left side: stamp soft cat paw-pad shadows along cursor path
        if (pointer.x < leftZoneLimit && speed > 18) {
          const stepDist =
            pointer.lastPawX > -1000
              ? Math.hypot(pointer.x - pointer.lastPawX, pointer.y - pointer.lastPawY)
              : 999;
          if (nowMs - pointer.lastPawMs > 115 && stepDist >= 26) {
            pointer.lastPawMs = nowMs;
            pointer.lastPawX = pointer.x;
            pointer.lastPawY = pointer.y;
            pointer.pawSide *= -1;

            const travelAngle = Math.atan2(pointer.vy, pointer.vx);
            const perpX = -Math.sin(travelAngle);
            const perpY = Math.cos(travelAngle);
            const strideOffset = pointer.pawSide * (5.5 + Math.random() * 2.5);

            if (pawPrints.length >= 14) {
              pawPrints.shift();
            }
            pawPrints.push({
              x: pointer.x + perpX * strideOffset,
              y: pointer.y + perpY * strideOffset,
              angle: travelAngle + Math.PI * 0.5 + (Math.random() - 0.5) * 0.18,
              scale: 0.92 + Math.random() * 0.24,
              life: 0,
              maxLife: 1.45,
            });
          }
        }

        // Right side: expanding water ripples
        if (
          pointer.x > width * 0.52 &&
          nowMs - pointer.lastRipple > 140 &&
          pointerRipples.length < 10
        ) {
          pointer.lastRipple = nowMs;
          pointerRipples.push({
            x: pointer.x,
            y: pointer.y,
            radius: 4,
            maxRadius: 38 + Math.random() * 14,
          });
        }
      },
      { passive: true }
    );

    window.addEventListener("pointerleave", () => {
      pointer.x = -9999;
      pointer.y = -9999;
      pointer.vx = 0;
      pointer.vy = 0;
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        cancelAnimationFrame(animId);
      } else {
        lastTime = performance.now();
        animId = requestAnimationFrame(renderFrame);
      }
    });
  }

  /* ========================================================================
     Bidirectional Curtain-Peel Name Disguise (Loongyuan Lee <-> Li Haolong)
     ======================================================================== */
  function setupPeelableName() {
    const container = document.getElementById("name-reveal");
    const trueEl = document.getElementById("name-true");
    if (!container || !trueEl) return;

    let peel = 0;
    let targetPeel = 0;
    let animating = false;
    let dragging = false;
    let mode = "open"; // "open" (0 -> 1) | "close" (1 -> 0)
    let startX = 0;
    let dirChosen = false;
    let activePointerId = null;

    function applyPeel(val) {
      peel = Math.max(0, Math.min(1, val));
      container.style.setProperty("--peel", peel.toFixed(4));
    }

    function selectTrueNameWithoutBox() {
      try {
        const sel = window.getSelection();
        if (!sel) return;
        const range = document.createRange();
        range.selectNodeContents(trueEl);
        sel.removeAllRanges();
        sel.addRange(range);
      } catch {
        // Ignore selection errors in restricted contexts
      }
    }

    function clearSelection() {
      try {
        window.getSelection()?.removeAllRanges();
      } catch {
        // Ignore
      }
    }

    function completeReveal() {
      container.setAttribute("data-state", "revealed");
      selectTrueNameWithoutBox();
      container.dispatchEvent(new CustomEvent("name:revealed"));
    }

    function completeVeil() {
      clearSelection();
      container.setAttribute("data-state", "veiled");
    }

    function animateTo(target, onComplete) {
      targetPeel = target;
      if (animating) return;
      animating = true;

      let prev = performance.now();
      function step(now) {
        const dt = Math.min((now - prev) / 1000, 0.05);
        prev = now;
        const diff = targetPeel - peel;
        if (Math.abs(diff) < 0.008) {
          applyPeel(targetPeel);
          container.classList.remove("is-peeling");
          animating = false;
          if (onComplete) onComplete();
          return;
        }
        applyPeel(peel + diff * Math.min(1, dt * 13));
        requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    container.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      e.preventDefault();

      const isRevealed = container.getAttribute("data-state") === "revealed";
      mode = isRevealed ? "close" : "open";
      dragging = true;
      dirChosen = false;
      startX = e.clientX;
      activePointerId = e.pointerId;
      try {
        container.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if capture unavailable
      }
    });

    container.addEventListener("pointermove", (e) => {
      if (!dragging || e.pointerId !== activePointerId) return;

      const dx = e.clientX - startX;
      if (!dirChosen) {
        if (Math.abs(dx) <= 5) return;
        dirChosen = true;
        container.classList.add("is-peeling");
        if (mode === "open") {
          container.setAttribute("data-dir", dx >= 0 ? "ltr" : "rtl");
        } else {
          clearSelection();
          // Closing from L->R expands [0..--cut] veil with rtl mask; R->L collapses [peel..100%] veil with ltr mask
          container.setAttribute("data-dir", dx >= 0 ? "rtl" : "ltr");
        }
      }

      const rect = container.getBoundingClientRect();
      const span = Math.max(110, rect.width * 0.72);
      if (mode === "open") {
        const dir = container.getAttribute("data-dir");
        const rawProgress = dir === "ltr" ? dx / span : -dx / span;
        applyPeel(Math.max(0, Math.min(1, rawProgress)));
      } else {
        const dir = container.getAttribute("data-dir");
        const pullBack = dir === "rtl" ? dx / span : -dx / span;
        applyPeel(Math.max(0, Math.min(1, 1 - pullBack)));
      }
    });

    function finishPeel(e) {
      if (!dragging || (e.pointerId !== undefined && e.pointerId !== activePointerId)) {
        return;
      }
      dragging = false;
      activePointerId = null;

      if (mode === "open") {
        if (peel >= 0.42) {
          animateTo(1, completeReveal);
        } else {
          animateTo(0, completeVeil);
        }
      } else {
        if (!dirChosen) {
          container.classList.remove("is-peeling");
          return;
        }
        if (peel <= 0.58) {
          animateTo(0, completeVeil);
        } else {
          animateTo(1, completeReveal);
        }
      }
    }

    container.addEventListener("pointerup", finishPeel);
    container.addEventListener("pointercancel", finishPeel);

    container.addEventListener("dblclick", () => {
      const isRevealed = container.getAttribute("data-state") === "revealed";
      if (isRevealed) {
        clearSelection();
        container.setAttribute("data-state", "veiled");
        container.setAttribute("data-dir", "rtl");
        container.classList.add("is-peeling");
        animateTo(0, completeVeil);
      } else {
        container.setAttribute("data-dir", "ltr");
        container.classList.add("is-peeling");
        animateTo(1, completeReveal);
      }
    });
  }

  /* ========================================================================
     Seafood Click Story ("?" Fish, Crest Shrimp & Crab, Scallop Toss,
     Rolling Avatar Link, Longevity Lock, Key Unlock & Crest-Top Finale)
     ======================================================================== */
  function setupFishAndCatStory() {
    const fishBtn = document.getElementById("sig-fish-btn");
    const shrimpBtn = document.getElementById("crest-shrimp-btn");
    const crabBtn = document.getElementById("crest-crab-btn");
    const crestHit = document.getElementById("crest-hit");
    const nameReveal = document.getElementById("name-reveal");
    const centerSignature = document.getElementById("center-signature");
    const crestBackdrop = document.getElementById("crest-backdrop");
    const crestSvg = document.querySelector(".crest-svg");

    const medallionSlot = document.getElementById("medallion-slot");
    const avatarLink = document.getElementById("avatar-link");
    const lockWrap = document.getElementById("longevity-lock-wrap");
    const lockKeyhole = document.getElementById("lock-keyhole");
    const ledge = document.getElementById("sanctuary-ledge");
    const classicalKeyEl = document.getElementById("classical-key");
    const conduitOverlay = document.getElementById("conduit-overlay");
    const conduitCollarsL = document.getElementById("conduit-collars-l");
    const conduitCollarsR = document.getElementById("conduit-collars-r");

    const propEls = {
      fish: document.getElementById("falling-fish"),
      shrimp: document.getElementById("falling-shrimp"),
      crab: document.getElementById("falling-crab"),
      scallop: document.getElementById("falling-scallop"),
      can: document.getElementById("falling-can"),
    };

    const crestBack = document.getElementById("crest-cat-back");
    const crestPaws = document.getElementById("crest-cat-paws");
    const stageCat = document.getElementById("stage-cat");
    const tailPath = document.getElementById("cat-tail-path");
    const tailCore = document.getElementById("cat-tail-core");
    const catHeadGroup = document.getElementById("cat-head-group");
    const pawsRest = stageCat ? stageCat.querySelector(".cat-paws-rest") : null;
    const pawsRun = document.getElementById("cat-paws-run");
    const legHB = document.getElementById("cat-leg-hb");
    const legFB = document.getElementById("cat-leg-fb");
    const legHF = document.getElementById("cat-leg-hf");
    const legFF = document.getElementById("cat-leg-ff");
    const pawsDangle = stageCat ? stageCat.querySelector(".cat-paws-dangle") : null;
    const eyesOpen = document.getElementById("stage-cat-eyes-open");
    const eyesHappy = document.getElementById("stage-cat-eyes-happy");

    if (!fishBtn || !ledge || !stageCat) return;

    const CAT_W = 102;
    const CAT_H = 75;
    const CAT_REST_BOTTOM_OFFSET = 60;
    const KEY_W = 66;
    const KEY_H = 28;
    const LOCK_W = 90;
    const LOCK_H = 62;
    const PROP_SIZES = {
      fish: { w: 34, h: 22, floorPad: 18, initRot: -72 },
      shrimp: { w: 34, h: 30, floorPad: 24, initRot: -20 },
      crab: { w: 36, h: 30, floorPad: 24, initRot: 18 },
      scallop: { w: 32, h: 28, floorPad: 23, initRot: -14 },
      can: { w: 34, h: 30, floorPad: 26, initRot: -12 },
    };

    // catPhase: peeking | pouncing | acting | dodging | lounging | dragging | falling | parkour | awaiting_unlock | escape_parkour
    let catPhase = "peeking";
    let crestCatAwake = false;
    let storyStarted = false;
    let scallopDropped = false;
    let avatarKnocked = false;
    let finaleKeyStarted = false;
    let lockUnlocked = false;
    let cataclysmLedgeBroken = false;
    let currentTask = null;
    const propsList = [];
    const eatenFoods = new Set();

    const cat = {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      dir: 1,
      tilt: 0,
      gaitPhase: 0,
      dodgeTargetX: 0,
      pounceElapsed: 0,
      pounceStartX: 0,
      pounceStartY: 0,
      pounceDelay: 0.24,
      parkourStep: "",
      parkourElapsed: 0,
      parkourSparkT: 0,
      parkourStartX: 0,
      parkourStartY: 0,
      parkourWallX: 0,
      parkourWallY: 0,
      escapeStep: "",
      escapeElapsed: 0,
      escapeSparkT: 0,
      escapeStartX: 0,
      escapeStartY: 0,
      escapeWall1X: 0,
      escapeWall1Y: 0,
      escapeWall1Side: 1,
      escapeWall2X: 0,
      escapeWall2Y: 0,
      escapeWall2Side: -1,
      escapeExitX: 0,
      escapeExitY: -165,
      petTimer: 0,
      lastPurrSpark: 0,
      blinkTimer: 2.5,
      blinking: false,
      dragPointerId: null,
      dragOffsetX: 0,
      dragOffsetY: 0,
      dragMoved: false,
      dragStartX: 0,
      dragStartY: 0,
      lastDragX: 0,
      lastDragTime: 0,
    };

    const avatarObj = {
      active: false,
      settled: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      angle: 0,
      size: 84,
      bounced: false,
    };

    const keyObj = {
      active: false,
      settled: false,
      dragging: false,
      unlocking: false,
      done: false,
      pointerId: null,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      rot: -12,
      flyElapsed: 0,
      flyDuration: 0.56,
      flyStartX: 0,
      flyStartY: 0,
      flyCtrlX: 0,
      flyCtrlY: 0,
      flyTargetX: 0,
      flyTargetY: 0,
      unlockElapsed: 0,
      unlockX: 0,
      unlockY: 0,
      sparkT: 0,
    };

    const mech = {
      phase: "idle", // idle | conduits_growing | magma_flowing | cracked_ready | collapsed
      elapsed: 0,
      sparkT: 0,
      conduitGeom: null,
      pieces: [],
      conduitBody: null,
    };

    const crestHold = {
      active: false,
      pointerId: null,
      charge: 0,
      sparkT: 0,
    };

    function getLedgeMetrics() {
      const rect = ledge.getBoundingClientRect();
      const topY = rect.top || window.innerHeight - 36;
      const left = rect.left || window.innerWidth * 0.13;
      const right = rect.right || window.innerWidth * 0.87;
      return {
        topY,
        left,
        right,
        centerX: (left + right) * 0.5,
      };
    }

    function getCrestMetrics() {
      if (!crestSvg) {
        return {
          cx: window.innerWidth * 0.5,
          cy: window.innerHeight * 0.34,
          topY: window.innerHeight * 0.16,
          right: window.innerWidth * 0.62,
          left: window.innerWidth * 0.38,
        };
      }
      const r = crestSvg.getBoundingClientRect();
      return {
        cx: r.left + r.width * 0.5,
        cy: r.top + r.height * 0.5,
        topY: r.top + r.height * 0.024,
        right: r.right,
        left: r.left,
      };
    }

    function findSafeCatX(m, currentX, avoidX, minGap = 98) {
      const minX = m.left + 52;
      const maxX = m.right - 52;
      const candLeft = Math.max(minX, avoidX - minGap);
      const candRight = Math.min(maxX, avoidX + minGap);
      const distL = Math.abs(candLeft - avoidX);
      const distR = Math.abs(candRight - avoidX);
      if (distL >= minGap - 8 && distR >= minGap - 8) {
        return Math.abs(candLeft - currentX) <= Math.abs(candRight - currentX)
          ? candLeft
          : candRight;
      }
      return distR >= distL ? candRight : candLeft;
    }

    function setCatTransform(x, y, tiltDeg = 0, scaleX = 1, scaleY = 1, facing = 1, opacity = 1) {
      stageCat.style.opacity = opacity.toFixed(2);
      stageCat.style.transform = `translate3d(${(x - CAT_W * 0.5).toFixed(1)}px, ${(
        y - CAT_REST_BOTTOM_OFFSET
      ).toFixed(1)}px, 0) scaleX(${facing}) rotate(${tiltDeg.toFixed(2)}deg) scale(${scaleX.toFixed(
        3
      )}, ${scaleY.toFixed(3)})`;
    }

    function setPoseVisuals(poseMode, isHappy, gaitPhase = 0) {
      if (pawsRest) pawsRest.classList.toggle("is-hidden", poseMode !== "rest");
      if (pawsRun) pawsRun.classList.toggle("is-hidden", poseMode !== "run");
      if (pawsDangle) pawsDangle.classList.toggle("is-hidden", poseMode !== "air");

      if (poseMode === "run") {
        const swing = Math.sin(gaitPhase) * 26;
        const opp = -swing;
        if (legFF) legFF.setAttribute("transform", `rotate(${swing.toFixed(1)} 77 63)`);
        if (legHB) legHB.setAttribute("transform", `rotate(${(swing * 0.88).toFixed(1)} 36 62)`);
        if (legFB) legFB.setAttribute("transform", `rotate(${opp.toFixed(1)} 72 62)`);
        if (legHF) legHF.setAttribute("transform", `rotate(${(opp * 0.88).toFixed(1)} 40 63)`);
      }

      if (eyesOpen && eyesHappy) {
        eyesOpen.classList.toggle("is-hidden", isHappy);
        eyesHappy.classList.toggle("is-hidden", !isHappy);
      }
    }

    function applyPropTransform(prop, scale = 1, opacity = 1) {
      if (!prop.el) return;
      prop.el.style.opacity = opacity.toFixed(2);
      prop.el.style.transform = `translate3d(${prop.x.toFixed(1)}px, ${prop.y.toFixed(
        1
      )}px, 0) rotate(${prop.rot.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
    }

    function spawnProp(kind, originX, originY, vxHint = 0, vyHint = -90) {
      const el = propEls[kind];
      if (!el) return;
      const spec = PROP_SIZES[kind];
      ledge.classList.add("is-visible");

      const m = getLedgeMetrics();
      const safeX = Math.max(m.left + 18, Math.min(m.right - spec.w - 18, originX - spec.w * 0.5));
      const centerPull = (safeX - (originX - spec.w * 0.5)) * 0.9;

      const prop = {
        kind,
        el,
        w: spec.w,
        h: spec.h,
        floorPad: spec.floorPad,
        x: originX - spec.w * 0.5,
        y: originY - spec.h * 0.5,
        vx: vxHint + centerPull,
        vy: vyHint,
        rot: spec.initRot,
        bounced: false,
        state: "falling",
        tossElapsed: 0,
        tossDuration: 0.56,
        tossStartX: 0,
        tossStartY: 0,
        tossCtrlX: 0,
        tossCtrlY: 0,
        tossTargetX: 0,
        tossTargetY: 0,
        ricochetLife: 0,
      };

      el.classList.remove("is-hidden");
      applyPropTransform(prop, 1, 1);
      propsList.push(prop);
      if (crestCatAwake && catPhase === "peeking") {
        if (crestBack) crestBack.classList.add("is-alert");
        if (crestPaws) crestPaws.classList.add("is-alert");
      }
      ensureStoryLoop();
    }

    function triggerAvatarKnockdown(sourceX) {
      if (avatarKnocked || !avatarLink) return;
      avatarKnocked = true;

      const rect = avatarLink.getBoundingClientRect();
      const size = Math.max(58, rect.width || 84);
      const m = getLedgeMetrics();

      if (medallionSlot) {
        medallionSlot.classList.add("is-vacant");
      }

      // Reparent directly under <body> so .stage's transform does not offset position: fixed
      if (avatarLink.parentNode !== document.body) {
        document.body.appendChild(avatarLink);
      }

      avatarLink.style.width = `${size.toFixed(1)}px`;
      avatarLink.style.height = `${size.toFixed(1)}px`;
      avatarLink.classList.add("is-fallen-rolling");

      const avCx = rect.left + size * 0.5;
      const avCy = rect.top + size * 0.5;
      // Roll away from where the cat stands so avatar avoids covering the cat
      const rollSign =
        catPhase !== "peeking" ? (cat.x >= m.centerX ? -1 : 1) : sourceX > m.centerX ? -1 : 1;

      avatarObj.active = true;
      avatarObj.settled = false;
      avatarObj.size = size;
      avatarObj.x = rect.left;
      avatarObj.y = rect.top;
      avatarObj.vx = rollSign * 145;
      avatarObj.vy = -125;
      avatarObj.angle = 0;
      avatarObj.bounced = false;
      avatarLink.style.transform = `translate3d(${avatarObj.x.toFixed(1)}px, ${avatarObj.y.toFixed(
        1
      )}px, 0) rotate(0deg)`;

      // Drop cat food can toward opposite open half of the ledge
      spawnProp("can", avCx, avCy, -rollSign * 74, -85);
    }

    // Wake peeking crest cat only when crest brightness reaches max (100%)
    if (crestBackdrop) {
      crestBackdrop.addEventListener("crest:maxlight", () => {
        if (crestCatAwake) return;
        crestCatAwake = true;
        if (crestBack) crestBack.classList.remove("is-hidden-cat");
        if (crestPaws) crestPaws.classList.remove("is-hidden-cat");

        const cm = getCrestMetrics();
        spawnStorySparks(cm.cx, cm.topY + 6, 6, "gold");

        if (propsList.length > 0) {
          cat.pounceDelay = 0.52;
          if (crestBack) crestBack.classList.add("is-alert");
          if (crestPaws) crestPaws.classList.add("is-alert");
          ensureStoryLoop();
        }
      });
    }

    // Clicking locked Longevity Lock before obtaining key gives a subtle clink shake
    if (lockWrap) {
      lockWrap.addEventListener("click", () => {
        if (lockUnlocked || !avatarKnocked) return;
        const r = lockWrap.getBoundingClientRect();
        spawnStorySparks(r.left + r.width * 0.5, r.top + r.height * 0.5, 5, "gold");
      });
    }

    // Track cursor gently with peeking cat pupils & stage cat pupils
    const peekPupilL = document.querySelector(".cat-pupil-l");
    const peekPupilR = document.querySelector(".cat-pupil-r");
    const stagePupilL = document.querySelector(".stage-pupil-l");
    const stagePupilR = document.querySelector(".stage-pupil-r");

    window.addEventListener(
      "pointermove",
      (e) => {
        if (catPhase === "peeking" && crestCatAwake && crestBack && peekPupilL && peekPupilR) {
          const r = crestBack.getBoundingClientRect();
          const cx = r.left + r.width * 0.5;
          const cy = r.top + r.height * 0.55;
          const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 260));
          const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 260));
          peekPupilL.setAttribute("cx", (55 + dx * 2.3).toFixed(2));
          peekPupilL.setAttribute("cy", (46.5 + dy * 1.4).toFixed(2));
          peekPupilR.setAttribute("cx", (85 + dx * 2.3).toFixed(2));
          peekPupilR.setAttribute("cy", (46.5 + dy * 1.4).toFixed(2));
        } else if (
          (catPhase === "lounging" ||
            catPhase === "dragging" ||
            catPhase === "awaiting_unlock") &&
          stagePupilL &&
          stagePupilR
        ) {
          const dx = Math.max(-1, Math.min(1, (e.clientX - cat.x) / 240));
          const dy = Math.max(-1, Math.min(1, (e.clientY - (cat.y - 35)) / 240));
          stagePupilL.setAttribute("cx", (86.3 + dx * 1.6).toFixed(2));
          stagePupilL.setAttribute("cy", (36 + dy * 1.1).toFixed(2));
          stagePupilR.setAttribute("cx", (103.3 + dx * 1.6).toFixed(2));
          stagePupilR.setAttribute("cy", (36 + dy * 1.1).toFixed(2));
        }
      },
      { passive: true }
    );

    function wireFourClickSeafood(btn, kind, vxHint, vyHint) {
      if (!btn) return;
      let clicks = 0;
      let detached = false;

      function handleActivate() {
        if (detached) return;
        clicks += 1;

        const r = btn.getBoundingClientRect();
        const bx = r.left + r.width * 0.5;
        const by = r.top + r.height * 0.5;
        spawnStorySparks(bx, by, clicks >= 4 ? 9 : 4, "gold");

        btn.classList.remove("is-wiggling-1", "is-wiggling-2", "is-wiggling-3");
        void btn.offsetWidth;

        if (clicks === 1) {
          btn.classList.add("is-wiggling-1");
          return;
        }
        if (clicks === 2) {
          btn.classList.add("is-wiggling-2");
          if (crestCatAwake && catPhase === "peeking") {
            if (crestBack) crestBack.classList.add("is-alert");
            if (crestPaws) crestPaws.classList.add("is-alert");
          }
          return;
        }
        if (clicks === 3) {
          btn.classList.add("is-wiggling-3");
          return;
        }

        detached = true;
        btn.classList.add("is-fallen");
        spawnProp(kind, bx, by, vxHint, vyHint);
      }

      btn.addEventListener("click", handleActivate);
      if (btn.tagName.toLowerCase() !== "button") {
        btn.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleActivate();
          }
        });
      }
    }

    wireFourClickSeafood(fishBtn, "fish", 36, -88);
    wireFourClickSeafood(shrimpBtn, "shrimp", -26, -75);
    wireFourClickSeafood(crabBtn, "crab", 26, -75);

    if (nameReveal) {
      nameReveal.addEventListener("name:revealed", () => {
        if (scallopDropped) return;
        scallopDropped = true;
        const rect = nameReveal.getBoundingClientRect();
        const sx = rect.left + rect.width * 0.5;
        const sy = rect.top + rect.height * 0.56;
        spawnStorySparks(sx, sy, 8, "gold");
        spawnProp("scallop", sx, sy, 22, -65);
      });
    }

    function updateCatTailAndBlink(dt, timeSec, isHappy, isRunning = false) {
      if (tailPath && tailCore) {
        let d;
        if (isRunning) {
          const wave = Math.sin(timeSec * 16) * 4.5;
          d = `M 28,60 C 16,${(58 + wave * 0.6).toFixed(1)} 6,${(54 - wave * 0.5).toFixed(1)} -2,${(
            56 + wave
          ).toFixed(1)}`;
        } else {
          const freq = isHappy ? 4.8 : 2.1;
          const amp = isHappy ? 12 : 6.5;
          const tipX = 12 + Math.sin(timeSec * freq) * amp;
          const tipY = 36 + Math.cos(timeSec * freq * 0.75) * (amp * 0.45);
          const ctrlX = 8 + Math.sin(timeSec * freq - 0.9) * (amp * 0.45);
          d = `M 28,62 C ${ctrlX.toFixed(1)},59 6,48 ${tipX.toFixed(1)},${tipY.toFixed(1)}`;
        }
        tailPath.setAttribute("d", d);
        tailCore.setAttribute("d", d);
      }

      if (!isHappy && eyesOpen) {
        cat.blinkTimer -= dt;
        if (cat.blinkTimer <= 0 && !cat.blinking) {
          cat.blinking = true;
          eyesOpen.style.transform = "scaleY(0.1)";
          eyesOpen.style.transformOrigin = "94px 36px";
          setTimeout(() => {
            if (eyesOpen) eyesOpen.style.transform = "scaleY(1)";
            cat.blinking = false;
            cat.blinkTimer = 3.4 + Math.random() * 2.8;
          }, 130);
        }
      }
    }

    function startParkourForKey() {
      if (finaleKeyStarted) return;
      finaleKeyStarted = true;
      currentTask = null;
      catPhase = "parkour";
      cat.parkourStep = "happy_dance";
      cat.parkourElapsed = 0;
      cat.parkourSparkT = 0;
      cat.parkourStartX = cat.x;
      cat.parkourStartY = cat.y;
    }

    function pickNextPropTask() {
      if (
        catPhase === "parkour" ||
        catPhase === "awaiting_unlock" ||
        catPhase === "escape_parkour"
      ) {
        return;
      }

      // Prioritize edible treats/scallop, including Cat Food Can as the 4th food!
      const next = propsList.find((p) => p.state === "landed");
      if (!next) {
        if (eatenFoods.size >= 4 && !finaleKeyStarted) {
          startParkourForKey();
        }
        return;
      }

      next.state = "claimed";
      currentTask = {
        prop: next,
        stage: "walk",
        elapsed: 0,
        biteBurstCount: 0,
      };
      catPhase = "acting";
    }

    function triggerUnlockSequence(holeCx, holeCy) {
      if (lockUnlocked || keyObj.unlocking) return;
      lockUnlocked = true;
      keyObj.dragging = false;
      keyObj.unlocking = true;
      keyObj.pointerId = null;
      keyObj.unlockElapsed = 0;
      keyObj.unlockX = holeCx - KEY_W * 0.78;
      keyObj.unlockY = holeCy - KEY_H * 0.5;
      keyObj.x = keyObj.unlockX;
      keyObj.y = keyObj.unlockY;
      keyObj.rot = -42;

      if (classicalKeyEl) {
        classicalKeyEl.classList.remove("is-dragging");
      }
      if (lockWrap) {
        lockWrap.classList.remove("is-near-keyhole");
      }
      spawnStorySparks(holeCx, holeCy, 10, "gold");
    }

    function createSvgNode(tag, attrs) {
      const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
      Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
      return node;
    }

    function updateConduitGeometry() {
      if (!lockWrap || !crestSvg || !conduitOverlay) return;
      if (mech.phase === "collapsed") return;
      const lr = lockWrap.getBoundingClientRect();
      const cr = crestSvg.getBoundingClientRect();
      const cxMid = cr.left + cr.width * 0.5;
      const halfSep = Math.max(15, Math.min(20, cr.width * 0.056));
      const xL = cxMid - halfSep;
      const xR = cxMid + halfSep;
      const yStart = lr.top + lr.height * 0.17;
      const yEnd = cr.top + cr.height * 0.945;

      const dL = `M ${xL.toFixed(1)},${yStart.toFixed(1)} L ${xL.toFixed(1)},${yEnd.toFixed(1)}`;
      const dR = `M ${xR.toFixed(1)},${yStart.toFixed(1)} L ${xR.toFixed(1)},${yEnd.toFixed(1)}`;

      ["l", "r"].forEach((side) => {
        const d = side === "l" ? dL : dR;
        ["casing", "trim", "rim", "trough", "magma-aura", "magma-core", "magma-pulse"].forEach(
          (part) => {
            const el = document.getElementById(`conduit-${part}-${side}`);
            if (el) el.setAttribute("d", d);
          }
        );
      });

      const midY = (yStart + yEnd) * 0.5;
      const buildCollars = (groupEl, x) => {
        if (!groupEl) return;
        groupEl.textContent = "";
        [yStart, midY, yEnd].forEach((cy, idx) => {
          const w = idx === 1 ? 18 : 21;
          const h = idx === 1 ? 6 : 7.5;
          groupEl.appendChild(
            createSvgNode("rect", {
              class: "conduit-collar",
              x: (x - w * 0.5).toFixed(1),
              y: (cy - h * 0.5).toFixed(1),
              width: w,
              height: h,
              rx: 2.2,
              fill: "#7d4129",
              stroke: "#cfa070",
              "stroke-width": 1.15,
            })
          );
          if (idx !== 1) {
            groupEl.appendChild(
              createSvgNode("circle", {
                class: "conduit-port-glow",
                cx: x.toFixed(1),
                cy: cy.toFixed(1),
                r: 4.1,
                fill: "#ffb24f",
              })
            );
          }
        });
      };
      buildCollars(conduitCollarsL, xL);
      buildCollars(conduitCollarsR, xR);
      mech.conduitGeom = { xL, xR, yStart, yEnd, cxMid, midY };
    }

    function applyCrestChargeShake(charge, timeSec) {
      if (!crestSvg) return;
      if (charge <= 0.002) {
        crestSvg.style.transform = "";
        return;
      }
      // Android 15 Easter-egg style escalating haptic vibration & micro-jitter
      const p = Math.pow(charge, 1.65);
      const amp = 0.85 + p * 12.4;
      const dx =
        (Math.sin(timeSec * 91) * 0.55 + (Math.random() - 0.5) * 0.9) * amp;
      const dy =
        (Math.cos(timeSec * 109) * 0.55 + (Math.random() - 0.5) * 0.9) * amp;
      const rot =
        (Math.sin(timeSec * 73) * 0.6 + (Math.random() - 0.5) * 0.8) *
        Math.pow(charge, 1.45) *
        3.9;
      const sc = 1 + charge * 0.052;
      crestSvg.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(
        2
      )}px, 0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
    }

    function detachCollapsePiece(el, rect, tag, vy, vx, vr, triggered = false) {
      if (!el || !rect) return null;
      if (el.parentNode !== document.body) {
        document.body.appendChild(el);
      }
      el.style.width = `${rect.width.toFixed(1)}px`;
      el.style.height = `${rect.height.toFixed(1)}px`;
      el.classList.add("cataclysm-body-piece");
      el.style.transform = `translate3d(${rect.left.toFixed(1)}px, ${rect.top.toFixed(1)}px, 0)`;
      return {
        tag,
        el,
        x: rect.left,
        y: rect.top,
        w: rect.width,
        h: rect.height,
        vx,
        vy,
        rot: 0,
        vr,
        triggered,
        done: false,
      };
    }

    function startCatEscapeParkour() {
      currentTask = null;
      cat.dragPointerId = null;
      stageCat.classList.remove("is-dragging", "is-hidden");
      stageCat.classList.add("is-escaping");
      catPhase = "escape_parkour";
      cat.escapeStep = "to_wall_1";
      cat.escapeElapsed = 0;
      cat.escapeSparkT = 0;
      cat.escapeStartX = cat.x;
      cat.escapeStartY = cat.y;

      const w = window.innerWidth;
      const h = window.innerHeight;
      cat.escapeWall1Side = cat.x >= w * 0.48 ? 1 : -1;
      cat.escapeWall1X = cat.escapeWall1Side > 0 ? w - 24 : 24;
      cat.escapeWall1Y = Math.max(h * 0.48, Math.min(cat.y - 72, h * 0.65));
      cat.escapeWall2Side = -cat.escapeWall1Side;
      cat.escapeWall2X = cat.escapeWall2Side > 0 ? w - 24 : 24;
      cat.escapeWall2Y = Math.max(104, Math.min(h * 0.25, 228));
      cat.escapeExitX = Math.max(
        110,
        Math.min(w - 110, w * 0.5 + cat.escapeWall2Side * 95)
      );
      cat.escapeExitY = -168;
      spawnStorySparks(cat.x, cat.y - 48, 8, "gold");
    }

    function triggerCataclysmCollapse() {
      if (mech.phase === "collapsed") return;
      mech.phase = "collapsed";
      mech.elapsed = 0;
      crestHold.active = false;
      crestHold.pointerId = null;

      // Capture ALL viewport rects BEFORE detaching any element so CSS flex doesn't reflow!
      const rCrest = crestBackdrop ? crestBackdrop.getBoundingClientRect() : null;
      const rLock = lockWrap ? lockWrap.getBoundingClientRect() : null;
      const rName = nameReveal ? nameReveal.getBoundingClientRect() : null;
      const rSig = centerSignature ? centerSignature.getBoundingClientRect() : null;
      const rLedge = ledge ? ledge.getBoundingClientRect() : null;
      const rAv = !avatarObj.active && avatarLink ? avatarLink.getBoundingClientRect() : null;

      try {
        window.getSelection?.()?.removeAllRanges?.();
      } catch {
        // Ignore selection errors
      }

      if (crestBackdrop) crestBackdrop.classList.remove("is-charging");
      if (crestSvg) crestSvg.style.transform = "";
      if (crestHit) crestHit.style.pointerEvents = "none";
      if (nameReveal) nameReveal.style.pointerEvents = "none";
      if (lockWrap) lockWrap.style.pointerEvents = "none";

      mech.pieces = [];
      const crestP = detachCollapsePiece(crestBackdrop, rCrest, "crest", 190, -10, -11, true);
      const lockP = detachCollapsePiece(lockWrap, rLock, "lock", 0, -56, -42, false);
      const nameP = detachCollapsePiece(nameReveal, rName, "name", 0, 44, 20, false);
      const sigP = detachCollapsePiece(centerSignature, rSig, "sig", 0, -40, -25, false);
      const ledgeP = detachCollapsePiece(ledge, rLedge, "ledge", 0, 8, 7.5, false);
      [crestP, lockP, nameP, sigP, ledgeP].forEach((p) => {
        if (p) mech.pieces.push(p);
      });

      if (conduitOverlay && mech.conduitGeom) {
        conduitOverlay.style.transformOrigin = `${mech.conduitGeom.cxMid.toFixed(
          1
        )}px ${mech.conduitGeom.midY.toFixed(1)}px`;
        mech.conduitBody = {
          x: 0,
          y: 0,
          vx: 20,
          vy: 0,
          rot: 0,
          vr: 8,
          triggered: false,
          done: false,
        };
      }

      if (rAv && avatarLink) {
        if (avatarLink.parentNode !== document.body) {
          document.body.appendChild(avatarLink);
        }
        avatarLink.classList.add("is-fallen-rolling");
        avatarObj.active = true;
        avatarObj.settled = false;
        avatarObj.x = rAv.left;
        avatarObj.y = rAv.top;
        avatarObj.vx = 0;
        avatarObj.vy = 0;
      }

      if (rCrest) {
        spawnStorySparks(
          rCrest.left + rCrest.width * 0.5,
          rCrest.top + rCrest.height * 0.55,
          22,
          "magma"
        );
      }

      startCatEscapeParkour();
      ensureStoryLoop();
    }

    function activateMechanismFromLock() {
      if (!lockWrap || mech.phase !== "idle") return;
      lockWrap.classList.add("is-unlocked", "is-activated");
      if (catPhase === "awaiting_unlock") {
        catPhase = "lounging";
      }

      const r = lockWrap.getBoundingClientRect();
      spawnStorySparks(r.left + r.width * 0.5, r.top + r.height * 0.35, 14, "magma");

      mech.phase = "conduits_growing";
      mech.elapsed = 0;
      mech.sparkT = 0;

      if (conduitOverlay) {
        conduitOverlay.classList.remove("is-hidden");
        conduitOverlay.style.setProperty("--pipe-offset", "100");
        conduitOverlay.style.setProperty("--pipe-rim-op", "0");
        conduitOverlay.style.setProperty("--magma-offset", "100");
        conduitOverlay.style.setProperty("--magma-flow-on", "0");
        updateConduitGeometry();
      }
      if (crestBackdrop) {
        crestBackdrop.style.setProperty("--magma-t", "0");
        crestBackdrop.style.setProperty("--crack-vis", "0");
        crestBackdrop.style.setProperty("--crack-offset", "100");
        crestBackdrop.style.setProperty("--crest-charge", "0");
      }
    }

    window.addEventListener(
      "resize",
      () => {
        if (
          mech.phase === "conduits_growing" ||
          mech.phase === "magma_flowing" ||
          mech.phase === "cracked_ready"
        ) {
          updateConduitGeometry();
        }
      },
      { passive: true }
    );

    if (crestHit) {
      crestHit.addEventListener("pointerdown", (e) => {
        if (mech.phase !== "cracked_ready") return;
        e.preventDefault();
        crestHold.active = true;
        crestHold.pointerId = e.pointerId;
        if (crestBackdrop) crestBackdrop.classList.add("is-charging");
        try {
          crestHit.setPointerCapture(e.pointerId);
        } catch {
          // Ignore
        }
      });

      const releaseCrestHold = (e) => {
        if (!crestHold.active) return;
        if (e && crestHold.pointerId !== null && e.pointerId !== crestHold.pointerId) return;
        crestHold.active = false;
        crestHold.pointerId = null;
        if (crestBackdrop) crestBackdrop.classList.remove("is-charging");
      };

      crestHit.addEventListener("pointerup", releaseCrestHold);
      crestHit.addEventListener("pointercancel", releaseCrestHold);
      window.addEventListener("pointerup", releaseCrestHold);
      window.addEventListener("pointercancel", releaseCrestHold);
    }

    // Wire draggable Classical Key
    if (classicalKeyEl) {
      classicalKeyEl.addEventListener("pointerdown", (e) => {
        if (!keyObj.active || keyObj.unlocking || keyObj.done) return;
        e.preventDefault();
        keyObj.dragging = true;
        keyObj.settled = false;
        keyObj.pointerId = e.pointerId;
        classicalKeyEl.classList.add("is-dragging");
        keyObj.x = e.clientX - KEY_W * 0.5;
        keyObj.y = e.clientY - KEY_H * 0.5;
        keyObj.rot = -32;
        try {
          classicalKeyEl.setPointerCapture(e.pointerId);
        } catch {
          // Ignore
        }
      });

      classicalKeyEl.addEventListener("pointermove", (e) => {
        if (!keyObj.dragging || e.pointerId !== keyObj.pointerId) return;
        keyObj.x = e.clientX - KEY_W * 0.5;
        keyObj.y = e.clientY - KEY_H * 0.5;

        if (lockKeyhole && avatarKnocked && !lockUnlocked) {
          const hr = lockKeyhole.getBoundingClientRect();
          const holeCx = hr.left + hr.width * 0.5;
          const holeCy = hr.top + hr.height * 0.5;
          const keyCx = keyObj.x + KEY_W * 0.5;
          const keyCy = keyObj.y + KEY_H * 0.5;
          const keyBitX = keyCx + 18;
          const keyBitY = keyCy - 6;
          const dist = Math.min(
            Math.hypot(keyCx - holeCx, keyCy - holeCy),
            Math.hypot(keyBitX - holeCx, keyBitY - holeCy)
          );
          if (lockWrap) {
            lockWrap.classList.toggle("is-near-keyhole", dist <= 56);
          }
          if (dist <= 26) {
            triggerUnlockSequence(holeCx, holeCy);
          }
        }
      });

      function releaseKey(e) {
        if (!keyObj.dragging || e.pointerId !== keyObj.pointerId) return;
        keyObj.dragging = false;
        keyObj.pointerId = null;
        classicalKeyEl.classList.remove("is-dragging");

        if (lockKeyhole && avatarKnocked && !lockUnlocked) {
          const hr = lockKeyhole.getBoundingClientRect();
          const holeCx = hr.left + hr.width * 0.5;
          const holeCy = hr.top + hr.height * 0.5;
          const keyCx = keyObj.x + KEY_W * 0.5;
          const keyCy = keyObj.y + KEY_H * 0.5;
          const dist = Math.min(
            Math.hypot(keyCx - holeCx, keyCy - holeCy),
            Math.hypot(keyCx + 18 - holeCx, keyCy - 6 - holeCy)
          );
          if (lockWrap) lockWrap.classList.remove("is-near-keyhole");
          if (dist <= 52) {
            triggerUnlockSequence(holeCx, holeCy);
            return;
          }
        }
        // Otherwise drop smoothly back onto the ledge
        keyObj.vx = 0;
        keyObj.vy = 40;
        keyObj.settled = false;
      }

      classicalKeyEl.addEventListener("pointerup", releaseKey);
      classicalKeyEl.addEventListener("pointercancel", releaseKey);
    }

    function ensureStoryLoop() {
      if (storyStarted) return;
      storyStarted = true;

      let lastT = performance.now();

      function tickStory(now) {
        const dt = Math.min((now - lastT) / 1000, 0.045);
        lastT = now;
        const timeSec = now * 0.001;
        const m = getLedgeMetrics();
        const cm = getCrestMetrics();

        // 1. Update falling / landed / tossed / ricocheting props
        for (let i = 0; i < propsList.length; i += 1) {
          const prop = propsList[i];
          if (prop.state === "done") continue;

          if (prop.state === "falling") {
            prop.vy += 1080 * dt;
            prop.x += prop.vx * dt;
            prop.y += prop.vy * dt;
            prop.rot += (0 - prop.rot) * Math.min(1, dt * 6.5);

            const minX = m.left + 16;
            const maxX = m.right - prop.w - 16;
            if (prop.x < minX) {
              prop.x = minX;
              prop.vx = Math.abs(prop.vx) * 0.35;
            } else if (prop.x > maxX) {
              prop.x = maxX;
              prop.vx = -Math.abs(prop.vx) * 0.35;
            }

            const floorY = m.topY - prop.floorPad;
            if (!cataclysmLedgeBroken && prop.y >= floorY) {
              prop.y = floorY;
              if (!prop.bounced) {
                prop.bounced = true;
                prop.vy = -165;
                prop.vx *= 0.45;
                spawnStorySparks(prop.x + prop.w * 0.5, floorY + 8, 5, "gold");
              } else {
                prop.vy = 0;
                prop.vx = 0;
                prop.rot = 0;
                prop.state = "landed";
              }
            }
            applyPropTransform(prop, 1, 1);
          } else if (prop.state === "landed") {
            if (cataclysmLedgeBroken) {
              prop.state = "falling";
              prop.vy = 260;
              prop.bounced = true;
            } else {
              prop.y = m.topY - prop.floorPad;
              prop.x = Math.max(m.left + 14, Math.min(m.right - prop.w - 14, prop.x));
              applyPropTransform(prop, 1, 1);
            }
          } else if (prop.state === "tossed") {
            prop.tossElapsed += dt;
            const t = Math.min(1, prop.tossElapsed / prop.tossDuration);
            const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) * 0.5;
            const inv = 1 - ease;
            prop.x =
              inv * inv * prop.tossStartX +
              2 * inv * ease * prop.tossCtrlX +
              ease * ease * prop.tossTargetX;
            prop.y =
              inv * inv * prop.tossStartY +
              2 * inv * ease * prop.tossCtrlY +
              ease * ease * prop.tossTargetY;
            prop.rot += 620 * dt;
            applyPropTransform(prop, 1, 1);

            if (t >= 1) {
              const hitX = prop.x + prop.w * 0.5;
              const hitY = prop.y + prop.h * 0.5;
              spawnStorySparks(hitX, hitY, 12, "gold");
              triggerAvatarKnockdown(prop.tossStartX);
              prop.state = "ricochet";
              prop.vx = (prop.tossStartX < hitX ? -1 : 1) * 145;
              prop.vy = -135;
              prop.ricochetLife = 0;
            }
          } else if (prop.state === "ricochet") {
            prop.ricochetLife += dt;
            prop.vy += 980 * dt;
            prop.x += prop.vx * dt;
            prop.y += prop.vy * dt;
            prop.rot += 520 * dt;
            const alpha = Math.max(0, 1 - prop.ricochetLife / 0.48);
            applyPropTransform(prop, 0.92, alpha);
            if (alpha <= 0.02) {
              prop.state = "done";
              if (prop.el) prop.el.classList.add("is-hidden");
            }
          }
        }

        // 2. Update rolling circular Avatar link physics
        if (avatarObj.active && avatarLink) {
          const r = avatarObj.size * 0.5;
          const floorY = m.topY - avatarObj.size + 2;

          if (!avatarObj.settled) {
            avatarObj.vy += (cataclysmLedgeBroken ? 1480 : 1160) * dt;
            avatarObj.x += avatarObj.vx * dt;
            avatarObj.y += avatarObj.vy * dt;

            if (!cataclysmLedgeBroken) {
              const minX = m.left + 8;
              const maxX = m.right - avatarObj.size - 8;
              if (avatarObj.x < minX) {
                avatarObj.x = minX;
                avatarObj.vx = Math.abs(avatarObj.vx) * 0.58;
              } else if (avatarObj.x > maxX) {
                avatarObj.x = maxX;
                avatarObj.vx = -Math.abs(avatarObj.vx) * 0.58;
              }

              if (avatarObj.y >= floorY) {
                avatarObj.y = floorY;
                if (!avatarObj.bounced) {
                  avatarObj.bounced = true;
                  avatarObj.vy = -185;
                  spawnStorySparks(avatarObj.x + r, m.topY - 2, 7, "gold");
                } else {
                  avatarObj.vy = 0;
                  avatarObj.vx *= Math.exp(-dt * 1.15);
                  if (Math.abs(avatarObj.vx) < 7) {
                    avatarObj.vx = 0;
                    avatarObj.settled = true;
                  }
                }
              }
            }

            avatarObj.angle += ((avatarObj.vx * dt) / Math.max(20, r)) * (180 / Math.PI);
          } else if (cataclysmLedgeBroken) {
            avatarObj.settled = false;
            avatarObj.vy = 420;
            avatarObj.vx += (avatarObj.x + r >= cm.cx ? 88 : -88);
          } else {
            avatarObj.y = floorY;
            avatarObj.x = Math.max(m.left + 8, Math.min(m.right - avatarObj.size - 8, avatarObj.x));
          }

          if (avatarObj.y <= window.innerHeight + 360) {
            avatarLink.style.transform = `translate3d(${avatarObj.x.toFixed(1)}px, ${avatarObj.y.toFixed(
              1
            )}px, 0) rotate(${avatarObj.angle.toFixed(1)}deg)`;
          } else {
            avatarLink.style.opacity = "0";
          }
        }

        // 3. Update Classical Key physics
        if (keyObj.active && classicalKeyEl && !keyObj.done) {
          if (keyObj.unlocking) {
            keyObj.unlockElapsed += dt;
            const u = Math.min(1, keyObj.unlockElapsed / 0.44);
            // Smooth key turn inside keyhole
            const turnRot = -42 + Math.sin(u * Math.PI) * 58;
            keyObj.rot = turnRot;
            const fade = u > 0.72 ? Math.max(0, 1 - (u - 0.72) / 0.28) : 1;
            classicalKeyEl.style.opacity = fade.toFixed(2);
            classicalKeyEl.style.transform = `translate3d(${keyObj.unlockX.toFixed(
              1
            )}px, ${keyObj.unlockY.toFixed(1)}px, 0) rotate(${turnRot.toFixed(1)}deg)`;
            if (u >= 1) {
              keyObj.unlocking = false;
              keyObj.done = true;
              classicalKeyEl.classList.add("is-hidden");
              activateMechanismFromLock();
            }
          } else if (keyObj.flyElapsed < keyObj.flyDuration && !keyObj.dragging && !keyObj.settled) {
            keyObj.flyElapsed += dt;
            const t = Math.min(1, keyObj.flyElapsed / keyObj.flyDuration);
            const ease = 1 - Math.pow(1 - t, 2);
            const inv = 1 - ease;
            keyObj.x =
              inv * inv * keyObj.flyStartX +
              2 * inv * ease * keyObj.flyCtrlX +
              ease * ease * keyObj.flyTargetX;
            keyObj.y =
              inv * inv * keyObj.flyStartY +
              2 * inv * ease * keyObj.flyCtrlY +
              ease * ease * keyObj.flyTargetY;
            keyObj.rot = -180 + ease * 168;
            classicalKeyEl.style.opacity = Math.min(1, t * 2.5).toFixed(2);
            classicalKeyEl.style.transform = `translate3d(${keyObj.x.toFixed(1)}px, ${keyObj.y.toFixed(
              1
            )}px, 0) rotate(${keyObj.rot.toFixed(1)}deg)`;
            if (t >= 1) {
              keyObj.settled = true;
              keyObj.rot = -12;
              spawnStorySparks(keyObj.x + KEY_W * 0.5, keyObj.y + 8, 7, "gold");
            }
          } else if (keyObj.dragging) {
            classicalKeyEl.style.opacity = "1";
            classicalKeyEl.style.transform = `translate3d(${keyObj.x.toFixed(1)}px, ${keyObj.y.toFixed(
              1
            )}px, 0) rotate(${keyObj.rot.toFixed(1)}deg) scale(1.06)`;
          } else {
            const keyFloorY = m.topY - 22;
            if (!keyObj.settled) {
              keyObj.vy += 1080 * dt;
              keyObj.x += keyObj.vx * dt;
              keyObj.y += keyObj.vy * dt;
              keyObj.rot += (-12 - keyObj.rot) * Math.min(1, dt * 7);
              keyObj.x = Math.max(m.left + 16, Math.min(m.right - KEY_W - 16, keyObj.x));
              if (keyObj.y >= keyFloorY) {
                keyObj.y = keyFloorY;
                keyObj.vy = 0;
                keyObj.vx = 0;
                keyObj.rot = -12;
                keyObj.settled = true;
                spawnStorySparks(keyObj.x + KEY_W * 0.5, keyFloorY + 6, 4, "gold");
              }
            } else {
              keyObj.y = keyFloorY;
              keyObj.x = Math.max(m.left + 16, Math.min(m.right - KEY_W - 16, keyObj.x));
            }
            const hoverShimmer = Math.sin(timeSec * 3.5) * 2.2;
            classicalKeyEl.style.opacity = "1";
            classicalKeyEl.style.transform = `translate3d(${keyObj.x.toFixed(1)}px, ${(
              keyObj.y + hoverShimmer * 0.35
            ).toFixed(1)}px, 0) rotate(${(keyObj.rot + hoverShimmer * 0.8).toFixed(1)}deg)`;
          }
        }

        // 4. Bronze Conduits, Magma Infusion & Android 15 Long-Press Mechanism
        if (mech.phase === "conduits_growing") {
          mech.elapsed += dt;
          const p = Math.min(1, mech.elapsed / 0.72);
          const ease = 1 - Math.pow(1 - p, 2.2);
          if (conduitOverlay) {
            conduitOverlay.style.setProperty("--pipe-offset", (100 * (1 - ease)).toFixed(2));
            conduitOverlay.style.setProperty("--pipe-rim-op", ease.toFixed(3));
          }
          mech.sparkT += dt;
          if (mech.conduitGeom && mech.sparkT >= 0.14) {
            mech.sparkT = 0;
            const sy =
              mech.conduitGeom.yStart +
              (mech.conduitGeom.yEnd - mech.conduitGeom.yStart) * ease;
            spawnStorySparks(mech.conduitGeom.xL, sy, 2, "gold");
            spawnStorySparks(mech.conduitGeom.xR, sy, 2, "gold");
          }
          if (p >= 1) {
            mech.phase = "magma_flowing";
            mech.elapsed = 0;
            mech.sparkT = 0;
          }
        } else if (mech.phase === "magma_flowing") {
          mech.elapsed += dt;
          const surgeT = Math.min(1, mech.elapsed / 0.55);
          const surgeEase = 1 - Math.pow(1 - surgeT, 2);
          if (conduitOverlay) {
            conduitOverlay.style.setProperty("--magma-offset", (100 * (1 - surgeEase)).toFixed(2));
            if (mech.elapsed >= 0.38) {
              conduitOverlay.style.setProperty("--magma-flow-on", "1");
            }
          }
          if (mech.elapsed >= 0.36 && crestBackdrop) {
            crestBackdrop.classList.add("is-magma-charged");
            const infuseT = Math.min(1, (mech.elapsed - 0.36) / 0.96);
            const crackEase = 1 - Math.pow(1 - infuseT, 1.8);
            crestBackdrop.style.setProperty("--magma-t", (crackEase * 0.92).toFixed(3));
            crestBackdrop.style.setProperty("--crack-vis", "1");
            crestBackdrop.style.setProperty("--crack-offset", (100 * (1 - crackEase)).toFixed(2));
          }
          mech.sparkT += dt;
          if (mech.sparkT >= 0.12) {
            mech.sparkT = 0;
            if (mech.elapsed < 0.55 && mech.conduitGeom) {
              const ly =
                mech.conduitGeom.yStart +
                (mech.conduitGeom.yEnd - mech.conduitGeom.yStart) * surgeEase;
              spawnStorySparks(mech.conduitGeom.xL, ly, 2, "magma");
              spawnStorySparks(mech.conduitGeom.xR, ly, 2, "magma");
            } else {
              spawnStorySparks(
                cm.cx + (Math.random() - 0.5) * 110,
                cm.cy + (Math.random() - 0.5) * 110,
                3,
                "magma"
              );
            }
          }
          if (mech.elapsed >= 1.35) {
            mech.phase = "cracked_ready";
            if (crestBackdrop) {
              crestBackdrop.classList.add("is-magma-ready");
              crestBackdrop.style.setProperty("--magma-t", "0.94");
              crestBackdrop.style.setProperty("--crack-offset", "0");
            }
            if (crestHit) {
              crestHit.title = "Press and hold the cracked crest";
            }
            spawnStorySparks(cm.cx, cm.cy, 12, "magma");
          }
        } else if (mech.phase === "cracked_ready") {
          if (crestHold.active) {
            crestHold.charge = Math.min(1, crestHold.charge + dt / 2.4);
          } else if (crestHold.charge > 0) {
            crestHold.charge = Math.max(0, crestHold.charge - dt * 1.4);
          }
          const c = crestHold.charge;
          if (crestBackdrop) crestBackdrop.style.setProperty("--crest-charge", c.toFixed(3));
          if (conduitOverlay) conduitOverlay.style.setProperty("--crest-charge", c.toFixed(3));
          applyCrestChargeShake(c, timeSec);

          if (c > 0.08) {
            crestHold.sparkT += dt;
            const interval = Math.max(0.035, 0.17 - c * 0.13);
            if (crestHold.sparkT >= interval) {
              crestHold.sparkT = 0;
              spawnStorySparks(
                cm.cx + (Math.random() - 0.5) * (70 + c * 90),
                cm.cy + (Math.random() - 0.5) * (70 + c * 90),
                Math.ceil(1 + c * 3),
                "magma"
              );
            }
          }
          if (crestHold.charge >= 1) {
            triggerCataclysmCollapse();
          }
        } else if (mech.phase === "collapsed") {
          mech.elapsed += dt;
          const crestP = mech.pieces[0];
          const crestBottom = crestP ? crestP.y + crestP.h * 0.9 : 0;
          const offBottomY = window.innerHeight + 380;

          for (let i = 0; i < mech.pieces.length; i += 1) {
            const p = mech.pieces[i];
            if (p.done) continue;
            if (!p.triggered && crestP) {
              const triggerMargin = p.tag === "ledge" ? -10 : 8;
              if (crestBottom >= p.y + triggerMargin) {
                p.triggered = true;
                if (p.tag === "lock") {
                  p.vx = -54;
                  p.vy = Math.max(310, crestP.vy * 0.95);
                  p.vr = -42;
                  if (mech.conduitBody && !mech.conduitBody.triggered) {
                    mech.conduitBody.triggered = true;
                    mech.conduitBody.vy = Math.max(300, crestP.vy * 0.92);
                  }
                  spawnStorySparks(p.x + p.w * 0.5, p.y + p.h * 0.3, 12, "magma");
                } else if (p.tag === "name") {
                  p.vx = 46;
                  p.vy = Math.max(365, crestP.vy * 0.98);
                  p.vr = 20;
                  spawnStorySparks(p.x + p.w * 0.5, p.y + p.h * 0.5, 10, "magma");
                } else if (p.tag === "sig") {
                  p.vx = -40;
                  p.vy = Math.max(415, crestP.vy * 1.02);
                  p.vr = -26;
                  spawnStorySparks(p.x + p.w * 0.5, p.y + p.h * 0.5, 8, "gold");
                } else if (p.tag === "ledge") {
                  cataclysmLedgeBroken = true;
                  p.vx = 8;
                  p.vy = Math.max(475, crestP.vy * 0.96);
                  p.vr = 7.5;
                  spawnStorySparks(p.x + p.w * 0.5, p.y + 4, 24, "magma");
                  spawnStorySparks(p.x + p.w * 0.5, p.y + 4, 14, "gold");
                  if (keyObj.active && !keyObj.done) {
                    keyObj.settled = false;
                    keyObj.vy = 320;
                  }
                }
              }
            }

            if (p.triggered) {
              p.vy += 1480 * dt;
              p.x += p.vx * dt;
              p.y += p.vy * dt;
              p.rot += p.vr * dt;
              if (p.y > offBottomY) {
                p.done = true;
                p.el.style.opacity = "0";
              } else {
                p.el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(
                  1
                )}px, 0) rotate(${p.rot.toFixed(2)}deg)`;
              }
            }
          }

          if (mech.conduitBody && conduitOverlay && !mech.conduitBody.done) {
            const cb = mech.conduitBody;
            if (cb.triggered) {
              cb.vy += 1480 * dt;
              cb.x += cb.vx * dt;
              cb.y += cb.vy * dt;
              cb.rot += cb.vr * dt;
              if (cb.y > offBottomY) {
                cb.done = true;
                conduitOverlay.classList.add("is-hidden");
              } else {
                conduitOverlay.style.transform = `translate3d(${cb.x.toFixed(1)}px, ${cb.y.toFixed(
                  1
                )}px, 0) rotate(${cb.rot.toFixed(2)}deg)`;
              }
            }
          }
        }

        // 5. Cat State Machine
        const avCx = avatarObj.active ? avatarObj.x + avatarObj.size * 0.5 : -9999;

        if (catPhase === "peeking") {
          if (crestCatAwake && propsList.length > 0) {
            cat.pounceDelay -= dt;
            if (cat.pounceDelay <= 0) {
              const crestTopRect = crestBack
                ? crestBack.getBoundingClientRect()
                : {
                    left: cm.cx - 45,
                    top: cm.topY - 20,
                    width: 90,
                    height: 55,
                  };
              cat.pounceStartX = crestTopRect.left + crestTopRect.width * 0.5;
              cat.pounceStartY = crestTopRect.top + crestTopRect.height * 0.85;
              cat.pounceElapsed = 0;
              catPhase = "pouncing";
              if (crestBack) crestBack.classList.add("is-gone");
              if (crestPaws) crestPaws.classList.add("is-gone");
              stageCat.classList.remove("is-hidden");
              setPoseVisuals("air", false);
              cat.x = cat.pounceStartX;
              cat.y = cat.pounceStartY;
            }
          }
        } else if (catPhase === "pouncing") {
          cat.pounceElapsed += dt;
          const DURATION = 0.72;
          const t = Math.min(1, cat.pounceElapsed / DURATION);
          const ease = 1 - Math.pow(1 - t, 2.2);

          const firstTarget = propsList[0];
          const firstCx = firstTarget ? firstTarget.x + firstTarget.w * 0.5 : m.centerX;
          const targetX = Math.min(m.right - 68, Math.max(m.left + 60, firstCx - 42));
          const targetY = m.topY;
          const ctrlX = Math.min(window.innerWidth - 80, cat.pounceStartX + 120);
          const ctrlY = Math.max(40, cat.pounceStartY - 28);

          const inv = 1 - ease;
          cat.x = inv * inv * cat.pounceStartX + 2 * inv * ease * ctrlX + ease * ease * targetX;
          cat.y = inv * inv * cat.pounceStartY + 2 * inv * ease * ctrlY + ease * ease * targetY;
          cat.dir = firstCx >= cat.x ? 1 : -1;

          const tilt = Math.sin(t * Math.PI) * 18 - (t > 0.7 ? (t - 0.7) * 35 : 0);
          setCatTransform(cat.x, cat.y, tilt, 1.04, 0.96, cat.dir);

          if (t >= 1) {
            catPhase = "lounging";
            cat.x = targetX;
            cat.y = targetY;
            setPoseVisuals("rest", true);
            spawnStorySparks(cat.x + cat.dir * 24, cat.y - 8, 6, "gold");
            pickNextPropTask();
          }
        } else if (catPhase === "dodging") {
          // Nimble sprint sideways away from rolling circular avatar
          const diff = cat.dodgeTargetX - cat.x;
          const step = 250 * dt;
          if (Math.abs(diff) <= step) {
            cat.x = cat.dodgeTargetX;
            cat.y = m.topY;
            if (catHeadGroup) catHeadGroup.setAttribute("transform", "translate(0, 0)");
            if (avatarObj.active) cat.dir = avCx >= cat.x ? 1 : -1;
            catPhase = keyObj.active ? "awaiting_unlock" : "lounging";
            setPoseVisuals("rest", false);
            pickNextPropTask();
          } else {
            cat.dir = diff >= 0 ? 1 : -1;
            cat.x += Math.sign(diff) * step;
            cat.gaitPhase += dt * 20;
            const stretch = Math.cos(cat.gaitPhase) * 0.045;
            const strideY = Math.max(0, Math.sin(cat.gaitPhase * 2)) * 2.2;
            updateCatTailAndBlink(dt, timeSec, false, true);
            if (catHeadGroup) catHeadGroup.setAttribute("transform", "translate(2, -1) rotate(-3 82 42)");
            setPoseVisuals("run", false, cat.gaitPhase);
            setCatTransform(cat.x, m.topY - strideY, 0, 1 + stretch, 1 - stretch * 0.7, cat.dir);
          }
        } else if (catPhase === "acting" && currentTask) {
          const { prop } = currentTask;
          currentTask.elapsed += dt;
          const propCx = prop.x + prop.w * 0.5;
          updateCatTailAndBlink(dt, timeSec, currentTask.stage !== "walk", currentTask.stage === "walk");

          if (currentTask.stage === "walk") {
            cat.dir = propCx >= cat.x ? 1 : -1;
            const desiredX = Math.max(
              m.left + 52,
              Math.min(m.right - 52, propCx - cat.dir * 38)
            );
            const diffX = desiredX - cat.x;
            const step = 205 * dt;
            if (Math.abs(diffX) <= step) {
              cat.x = desiredX;
              cat.y = m.topY;
              currentTask.elapsed = 0;
              if (catHeadGroup) catHeadGroup.setAttribute("transform", "translate(0, 0)");
              if (prop.kind === "scallop") {
                currentTask.stage = "test_scallop";
              } else {
                currentTask.stage = "eat";
                setPoseVisuals("rest", true);
                spawnStorySparks(propCx, prop.y + 6, prop.kind === "can" ? 7 : 5, prop.kind === "can" ? "purr" : "gold");
              }
            } else {
              cat.x += Math.sign(diffX) * step;
              cat.gaitPhase += dt * 16;
              const stretch = Math.cos(cat.gaitPhase) * 0.042;
              const strideY = Math.max(0, Math.sin(cat.gaitPhase * 2)) * 2.0;
              if (catHeadGroup) {
                catHeadGroup.setAttribute("transform", "translate(2, -1) rotate(-2.5 82 42)");
              }
              setPoseVisuals("run", false, cat.gaitPhase);
              setCatTransform(cat.x, m.topY - strideY, 0, 1 + stretch, 1 - stretch * 0.65, cat.dir);
            }
          } else if (currentTask.stage === "eat") {
            const p = currentTask.elapsed / 0.72;
            const lunge = Math.min(18, p * 34);
            const headBob = Math.abs(Math.sin(currentTask.elapsed * 15)) * 7;
            if (catHeadGroup) {
              catHeadGroup.setAttribute(
                "transform",
                `translate(${(lunge * 0.25).toFixed(1)}, ${headBob.toFixed(1)}) rotate(${(
                  headBob * 1.35
                ).toFixed(1)} 82 42)`
              );
            }
            setPoseVisuals("rest", true);
            setCatTransform(cat.x + cat.dir * lunge * 0.42, cat.y, 0, 1.02, 0.98, cat.dir);

            if (p > 0.34 && prop.state !== "done") {
              const shrink = Math.max(0, 1 - (p - 0.34) / 0.45);
              applyPropTransform(prop, shrink, shrink);
              if (shrink <= 0.02) {
                prop.state = "done";
                if (prop.el) prop.el.classList.add("is-hidden");
                eatenFoods.add(prop.kind);
                spawnStorySparks(
                  propCx,
                  prop.y + 8,
                  prop.kind === "can" ? 10 : 8,
                  prop.kind === "can" ? "purr" : "gold"
                );
              }
            }

            if (currentTask.elapsed >= 0.72) {
              if (catHeadGroup) catHeadGroup.setAttribute("transform", "translate(0, 0)");
              currentTask = null;
              catPhase = "lounging";
              setPoseVisuals("rest", false);
              pickNextPropTask();
            }
          } else if (currentTask.stage === "test_scallop") {
            const e = currentTask.elapsed;
            if (e < 0.78) {
              const biteWave = Math.max(0, Math.sin(e * Math.PI * 2.55));
              const headDip = biteWave * 8.5;
              if (catHeadGroup) {
                catHeadGroup.setAttribute(
                  "transform",
                  `translate(4, ${headDip.toFixed(1)}) rotate(${(headDip * 1.4).toFixed(1)} 82 42)`
                );
              }
              if (e > 0.2 && currentTask.biteBurstCount === 0) {
                currentTask.biteBurstCount = 1;
                spawnStorySparks(propCx, prop.y + 4, 4, "gold");
              } else if (e > 0.56 && currentTask.biteBurstCount === 1) {
                currentTask.biteBurstCount = 2;
                spawnStorySparks(propCx, prop.y + 4, 5, "gold");
              }
              const hopY = biteWave * -4.5;
              prop.y = m.topY - prop.floorPad + hopY;
              prop.rot = Math.sin(e * 24) * 14 * biteWave;
              applyPropTransform(prop, 1, 1);
              setPoseVisuals("rest", false);
              setCatTransform(cat.x, cat.y, -biteWave * 3, 1.03, 0.97, cat.dir);
            } else if (e < 0.98) {
              if (catHeadGroup) {
                catHeadGroup.setAttribute("transform", "translate(-2, 3) rotate(-6 82 42)");
              }
              setPoseVisuals("rest", false);
              setCatTransform(cat.x, cat.y + 2, -6, 1.06, 0.92, cat.dir);
            } else {
              if (catHeadGroup) catHeadGroup.setAttribute("transform", "translate(0, 0)");
              const avRect = avatarLink
                ? avatarLink.getBoundingClientRect()
                : {
                    left: window.innerWidth * 0.5 - 42,
                    top: window.innerHeight * 0.42,
                    width: 84,
                    height: 84,
                  };
              const targetX = avRect.left + avRect.width * 0.5 - prop.w * 0.5;
              const targetY = avRect.top + avRect.height * 0.5 - prop.h * 0.5;
              prop.state = "tossed";
              prop.tossElapsed = 0;
              prop.tossDuration = 0.56;
              prop.tossStartX = prop.x;
              prop.tossStartY = prop.y;
              prop.tossTargetX = targetX;
              prop.tossTargetY = targetY;
              prop.tossCtrlX = (prop.x + targetX) * 0.5 + (prop.x < targetX ? -85 : 85);
              prop.tossCtrlY = Math.min(prop.y, targetY) - 42;

              spawnStorySparks(propCx, prop.y, 7, "gold");
              currentTask.stage = "watch_toss";
              currentTask.elapsed = 0;
            }
          } else if (currentTask.stage === "watch_toss") {
            const swatT = Math.min(1, currentTask.elapsed / 0.34);
            setPoseVisuals(swatT < 0.48 ? "air" : "rest", false);
            setCatTransform(
              cat.x,
              cat.y,
              (1 - swatT) * 14,
              1 - 0.04 * (1 - swatT),
              1 + 0.05 * (1 - swatT),
              cat.dir
            );
            if (currentTask.elapsed >= 0.68) {
              currentTask = null;
              catPhase = "lounging";
              setPoseVisuals("rest", false);
              pickNextPropTask();
            }
          }
        } else if (catPhase === "parkour") {
          cat.parkourElapsed += dt;

          if (cat.parkourStep === "happy_dance") {
            const t = cat.parkourElapsed / 0.85;
            updateCatTailAndBlink(dt, timeSec, true, false);
            const hop = Math.abs(Math.sin(t * Math.PI * 2.5)) * 22;
            const tilt = Math.sin(t * Math.PI * 5) * 9;
            cat.parkourSparkT += dt;
            if (cat.parkourSparkT >= 0.16) {
              cat.parkourSparkT = 0;
              spawnStorySparks(cat.x, cat.y - hop - 42, 3, "purr");
            }
            setPoseVisuals(hop > 8 ? "air" : "rest", true);
            setCatTransform(cat.x, m.topY - hop, tilt, 1.03, 0.97, cat.dir);

            if (cat.parkourElapsed >= 0.85) {
              cat.parkourStep = "sprint_wall";
              cat.parkourElapsed = 0;
              // Sprint toward nearest spacious wall side inside viewport
              const wallRight = Math.min(window.innerWidth - 36, Math.max(m.right + 18, cm.right + 78));
              const wallLeft = Math.max(36, Math.min(m.left - 18, cm.left - 78));
              cat.parkourWallX =
                window.innerWidth - wallRight >= 24 ? wallRight : wallLeft;
              cat.parkourWallY = m.topY - 34;
            }
          } else if (cat.parkourStep === "sprint_wall") {
            const diff = cat.parkourWallX - cat.x;
            const step = 300 * dt;
            cat.dir = diff >= 0 ? 1 : -1;
            cat.gaitPhase += dt * 22;
            updateCatTailAndBlink(dt, timeSec, true, true);
            const stretch = Math.cos(cat.gaitPhase) * 0.05;
            const strideY = Math.max(0, Math.sin(cat.gaitPhase * 2)) * 2.5;
            if (Math.abs(diff) <= step) {
              cat.x = cat.parkourWallX;
              cat.y = cat.parkourWallY;
              cat.parkourStep = "wall_kick";
              cat.parkourElapsed = 0;
              spawnStorySparks(cat.x + cat.dir * 16, cat.y - 24, 11, "gold");
            } else {
              cat.x += Math.sign(diff) * step;
              setPoseVisuals("run", true, cat.gaitPhase);
              setCatTransform(cat.x, m.topY - strideY, 0, 1 + stretch, 1 - stretch * 0.6, cat.dir);
            }
          } else if (cat.parkourStep === "wall_kick") {
            const p = Math.min(1, cat.parkourElapsed / 0.2);
            setPoseVisuals("air", true);
            setCatTransform(
              cat.parkourWallX,
              cat.parkourWallY,
              -76 * cat.dir,
              0.92,
              1.08,
              cat.dir
            );
            if (p >= 1) {
              cat.parkourStep = "dive_crest";
              cat.parkourElapsed = 0;
              cat.parkourStartX = cat.parkourWallX;
              cat.parkourStartY = cat.parkourWallY;
            }
          } else if (cat.parkourStep === "dive_crest") {
            const t = Math.min(1, cat.parkourElapsed / 0.56);
            const ease = 1 - Math.pow(1 - t, 1.9);
            const inv = 1 - ease;
            const ctrlX = (cat.parkourStartX + cm.cx) * 0.5 + (cm.cx >= cat.parkourStartX ? -30 : 30);
            const ctrlY = Math.min(cat.parkourStartY, cm.cy) - 110;
            cat.x =
              inv * inv * cat.parkourStartX + 2 * inv * ease * ctrlX + ease * ease * cm.cx;
            cat.y =
              inv * inv * cat.parkourStartY + 2 * inv * ease * ctrlY + ease * ease * cm.cy;
            cat.dir = cm.cx >= cat.parkourStartX ? 1 : -1;
            const sc = 1 - 0.45 * ease;
            const op = ease > 0.7 ? Math.max(0, 1 - (ease - 0.7) / 0.3) : 1;
            setPoseVisuals("air", true);
            setCatTransform(cat.x, cat.y, -28 + ease * 20, sc, sc, cat.dir, op);
            if (t >= 1) {
              cat.parkourStep = "inside_crest";
              cat.parkourElapsed = 0;
              cat.parkourSparkT = 0;
              stageCat.classList.add("is-hidden");
              spawnStorySparks(cm.cx, cm.cy, 8, "gold");
            }
          } else if (cat.parkourStep === "inside_crest") {
            cat.parkourSparkT += dt;
            if (cat.parkourSparkT >= 0.16) {
              cat.parkourSparkT = 0;
              spawnStorySparks(
                cm.cx + (Math.random() - 0.5) * 44,
                cm.cy + (Math.random() - 0.5) * 36,
                4,
                "gold"
              );
            }
            if (cat.parkourElapsed >= 0.62) {
              cat.parkourStep = "emerge_with_key";
              cat.parkourElapsed = 0;
              cat.parkourStartX = cm.cx;
              cat.parkourStartY = cm.cy;
              cat.dodgeTargetX = findSafeCatX(m, m.centerX - 65, avCx, 108);
              stageCat.classList.remove("is-hidden");
              setPoseVisuals("air", true);

              // Launch gleaming classical skeleton key from inside crest onto clear ledge spot!
              if (classicalKeyEl) {
                keyObj.active = true;
                keyObj.settled = false;
                keyObj.flyElapsed = 0;
                keyObj.flyDuration = 0.62;
                keyObj.flyStartX = cm.cx - KEY_W * 0.5;
                keyObj.flyStartY = cm.cy - KEY_H * 0.5;
                const keyAvoidCx = avatarObj.active ? avCx : cat.dodgeTargetX;
                const keyIdealX = findSafeCatX(m, m.centerX + 55, keyAvoidCx, 95);
                const keyFinalCx =
                  Math.abs(keyIdealX - cat.dodgeTargetX) < 70
                    ? Math.min(m.right - 56, Math.max(m.left + 56, m.centerX + (avCx > m.centerX ? -95 : 95)))
                    : keyIdealX;
                keyObj.flyTargetX = keyFinalCx - KEY_W * 0.5;
                keyObj.flyTargetY = m.topY - 22;
                keyObj.flyCtrlX = (keyObj.flyStartX + keyObj.flyTargetX) * 0.5 + 36;
                keyObj.flyCtrlY = Math.min(keyObj.flyStartY, keyObj.flyTargetY) - 65;
                classicalKeyEl.classList.remove("is-hidden");
              }
            }
          } else if (cat.parkourStep === "emerge_with_key") {
            const t = Math.min(1, cat.parkourElapsed / 0.64);
            const ease = 1 - Math.pow(1 - t, 2.1);
            const inv = 1 - ease;
            const ctrlX = (cat.parkourStartX + cat.dodgeTargetX) * 0.5 - 40;
            const ctrlY = Math.min(cat.parkourStartY, m.topY) - 60;
            cat.x =
              inv * inv * cat.parkourStartX +
              2 * inv * ease * ctrlX +
              ease * ease * cat.dodgeTargetX;
            cat.y =
              inv * inv * cat.parkourStartY + 2 * inv * ease * ctrlY + ease * ease * m.topY;
            cat.dir = cat.dodgeTargetX >= cat.parkourStartX ? 1 : -1;
            const sc = 0.6 + 0.4 * ease;
            const tilt = Math.sin(t * Math.PI) * 16;
            setCatTransform(cat.x, cat.y, tilt, sc, sc, cat.dir, Math.min(1, t * 2.5));
            if (t >= 1) {
              cat.x = cat.dodgeTargetX;
              cat.y = m.topY;
              cat.dir = keyObj.flyTargetX + KEY_W * 0.5 >= cat.x ? 1 : -1;
              catPhase = "awaiting_unlock";
              setPoseVisuals("rest", true);
              spawnStorySparks(cat.x, cat.y - 12, 6, "purr");
            }
          }
        } else if (catPhase === "escape_parkour") {
          cat.escapeElapsed += dt;
          updateCatTailAndBlink(dt, timeSec, false, true);

          if (cat.escapeStep === "to_wall_1") {
            const t = Math.min(1, cat.escapeElapsed / 0.28);
            const ease = 1 - Math.pow(1 - t, 1.9);
            const inv = 1 - ease;
            const ctrlX = (cat.escapeStartX + cat.escapeWall1X) * 0.5;
            const ctrlY = Math.min(cat.escapeStartY, cat.escapeWall1Y) - 62;
            cat.x =
              inv * inv * cat.escapeStartX +
              2 * inv * ease * ctrlX +
              ease * ease * cat.escapeWall1X;
            cat.y =
              inv * inv * cat.escapeStartY +
              2 * inv * ease * ctrlY +
              ease * ease * cat.escapeWall1Y;
            cat.dir = cat.escapeWall1Side;
            setPoseVisuals("air", false);
            setCatTransform(cat.x, cat.y, -26 * ease, 1.06, 0.94, cat.dir);
            if (t >= 1) {
              cat.escapeStep = "wall_kick_1";
              cat.escapeElapsed = 0;
              spawnStorySparks(
                cat.escapeWall1X - cat.escapeWall1Side * 10,
                cat.escapeWall1Y - 20,
                14,
                "gold"
              );
            }
          } else if (cat.escapeStep === "wall_kick_1") {
            setPoseVisuals("air", false);
            setCatTransform(
              cat.escapeWall1X,
              cat.escapeWall1Y,
              -78,
              0.9,
              1.1,
              cat.escapeWall1Side
            );
            if (cat.escapeElapsed >= 0.14) {
              cat.escapeStep = "to_wall_2";
              cat.escapeElapsed = 0;
              cat.escapeSparkT = 0;
              spawnStorySparks(
                cat.escapeWall1X - cat.escapeWall1Side * 10,
                cat.escapeWall1Y - 14,
                8,
                "magma"
              );
            }
          } else if (cat.escapeStep === "to_wall_2") {
            const t = Math.min(1, cat.escapeElapsed / 0.42);
            const ease = 1 - Math.pow(1 - t, 1.75);
            const inv = 1 - ease;
            const ctrlX = (cat.escapeWall1X + cat.escapeWall2X) * 0.5;
            const ctrlY = Math.min(cat.escapeWall1Y, cat.escapeWall2Y) - 74;
            cat.x =
              inv * inv * cat.escapeWall1X +
              2 * inv * ease * ctrlX +
              ease * ease * cat.escapeWall2X;
            cat.y =
              inv * inv * cat.escapeWall1Y +
              2 * inv * ease * ctrlY +
              ease * ease * cat.escapeWall2Y;
            cat.dir = cat.escapeWall2Side;
            setPoseVisuals("air", false);
            setCatTransform(cat.x, cat.y, -24, 1.07, 0.93, cat.dir);
            cat.escapeSparkT += dt;
            if (cat.escapeSparkT >= 0.08) {
              cat.escapeSparkT = 0;
              spawnStorySparks(cat.x, cat.y - 24, 3, "gold");
            }
            if (t >= 1) {
              cat.escapeStep = "wall_kick_2";
              cat.escapeElapsed = 0;
              spawnStorySparks(
                cat.escapeWall2X - cat.escapeWall2Side * 10,
                cat.escapeWall2Y - 20,
                14,
                "gold"
              );
            }
          } else if (cat.escapeStep === "wall_kick_2") {
            setPoseVisuals("air", false);
            setCatTransform(
              cat.escapeWall2X,
              cat.escapeWall2Y,
              -78,
              0.9,
              1.1,
              cat.escapeWall2Side
            );
            if (cat.escapeElapsed >= 0.14) {
              cat.escapeStep = "sky_exit";
              cat.escapeElapsed = 0;
              spawnStorySparks(
                cat.escapeWall2X - cat.escapeWall2Side * 10,
                cat.escapeWall2Y - 14,
                10,
                "gold"
              );
            }
          } else if (cat.escapeStep === "sky_exit") {
            const t = Math.min(1, cat.escapeElapsed / 0.42);
            const ease = Math.pow(t, 1.35);
            cat.x = cat.escapeWall2X + (cat.escapeExitX - cat.escapeWall2X) * ease;
            cat.y = cat.escapeWall2Y + (cat.escapeExitY - cat.escapeWall2Y) * ease;
            cat.dir = cat.escapeExitX >= cat.escapeWall2X ? 1 : -1;
            const op = cat.y < -88 ? Math.max(0, 1 - (-88 - cat.y) / 72) : 1;
            setPoseVisuals("air", false);
            setCatTransform(cat.x, cat.y, -42, 1.05, 0.95, cat.dir, op);
            if (t >= 1) {
              cat.escapeStep = "gone";
              stageCat.classList.add("is-hidden");
            }
          }
        } else {
          // Lounging / Awaiting Unlock / Dragging / Falling physics
          if (cat.petTimer > 0) {
            cat.petTimer = Math.max(0, cat.petTimer - dt);
          }

          const isHappy = cat.petTimer > 0 && (catPhase === "lounging" || catPhase === "awaiting_unlock");
          updateCatTailAndBlink(dt, timeSec, isHappy, false);

          if (catPhase === "lounging" || catPhase === "awaiting_unlock") {
            cat.y = m.topY;
            cat.x = Math.min(m.right - 52, Math.max(m.left + 52, cat.x));

            // Proactively run out of the way if fallen/rolling avatar overlaps the cat
            if (avatarObj.active && Math.abs(cat.x - avCx) < 92) {
              cat.dodgeTargetX = findSafeCatX(m, cat.x, avCx, 104);
              if (Math.abs(cat.dodgeTargetX - cat.x) > 12) {
                catPhase = "dodging";
                requestAnimationFrame(tickStory);
                return;
              }
            }

            const breathe = 1 + Math.sin(timeSec * 2.2) * 0.018;
            const headPurr = isHappy ? Math.sin(timeSec * 8) * 1.4 : 0;
            if (catHeadGroup) {
              catHeadGroup.setAttribute("transform", `translate(0, ${headPurr.toFixed(2)})`);
            }
            setPoseVisuals("rest", isHappy);
            setCatTransform(cat.x, cat.y, 0, 1, breathe, cat.dir);
            if (catPhase === "lounging") {
              pickNextPropTask();
            }
          } else if (catPhase === "dragging") {
            cat.tilt +=
              (Math.max(-20, Math.min(20, -cat.vx * 0.032)) - cat.tilt) *
              Math.min(1, dt * 12);
            cat.vx *= Math.exp(-dt * 8);
            setPoseVisuals("air", false);
            setCatTransform(cat.x, cat.y, cat.tilt, 0.97, 1.04, cat.dir);
          } else if (catPhase === "falling") {
            cat.vy += 1350 * dt;
            cat.x += cat.vx * dt;
            cat.y += cat.vy * dt;
            cat.vx *= Math.exp(-dt * 2.5);
            cat.tilt *= Math.exp(-dt * 6);

            const clampedMin = m.left + 52;
            const clampedMax = m.right - 52;
            if (cat.x < clampedMin) {
              cat.x = clampedMin;
              cat.vx = Math.abs(cat.vx) * 0.3;
            } else if (cat.x > clampedMax) {
              cat.x = clampedMax;
              cat.vx = -Math.abs(cat.vx) * 0.3;
            }

            if (cat.y >= m.topY) {
              cat.y = m.topY;
              if (cat.vy > 220) {
                cat.vy = -cat.vy * 0.22;
                spawnStorySparks(cat.x, m.topY - 4, 4, "gold");
              } else {
                catPhase = keyObj.active && !keyObj.done ? "awaiting_unlock" : "lounging";
                cat.vy = 0;
                cat.vx = 0;
                cat.tilt = 0;
                cat.petTimer = 0.7;
              }
            }
            setPoseVisuals(catPhase === "falling" ? "air" : "rest", false);
            setCatTransform(cat.x, cat.y, cat.tilt, 1, 1, cat.dir);
          }
        }

        requestAnimationFrame(tickStory);
      }

      requestAnimationFrame(tickStory);
    }

    // Petting / stroking interaction on ledge
    stageCat.addEventListener("pointermove", (e) => {
      if (catPhase !== "lounging" && catPhase !== "awaiting_unlock") {
        return;
      }
      cat.petTimer = 0.95;
      const nowMs = performance.now();
      if (nowMs - cat.lastPurrSpark > 240) {
        cat.lastPurrSpark = nowMs;
        spawnStorySparks(e.clientX, cat.y - 44, 2, "purr");
      }
    });

    // Dragging / Poking interaction
    stageCat.addEventListener("pointerdown", (e) => {
      if (
        catPhase !== "lounging" &&
        catPhase !== "awaiting_unlock" &&
        catPhase !== "falling"
      ) {
        return;
      }
      e.preventDefault();
      catPhase = "dragging";
      stageCat.classList.add("is-dragging");
      cat.dragPointerId = e.pointerId;
      cat.dragStartX = e.clientX;
      cat.dragStartY = e.clientY;
      cat.dragOffsetX = e.clientX - cat.x;
      cat.dragOffsetY = e.clientY - cat.y;
      cat.lastDragX = e.clientX;
      cat.lastDragTime = performance.now();
      cat.dragMoved = false;
      cat.vx = 0;
      cat.vy = 0;
      try {
        stageCat.setPointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    });

    stageCat.addEventListener("pointermove", (e) => {
      if (catPhase !== "dragging" || e.pointerId !== cat.dragPointerId) return;
      const nowMs = performance.now();
      const dt = Math.max(0.008, (nowMs - cat.lastDragTime) / 1000);
      const rawVx = (e.clientX - cat.lastDragX) / dt;
      cat.vx = cat.vx * 0.4 + Math.max(-700, Math.min(700, rawVx)) * 0.6;
      cat.lastDragX = e.clientX;
      cat.lastDragTime = nowMs;

      if (Math.hypot(e.clientX - cat.dragStartX, e.clientY - cat.dragStartY) > 6) {
        cat.dragMoved = true;
      }

      cat.x = Math.max(55, Math.min(window.innerWidth - 55, e.clientX - cat.dragOffsetX));
      cat.y = Math.max(60, Math.min(window.innerHeight - 16, e.clientY - cat.dragOffsetY));
    });

    function releaseCat(e) {
      if (catPhase !== "dragging" || e.pointerId !== cat.dragPointerId) return;
      stageCat.classList.remove("is-dragging");
      cat.dragPointerId = null;

      if (!cat.dragMoved) {
        catPhase = "falling";
        cat.vy = -195;
        cat.vx = 0;
        cat.petTimer = 1.1;
        spawnStorySparks(cat.x, cat.y - 54, 4, "purr");
      } else {
        catPhase = "falling";
        cat.vy = 40;
      }
    }

    stageCat.addEventListener("pointerup", releaseCat);
    stageCat.addEventListener("pointercancel", releaseCat);
  }

  function setupBackgroundAudio() {
    const audio = document.getElementById("bgm-audio");
    const toggleBtn = document.getElementById("audio-toggle");
    if (!audio || !toggleBtn) return;

    if (config.bgmUrl && audio.getAttribute("src") !== config.bgmUrl) {
      audio.src = config.bgmUrl;
    }

    audio.loop = true;
    audio.volume = 0.72;
    audio.muted = false;

    let userMuted = false;
    let unlockBound = false;
    const unlockEvents = ["pointerdown", "keydown", "touchstart", "click", "wheel"];

    function syncAudioUI() {
      const isPlaying = !audio.paused && !audio.muted && !userMuted;
      toggleBtn.classList.toggle("is-playing", isPlaying);
      toggleBtn.classList.toggle("is-muted", userMuted);
      toggleBtn.classList.toggle("is-standby", !isPlaying && !userMuted);
      toggleBtn.setAttribute("aria-pressed", String(userMuted));
      toggleBtn.setAttribute(
        "aria-label",
        userMuted
          ? "Unmute background music"
          : isPlaying
            ? "Mute background music"
            : "Enable background music"
      );
      toggleBtn.title = userMuted
        ? "Muted — click to unmute"
        : isPlaying
          ? "Playing — click to mute"
          : "Click to play / mute";
    }

    function removeUnlockListeners() {
      if (!unlockBound) return;
      unlockBound = false;
      unlockEvents.forEach((evt) => {
        window.removeEventListener(evt, handleFirstGesture, { capture: true });
      });
    }

    function tryPlayAudio() {
      if (userMuted) return;
      audio.muted = false;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            removeUnlockListeners();
            syncAudioUI();
          })
          .catch(() => {
            syncAudioUI();
          });
      } else {
        removeUnlockListeners();
        syncAudioUI();
      }
    }

    function handleFirstGesture(e) {
      if (userMuted) {
        removeUnlockListeners();
        return;
      }
      if (e && toggleBtn.contains(e.target)) return;
      tryPlayAudio();
    }

    function bindUnlockListeners() {
      if (unlockBound) return;
      unlockBound = true;
      unlockEvents.forEach((evt) => {
        window.addEventListener(evt, handleFirstGesture, {
          capture: true,
          passive: true,
        });
      });
    }

    toggleBtn.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
    });

    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const currentlyPlaying = !audio.paused && !audio.muted && !userMuted;
      if (currentlyPlaying) {
        userMuted = true;
        audio.muted = true;
        audio.pause();
        removeUnlockListeners();
        syncAudioUI();
      } else {
        userMuted = false;
        audio.muted = false;
        tryPlayAudio();
      }
    });

    ["play", "pause", "volumechange", "ended"].forEach((evt) => {
      audio.addEventListener(evt, syncAudioUI);
    });

    syncAudioUI();
    bindUnlockListeners();
    tryPlayAudio();
  }

  function init() {
    hydrateIdentity();
    setupPeelableName();
    setupNatureCanvas();
    setupFishAndCatStory();
    setupBackgroundAudio();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
