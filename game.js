(() => {
  "use strict";

  const canvas = document.querySelector("#game");
  const ctx = canvas.getContext("2d");
  const radar = document.querySelector("#radar-canvas");
  const rctx = radar.getContext("2d");
  const ui = {
    score: document.querySelector("#score"),
    health: document.querySelector("#health-bar"),
    healthText: document.querySelector("#health-text"),
    speed: document.querySelector("#speed"),
    altitude: document.querySelector("#altitude"),
    mission: document.querySelector("#mission"),
    start: document.querySelector("#start-screen"),
    over: document.querySelector("#game-over"),
    finalScore: document.querySelector("#final-score"),
    finalKills: document.querySelector("#final-kills"),
    crosshair: document.querySelector("#crosshair")
  };

  const TAU = Math.PI * 2;
  const keys = new Set();
  const pointer = { x: innerWidth * 0.72, y: innerHeight * 0.5, down: false };
  const colors = { ink: "#081720", cream: "#f3eddb", orange: "#ef5b2a", sky: "#82a9b5" };
  let w = innerWidth, h = innerHeight, dpr = 1;
  let playing = false, last = 0, elapsed = 0, score = 0, kills = 0, shake = 0, nextEnemy = 0;
  let audio;
  let player, bullets, enemies, enemyBullets, particles, clouds, pickups;

  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const angleDelta = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));

  function resize() {
    w = innerWidth; h = innerHeight; dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = w * dpr; canvas.height = h * dpr;
    radar.width = 100 * dpr; radar.height = 100 * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    rctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function reset() {
    score = 0; kills = 0; elapsed = 0; shake = 0; nextEnemy = 1;
    player = {
      x: w * 0.5, y: h * 0.58, vx: 0, vy: 0, angle: -Math.PI / 2,
      radius: 18, health: 100, fireWait: 0, invuln: 0, altitude: 1200, boost: 100
    };
    bullets = []; enemies = []; enemyBullets = []; particles = []; pickups = [];
    clouds = Array.from({ length: 18 }, () => ({
      x: rand(-100, w + 100), y: rand(-100, h + 100), r: rand(28, 85),
      layer: Math.random(), alpha: rand(0.05, 0.2)
    }));
    for (let i = 0; i < 3; i++) spawnEnemy(true);
    updateHud();
  }

  function startGame() {
    initAudio();
    reset();
    playing = true;
    ui.start.classList.remove("visible");
    ui.over.classList.remove("visible");
  }

  function initAudio() {
    if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === "suspended") audio.resume();
  }

  function tone(freq, duration, type = "sawtooth", volume = 0.035, slide = 0) {
    if (!audio) return;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, audio.currentTime);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, freq + slide), audio.currentTime + duration);
    gain.gain.setValueAtTime(volume, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + duration);
    osc.connect(gain).connect(audio.destination);
    osc.start(); osc.stop(audio.currentTime + duration);
  }

  function fire() {
    if (player.fireWait > 0) return;
    const a = Math.atan2(pointer.y - player.y, pointer.x - player.x);
    player.angle += angleDelta(player.angle, a) * 0.18;
    const spread = rand(-0.025, 0.025);
    bullets.push({
      x: player.x + Math.cos(a) * 28, y: player.y + Math.sin(a) * 28,
      vx: Math.cos(a + spread) * 820 + player.vx, vy: Math.sin(a + spread) * 820 + player.vy,
      life: 1.1, radius: 3
    });
    player.fireWait = 0.09;
    player.vx -= Math.cos(a) * 7; player.vy -= Math.sin(a) * 7;
    for (let i = 0; i < 4; i++) particles.push({
      x: player.x + Math.cos(a) * 28, y: player.y + Math.sin(a) * 28,
      vx: Math.cos(a) * rand(40, 100) + rand(-45, 45),
      vy: Math.sin(a) * rand(40, 100) + rand(-45, 45),
      life: rand(0.08, 0.18), max: 0.18, size: rand(3, 7), color: "#ffd27d"
    });
    tone(150, 0.055, "square", 0.022, -65);
  }

  function spawnEnemy(initial = false) {
    const side = Math.floor(rand(0, 4));
    let x, y;
    if (side === 0) { x = -70; y = rand(60, h - 60); }
    if (side === 1) { x = w + 70; y = rand(60, h - 60); }
    if (side === 2) { x = rand(60, w - 60); y = -70; }
    if (side === 3) { x = rand(60, w - 60); y = h + 70; }
    if (initial) { x = rand(80, w - 80); y = rand(100, h * 0.42); }
    const elite = elapsed > 45 && Math.random() < 0.25;
    enemies.push({
      x, y, vx: 0, vy: 0, angle: Math.atan2(player.y - y, player.x - x),
      radius: elite ? 24 : 19, health: elite ? 4 : 2, maxHealth: elite ? 4 : 2,
      speed: elite ? rand(115, 145) : rand(80, 125),
      fireWait: rand(0.8, 2.2), turn: elite ? 2.1 : 1.35, elite, hit: 0
    });
  }

  function explode(x, y, big = false) {
    const count = big ? 38 : 18;
    for (let i = 0; i < count; i++) {
      const a = rand(0, TAU), s = rand(25, big ? 260 : 150);
      particles.push({
        x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s,
        life: rand(0.3, big ? 1.2 : 0.7), max: 1.2, size: rand(2, big ? 11 : 7),
        color: Math.random() < 0.35 ? colors.ink : (Math.random() < 0.55 ? colors.orange : "#ffd27d")
      });
    }
    shake = big ? 12 : 6;
    tone(big ? 68 : 95, big ? 0.45 : 0.22, "sawtooth", big ? 0.08 : 0.045, -45);
  }

  function damage(amount) {
    if (player.invuln > 0) return;
    player.health -= amount; player.invuln = 0.65; shake = 10;
    explode(player.x, player.y, false);
    if (player.health <= 0) {
      player.health = 0;
      playing = false;
      explode(player.x, player.y, true);
      ui.finalScore.textContent = String(Math.floor(score)).padStart(6, "0");
      ui.finalKills.textContent = kills;
      setTimeout(() => ui.over.classList.add("visible"), 450);
    }
    updateHud();
  }

  function update(dt) {
    if (!playing) {
      updateClouds(dt * 0.25);
      updateParticles(dt);
      return;
    }
    elapsed += dt;
    player.fireWait -= dt; player.invuln -= dt;

    let ix = 0, iy = 0;
    if (keys.has("KeyA") || keys.has("ArrowLeft")) ix--;
    if (keys.has("KeyD") || keys.has("ArrowRight")) ix++;
    if (keys.has("KeyW") || keys.has("ArrowUp")) iy--;
    if (keys.has("KeyS") || keys.has("ArrowDown")) iy++;
    const boost = (keys.has("ShiftLeft") || keys.has("ShiftRight")) && player.boost > 0;
    const accel = boost ? 510 : 320;
    if (boost && (ix || iy)) player.boost -= dt * 24; else player.boost = Math.min(100, player.boost + dt * 9);
    if (ix || iy) {
      const l = Math.hypot(ix, iy);
      player.vx += ix / l * accel * dt; player.vy += iy / l * accel * dt;
    }
    const drag = Math.pow(0.14, dt);
    player.vx *= drag; player.vy *= drag;
    const maxSpeed = boost ? 380 : 245;
    const speed = Math.hypot(player.vx, player.vy);
    if (speed > maxSpeed) { player.vx *= maxSpeed / speed; player.vy *= maxSpeed / speed; }
    player.x = clamp(player.x + player.vx * dt, 34, w - 34);
    player.y = clamp(player.y + player.vy * dt, 72, h - 36);
    const aim = Math.atan2(pointer.y - player.y, pointer.x - player.x);
    player.angle += angleDelta(player.angle, aim) * Math.min(1, dt * 8);
    player.altitude = clamp(player.altitude - iy * dt * 280 + Math.sin(elapsed * 0.7) * dt * 15, 350, 4200);
    if (pointer.down || keys.has("Space")) fire();

    updateClouds(dt);
    updateProjectiles(dt);
    updateEnemies(dt);
    updateParticles(dt);
    updatePickups(dt);

    nextEnemy -= dt;
    const cap = Math.min(12, 4 + Math.floor(elapsed / 16));
    if (nextEnemy <= 0 && enemies.length < cap) {
      spawnEnemy();
      nextEnemy = Math.max(0.55, 2.1 - elapsed * 0.015);
    }
    score += dt * 8;
    updateHud();
  }

  function updateClouds(dt) {
    for (const c of clouds) {
      c.x -= (10 + (player?.vx || 0) * c.layer * 0.08) * dt;
      c.y -= (8 + (player?.vy || 0) * c.layer * 0.08) * dt;
      if (c.x < -c.r * 2) c.x = w + c.r * 2;
      if (c.y < -c.r * 2) c.y = h + c.r * 2;
    }
  }

  function updateProjectiles(dt) {
    for (const b of bullets) { b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt; }
    for (const b of enemyBullets) { b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt; }
    for (const b of bullets) {
      if (b.life <= 0) continue;
      for (const e of enemies) {
        if (e.health > 0 && dist(b, e) < e.radius + b.radius) {
          b.life = 0; e.health--; e.hit = 0.12; score += 35;
          explode(b.x, b.y, false);
          if (e.health <= 0) {
            score += e.elite ? 1200 : 500; kills++;
            explode(e.x, e.y, true);
            if (Math.random() < 0.13) pickups.push({ x: e.x, y: e.y, radius: 11, life: 8, phase: 0 });
          }
          break;
        }
      }
    }
    for (const b of enemyBullets) {
      if (b.life > 0 && dist(b, player) < player.radius + b.radius) {
        b.life = 0; damage(11);
      }
    }
    bullets = bullets.filter(b => b.life > 0 && b.x > -80 && b.x < w + 80 && b.y > -80 && b.y < h + 80);
    enemyBullets = enemyBullets.filter(b => b.life > 0 && b.x > -80 && b.x < w + 80 && b.y > -80 && b.y < h + 80);
  }

  function updateEnemies(dt) {
    for (const e of enemies) {
      if (e.health <= 0) continue;
      e.hit -= dt; e.fireWait -= dt;
      const toPlayer = Math.atan2(player.y - e.y, player.x - e.x);
      const desired = dist(e, player) < 135 ? toPlayer + Math.PI * 0.7 : toPlayer;
      e.angle += clamp(angleDelta(e.angle, desired), -e.turn * dt, e.turn * dt);
      e.vx = Math.cos(e.angle) * e.speed; e.vy = Math.sin(e.angle) * e.speed;
      e.x += e.vx * dt; e.y += e.vy * dt;
      if (dist(e, player) < e.radius + player.radius) {
        e.health = 0; damage(20); explode(e.x, e.y, true);
      }
      if (e.fireWait <= 0 && dist(e, player) < 510) {
        const lead = Math.atan2(player.y + player.vy * 0.3 - e.y, player.x + player.vx * 0.3 - e.x);
        enemyBullets.push({
          x: e.x + Math.cos(lead) * 22, y: e.y + Math.sin(lead) * 22,
          vx: Math.cos(lead) * (e.elite ? 330 : 275), vy: Math.sin(lead) * (e.elite ? 330 : 275),
          life: 2.4, radius: 4
        });
        e.fireWait = e.elite ? rand(0.75, 1.2) : rand(1.3, 2.2);
      }
    }
    enemies = enemies.filter(e => e.health > 0);
  }

  function updateParticles(dt) {
    for (const p of particles) {
      p.x += p.vx * dt; p.y += p.vy * dt;
      p.vx *= Math.pow(0.05, dt); p.vy *= Math.pow(0.05, dt);
      p.life -= dt;
    }
    particles = particles.filter(p => p.life > 0);
  }

  function updatePickups(dt) {
    for (const p of pickups) {
      p.life -= dt; p.phase += dt * 4;
      if (dist(p, player) < p.radius + player.radius) {
        p.life = 0; player.health = Math.min(100, player.health + 25); score += 150;
        tone(520, 0.18, "sine", 0.04, 400);
      }
    }
    pickups = pickups.filter(p => p.life > 0);
  }

  function updateHud() {
    ui.score.textContent = String(Math.floor(score)).padStart(6, "0");
    ui.health.style.transform = `scaleX(${player.health / 100})`;
    ui.health.style.background = player.health < 30 ? colors.orange : colors.cream;
    ui.healthText.textContent = Math.ceil(player.health);
    ui.speed.textContent = Math.round(210 + Math.hypot(player.vx, player.vy) * 0.72);
    ui.altitude.textContent = Math.round(player.altitude).toLocaleString();
    ui.mission.textContent = elapsed > 60 ? "SURVIVE THE ACE WAVE" : elapsed > 25 ? "BREAK THEIR FORMATION" : "CLEAR THE SKIES";
  }

  function draw() {
    ctx.save();
    if (shake > 0) {
      ctx.translate(rand(-shake, shake), rand(-shake, shake));
      shake *= 0.86;
    }
    drawWorld();
    for (const p of pickups) drawPickup(p);
    for (const b of bullets) drawBullet(b, true);
    for (const b of enemyBullets) drawBullet(b, false);
    for (const e of enemies) drawPlane(e, true);
    if (player && (player.invuln <= 0 || Math.floor(player.invuln * 16) % 2)) drawPlane(player, false);
    drawParticles();
    ctx.restore();
    drawRadar();
  }

  function drawWorld() {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#668f9e"); g.addColorStop(0.52, colors.sky); g.addColorStop(1, "#c5b68e");
    ctx.fillStyle = g; ctx.fillRect(-30, -30, w + 60, h + 60);
    ctx.globalAlpha = 0.13; ctx.strokeStyle = colors.cream; ctx.lineWidth = 1;
    const offX = ((player?.x || 0) * -0.12 + elapsed * 8) % 90;
    const offY = ((player?.y || 0) * -0.12 + elapsed * 5) % 90;
    for (let x = offX - 90; x < w + 90; x += 90) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x - h * 0.35, h); ctx.stroke();
    }
    for (let y = offY - 90; y < h + 90; y += 90) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y + w * 0.035); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    for (const c of clouds) drawCloud(c);
    const vignette = ctx.createRadialGradient(w / 2, h / 2, h * 0.18, w / 2, h / 2, Math.max(w, h) * 0.72);
    vignette.addColorStop(0, "rgba(8,23,32,0)");
    vignette.addColorStop(1, "rgba(8,23,32,0.38)");
    ctx.fillStyle = vignette; ctx.fillRect(0, 0, w, h);
  }

  function drawCloud(c) {
    ctx.save(); ctx.translate(c.x, c.y); ctx.globalAlpha = c.alpha;
    ctx.fillStyle = c.layer > 0.55 ? colors.cream : colors.ink;
    ctx.beginPath();
    ctx.ellipse(0, 0, c.r * 1.65, c.r * 0.55, -0.12, 0, TAU);
    ctx.ellipse(-c.r * 0.55, -c.r * 0.12, c.r * 0.62, c.r * 0.5, 0, 0, TAU);
    ctx.ellipse(c.r * 0.25, -c.r * 0.26, c.r * 0.75, c.r * 0.62, 0, 0, TAU);
    ctx.fill(); ctx.restore();
  }

  function drawPlane(p, enemy) {
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle + Math.PI / 2);
    const bank = clamp((p.vx || 0) / 300, -0.5, 0.5);
    ctx.scale(1 - Math.abs(bank) * 0.28, 1);
    ctx.shadowColor = "rgba(8,23,32,.42)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 8;
    ctx.fillStyle = enemy ? (p.hit > 0 ? colors.cream : colors.orange) : colors.cream;
    ctx.strokeStyle = colors.ink; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -29); ctx.lineTo(7, -8); ctx.lineTo(27, 7); ctx.lineTo(26, 12);
    ctx.lineTo(7, 7); ctx.lineTo(5, 22); ctx.lineTo(12, 27); ctx.lineTo(11, 31);
    ctx.lineTo(0, 27); ctx.lineTo(-11, 31); ctx.lineTo(-12, 27); ctx.lineTo(-5, 22);
    ctx.lineTo(-7, 7); ctx.lineTo(-26, 12); ctx.lineTo(-27, 7); ctx.lineTo(-7, -8);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.shadowColor = "transparent";
    ctx.fillStyle = colors.ink;
    ctx.beginPath(); ctx.ellipse(0, -9, 3.5, 8, 0, 0, TAU); ctx.fill();
    if (enemy && p.elite) {
      ctx.fillStyle = colors.cream; ctx.fillRect(-18, 8, 36, 3);
    }
    if (!enemy) {
      ctx.fillStyle = colors.orange; ctx.fillRect(-2, 5, 4, 18);
      const flame = 7 + Math.sin(elapsed * 38) * 3;
      ctx.fillStyle = "#ffd27d"; ctx.beginPath(); ctx.moveTo(-3, 29); ctx.lineTo(0, 29 + flame); ctx.lineTo(3, 29); ctx.fill();
    }
    ctx.restore();
  }

  function drawBullet(b, friendly) {
    ctx.save(); ctx.strokeStyle = friendly ? "#fff3a5" : colors.orange;
    ctx.lineWidth = friendly ? 2.5 : 3.5; ctx.lineCap = "round";
    const l = friendly ? 18 : 11, a = Math.atan2(b.vy, b.vx);
    ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x - Math.cos(a) * l, b.y - Math.sin(a) * l); ctx.stroke();
    ctx.restore();
  }

  function drawParticles() {
    for (const p of particles) {
      ctx.globalAlpha = clamp(p.life / Math.min(p.max, 0.5), 0, 1);
      ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * (0.35 + p.life / p.max), 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawPickup(p) {
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.phase); ctx.strokeStyle = colors.cream; ctx.lineWidth = 2;
    ctx.strokeRect(-8, -8, 16, 16); ctx.fillStyle = colors.orange;
    ctx.fillRect(-2, -6, 4, 12); ctx.fillRect(-6, -2, 12, 4); ctx.restore();
  }

  function drawRadar() {
    rctx.clearRect(0, 0, 100, 100);
    if (!player) return;
    rctx.fillStyle = colors.cream; rctx.beginPath(); rctx.arc(50, 50, 2.5, 0, TAU); rctx.fill();
    rctx.fillStyle = colors.orange;
    for (const e of enemies) {
      const dx = clamp((e.x - player.x) / w * 42, -42, 42);
      const dy = clamp((e.y - player.y) / h * 42, -42, 42);
      rctx.beginPath(); rctx.arc(50 + dx, 50 + dy, e.elite ? 3 : 2, 0, TAU); rctx.fill();
    }
    rctx.strokeStyle = "rgba(243,237,219,.22)";
    rctx.beginPath(); rctx.moveTo(50, 50); rctx.lineTo(50 + Math.cos(elapsed * 1.8) * 44, 50 + Math.sin(elapsed * 1.8) * 44); rctx.stroke();
  }

  function loop(t) {
    const dt = Math.min(0.033, (t - last) / 1000 || 0); last = t;
    update(dt); draw(); requestAnimationFrame(loop);
  }

  addEventListener("resize", resize);
  addEventListener("keydown", e => {
    keys.add(e.code);
    if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) e.preventDefault();
    if (e.code === "Enter" && !playing) startGame();
  });
  addEventListener("keyup", e => keys.delete(e.code));
  addEventListener("mousemove", e => {
    pointer.x = e.clientX; pointer.y = e.clientY;
    ui.crosshair.style.left = `${e.clientX}px`; ui.crosshair.style.top = `${e.clientY}px`;
  });
  addEventListener("mousedown", () => { pointer.down = true; ui.crosshair.classList.add("firing"); });
  addEventListener("mouseup", () => { pointer.down = false; ui.crosshair.classList.remove("firing"); });
  addEventListener("blur", () => { pointer.down = false; keys.clear(); });
  document.querySelector("#start-button").addEventListener("click", startGame);
  document.querySelector("#restart-button").addEventListener("click", startGame);

  resize(); reset(); requestAnimationFrame(loop);
})();
