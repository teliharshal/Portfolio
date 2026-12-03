import { useEffect, useRef, useState } from "react";

const CODE = [
  [["@RestController", "#86b4ff"]],
  [["class ", "#e8b95a"], ["OrderApi {", "#e9ecf3"]],
  [["  @GetMapping", "#86b4ff"], ['("/orders")', "#9ad1a7"]],
  [["  List<Order> ", "#e9ecf3"], ["list", "#e8b95a"], ["() {", "#e9ecf3"]],
  [["    return ", "#e8b95a"], ["repo.findAll();", "#e9ecf3"]],
  [["  }", "#e9ecf3"]],
  [["}", "#e9ecf3"]],
];

function Hero() {
  const stageRef = useRef(null);
  const [noGl, setNoGl] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let rafId = 0;
    let renderer = null;
    let resizeObs = null;
    let cleanupListeners = null;

    const initScene = () => {
      const THREE = window.THREE;
      if (!THREE) return false;

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        setNoGl(true);
        return true;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputEncoding = THREE.sRGBEncoding;
      stage.innerHTML = "";
      stage.appendChild(renderer.domElement);

      const S = new THREE.Scene();
      const C = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
      const W = new THREE.Group();
      S.add(W);
      S.add(new THREE.HemisphereLight(0xffffff, 0xaebbd2, 0.95));
      const L1 = new THREE.DirectionalLight(0xffffff, 0.85);
      L1.position.set(4, 7, 9);
      S.add(L1);
      const L2 = new THREE.DirectionalLight(0xffd9a8, 0.35);
      L2.position.set(-7, -3, 5);
      S.add(L2);

      const AMB = 0xf2b441;
      const TEAL = 0x2fb4ad;
      const BLUE = 0x3a6ed8;
      const CORAL = 0xf07a4d;
      const INK = 0x2b3040;
      const SKY = 0x8cc4f4;
      const SILV = 0xc9cfdb;
      const MONO = 'ui-monospace,Menlo,Consolas,"Courier New",monospace';

      const M = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.45, metalness: 0.08 });
      const mesh = (g, c) => new THREE.Mesh(g, M(c));
      const cv = (w, h) => {
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        return c;
      };
      const tex = (c, w, h) => {
        const t = new THREE.CanvasTexture(c);
        t.encoding = THREE.sRGBEncoding;
        t.anisotropy = 4;
        t.repeat.set(1 / w, 1 / h);
        t.offset.set(0.5, 0.5);
        return t;
      };
      const rr = (x, a, b, w, h, r) => {
        x.beginPath();
        x.moveTo(a + r, b);
        x.arcTo(a + w, b, a + w, b + h, r);
        x.arcTo(a + w, b + h, a, b + h, r);
        x.arcTo(a, b + h, a, b, r);
        x.arcTo(a, b, a + w, b, r);
        x.closePath();
      };
      const shape = (w, h, r) => {
        const s = new THREE.Shape();
        const x = -w / 2;
        const y = -h / 2;
        s.moveTo(x + r, y);
        s.lineTo(x + w - r, y);
        s.quadraticCurveTo(x + w, y, x + w, y + r);
        s.lineTo(x + w, y + h - r);
        s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        s.lineTo(x + r, y + h);
        s.quadraticCurveTo(x, y + h, x, y + h - r);
        s.lineTo(x, y + r);
        s.quadraticCurveTo(x, y, x + r, y);
        return s;
      };
      const slab = (w, h, r, d, texture, side) => {
        const g = new THREE.ExtrudeGeometry(shape(w, h, r), {
          depth: d,
          bevelEnabled: true,
          bevelThickness: 0.04,
          bevelSize: 0.04,
          bevelSegments: 3,
          curveSegments: 10,
        });
        g.translate(0, 0, -d / 2);
        return new THREE.Mesh(g, [new THREE.MeshBasicMaterial({ map: texture }), M(side)]);
      };

      const items = [];
      const ticks = [];
      const add = (g, x, y, o) => {
        g.position.set(x, y, 0);
        g.userData = Object.assign(
          {
            bx: x,
            by: y,
            ph: Math.random() * 6.28,
            amp: 0.2,
            sp: 0.8,
            rx: 0.25,
            ry: 0.4,
            rz: 0,
            d: 0.5,
            s: 1,
            sway: false,
            r0x: g.rotation.x,
            r0y: g.rotation.y,
            delay: items.length * 0.08,
          },
          o || {}
        );
        W.add(g);
        items.push(g);
        return g;
      };

      // Laptop with live Java code
      let TOT = 0;
      CODE.forEach((l) => l.forEach((s) => (TOT += s[0].length)));
      const TT = TOT * 0.05;
      const scv = cv(704, 448);
      const sx = scv.getContext("2d");
      const sT = tex(scv, 4.4, 2.8);
      let sKey = "";

      const drawScreen = (t, done) => {
        const p = done ? 999 : t % (TT + 4.5);
        const n = done ? TOT : Math.min(TOT, Math.floor(p / 0.05));
        const ok = done || p > TT + 0.5;
        const cur = Math.floor(t * 2.4) % 2 === 0 && !done;
        const key = `${n}|${ok}|${cur}`;
        if (key === sKey) return;
        sKey = key;

        sx.fillStyle = "#07090f";
        sx.fillRect(0, 0, 704, 448);
        sx.save();
        rr(sx, 26, 26, 652, 396, 14);
        sx.clip();
        sx.fillStyle = "#0f1424";
        sx.fillRect(0, 0, 704, 448);
        sx.fillStyle = "#19213a";
        sx.fillRect(26, 26, 652, 44);
        ["#f07a4d", "#f2b441", "#6be0a0"].forEach((c, i) => {
          sx.fillStyle = c;
          sx.beginPath();
          sx.arc(52 + i * 22, 48, 6, 0, 6.3);
          sx.fill();
        });
        sx.font = `500 15px ${MONO}`;
        sx.fillStyle = "#7d89a8";
        sx.fillText("OrderApi.java", 130, 53);
        sx.font = `600 21px ${MONO}`;
        const cw = sx.measureText("M").width;
        let rem = n;
        let lx = 88;
        let ly = 118;
        CODE.forEach((line, li) => {
          const y = 118 + li * 40;
          sx.fillStyle = "#46506c";
          sx.fillText(String(li + 1), 42, y);
          if (rem <= 0) return;
          let x = 88;
          line.forEach((sg) => {
            if (rem <= 0) return;
            const k = Math.min(sg[0].length, rem);
            sx.fillStyle = sg[1];
            sx.fillText(sg[0].slice(0, k), x, y);
            x += cw * k;
            rem -= k;
          });
          lx = x;
          ly = y;
        });
        if (cur && !ok) {
          sx.fillStyle = "#e9ecf3";
          sx.fillRect(lx + 1, ly - 18, 10, 25);
        }
        if (ok) {
          sx.strokeStyle = "#6be0a0";
          sx.lineWidth = 3;
          sx.beginPath();
          sx.moveTo(48, 392);
          sx.lineTo(55, 399);
          sx.lineTo(68, 384);
          sx.stroke();
          sx.fillStyle = "#6be0a0";
          sx.font = `600 19px ${MONO}`;
          sx.fillText("BUILD SUCCESS", 86, 398);
        }
        sx.restore();
        sT.needsUpdate = true;
      };

      const kv = cv(704, 480);
      const kx = kv.getContext("2d");
      kx.fillStyle = "#cfd5e1";
      kx.fillRect(0, 0, 704, 480);
      for (let r = 0; r < 5; r++) {
        if (r < 4) {
          for (let k = 0; k < 14; k++) {
            kx.fillStyle = "#aab2c2";
            rr(kx, 40 + k * 44, 44 + r * 52 + 3, 38, 42, 7);
            kx.fill();
            kx.fillStyle = "#f4f6fa";
            rr(kx, 40 + k * 44, 44 + r * 52, 38, 42, 7);
            kx.fill();
          }
        } else {
          kx.fillStyle = "#aab2c2";
          rr(kx, 200, 44 + r * 52 + 3, 300, 42, 7);
          kx.fill();
          kx.fillStyle = "#f4f6fa";
          rr(kx, 200, 44 + r * 52, 300, 42, 7);
          kx.fill();
        }
      }
      kx.fillStyle = "#bfc7d6";
      rr(kx, 252, 330, 200, 110, 12);
      kx.fill();
      kx.strokeStyle = "#aab2c2";
      kx.lineWidth = 2;
      kx.stroke();

      const lap = new THREE.Group();
      const base = slab(4.4, 3.0, 0.2, 0.16, tex(kv, 4.4, 3.0), SILV);
      base.rotation.x = -Math.PI / 2;
      lap.add(base);
      const lid = new THREE.Group();
      lid.position.set(0, 0.1, -1.5);
      lid.rotation.x = -0.2;
      lap.add(lid);
      const scr = slab(4.4, 2.8, 0.2, 0.12, sT, SILV);
      scr.position.y = 1.45;
      lid.add(scr);
      lap.rotation.set(0.28, -0.45, 0);
      add(lap, 0, -0.5, { sway: true, amp: 0.14, d: 0.35, s: 1.15 });
      ticks.push(drawScreen);

      // Git graph
      const P = { A: [-1.5, -0.1], B: [-0.5, -0.1], C: [0.5, -0.1], D: [1.5, -0.1], E: [0, 0.8], F: [1, 0.8] };
      const v3 = (k) => new THREE.Vector3(P[k][0], P[k][1], 0);
      const git = new THREE.Group();
      const Y = new THREE.Vector3(0, 1, 0);
      const link = (a, b, col) => {
        const d = new THREE.Vector3().subVectors(b, a);
        const m = mesh(new THREE.CylinderGeometry(0.05, 0.05, d.length(), 8), col);
        m.position.copy(a).add(b).multiplyScalar(0.5);
        m.quaternion.setFromUnitVectors(Y, d.normalize());
        git.add(m);
      };
      [["A", "B", TEAL], ["B", "C", TEAL], ["C", "D", TEAL], ["B", "E", CORAL], ["E", "F", CORAL], ["F", "D", CORAL]].forEach((l) =>
        link(v3(l[0]), v3(l[1]), l[2])
      );
      Object.keys(P).forEach((k) => {
        const n = mesh(new THREE.SphereGeometry(0.17, 20, 20), "EF".indexOf(k) > -1 ? CORAL : TEAL);
        n.position.copy(v3(k));
        git.add(n);
      });
      const pkt = mesh(new THREE.SphereGeometry(0.22, 20, 20), AMB);
      pkt.add(new THREE.Mesh(new THREE.SphereGeometry(0.38, 16, 16), new THREE.MeshBasicMaterial({ color: AMB, transparent: true, opacity: 0.25, depthWrite: false })));
      git.add(pkt);
      const path = ["A", "B", "E", "F", "D"].map(v3);
      const seg = [];
      let total = 0;
      for (let q = 0; q < path.length - 1; q++) {
        const L = path[q].distanceTo(path[q + 1]);
        seg.push(L);
        total += L;
      }
      ticks.push((t, done) => {
        let u = done ? 0 : ((t * 0.22) % 1) * total;
        let i = 0;
        while (i < seg.length - 1 && u > seg[i]) {
          u -= seg[i];
          i++;
        }
        pkt.position.lerpVectors(path[i], path[i + 1], Math.min(1, u / seg[i]));
      });
      git.rotation.set(0.1, -0.3, 0);
      add(git, 3.1, 2.8, { sway: true, amp: 0.2, d: 0.8, s: 1 });

      // Pipeline panel
      const pcv = cv(360, 240);
      const px = pcv.getContext("2d");
      const pT = tex(pcv, 2.4, 1.6);
      let pKey = "";
      const drawCI = (t, done) => {
        const p = t % 6;
        const c = done ? 3 : Math.min(3, Math.floor(p / 1.2));
        const spin = done || c >= 3 ? 0 : Math.floor(t * 14);
        const key = `${c}|${spin}`;
        if (key === pKey) return;
        pKey = key;
        px.fillStyle = "#151b2e";
        px.fillRect(0, 0, 360, 240);
        px.fillStyle = "#e9ecf3";
        px.font = "600 24px Geist,system-ui,sans-serif";
        px.fillText("Pipeline", 30, 52);
        ["Build", "Test", "Deploy"].forEach((n, i) => {
          const y = 104 + i * 50;
          px.lineWidth = 4;
          if (i < c) {
            px.fillStyle = "#6be0a0";
            px.beginPath();
            px.arc(48, y, 15, 0, 6.3);
            px.fill();
            px.strokeStyle = "#0b1a12";
            px.lineWidth = 3.5;
            px.beginPath();
            px.moveTo(41, y);
            px.lineTo(46, y + 6);
            px.lineTo(56, y - 6);
            px.stroke();
          } else if (i === c) {
            px.strokeStyle = "#2b3550";
            px.beginPath();
            px.arc(48, y, 14, 0, 6.3);
            px.stroke();
            px.strokeStyle = "#f2b441";
            px.beginPath();
            px.arc(48, y, 14, spin * 0.45, spin * 0.45 + 1.6);
            px.stroke();
          } else {
            px.strokeStyle = "#2b3550";
            px.beginPath();
            px.arc(48, y, 14, 0, 6.3);
            px.stroke();
          }
          px.fillStyle = i <= c ? "#e9ecf3" : "#6a7592";
          px.font = "500 21px Geist,system-ui,sans-serif";
          px.fillText(n, 84, y + 7);
        });
        pT.needsUpdate = true;
      };
      ticks.push(drawCI);
      const ci = slab(2.4, 1.6, 0.22, 0.14, pT, INK);
      ci.rotation.set(-0.05, -0.3, 0.03);
      add(ci, 3.6, -2.5, { sway: true, amp: 0.2, d: 0.9 });

      // Code symbol tiles
      const glyph = (txt, col, w) => {
        const c = cv(256, 256);
        const x = c.getContext("2d");
        x.fillStyle = `#${(`000000${col.toString(16)}`).slice(-6)}`;
        x.fillRect(0, 0, 256, 256);
        x.fillStyle = "#fff";
        x.font = `700 ${txt.length > 2 ? 96 : 120}px ${MONO}`;
        x.textAlign = "center";
        x.textBaseline = "middle";
        x.fillText(txt, 128, 138);
        const t = slab(w, w, 0.2, 0.2, tex(c, w, w), col);
        t.rotation.set(-0.05, 0.3, 0.05);
        return t;
      };
      add(glyph("{ }", AMB, 1.25), -3.6, 2.4, { sway: true, amp: 0.25, d: 1 });
      add(glyph("</>", TEAL, 1.1), -3.9, -0.5, { sway: true, amp: 0.22, d: 1.1 });
      add(glyph(";", CORAL, 0.85), -1.2, 3.5, { sway: true, amp: 0.25, d: 1.2 });

      // Gear
      const gear = new THREE.Group();
      const gi = new THREE.Group();
      gi.add(mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.34, 40), BLUE));
      for (let i = 0; i < 10; i++) {
        const tt = mesh(new THREE.BoxGeometry(0.34, 0.34, 0.32), BLUE);
        const a = (i / 10) * Math.PI * 2;
        tt.position.set(Math.cos(a), 0, Math.sin(a));
        tt.rotation.y = -a;
        gi.add(tt);
      }
      gi.add(mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.4, 24), INK));
      gi.rotation.x = Math.PI / 2;
      gear.add(gi);
      add(gear, -3.0, -3.0, { rz: 0.6, rx: 0, ry: 0, amp: 0.15, d: 0.7, s: 0.9 });

      // Drifting accents
      [
        [new THREE.IcosahedronGeometry(0.2, 0), TEAL, -2.1, 0.9],
        [new THREE.OctahedronGeometry(0.25, 0), CORAL, 1.9, 3.2],
        [new THREE.TorusGeometry(0.24, 0.07, 12, 24), AMB, -1.4, -3.4],
        [new THREE.IcosahedronGeometry(0.16, 0), BLUE, 2.4, 0.9],
        [new THREE.TorusGeometry(0.2, 0.06, 12, 24), SKY, 4.6, 0.3],
        [new THREE.OctahedronGeometry(0.18, 0), AMB, 1.0, -3.6],
      ].forEach((a) =>
        add(mesh(a[0], a[1]), a[2], a[3], {
          amp: 0.3,
          sp: 0.6 + Math.random() * 0.6,
          rx: 0.3 + Math.random() * 0.5,
          ry: 0.4 + Math.random() * 0.5,
          d: 1.2,
        })
      );

      const fit = () => {
        const w = stage.clientWidth;
        const h = stage.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h);
        C.aspect = w / h;
        C.position.set(0, 0, Math.max(13.4, 16.2 / C.aspect));
        C.lookAt(0, 0, 0);
        C.updateProjectionMatrix();
      };

      let mx = 0;
      let my = 0;
      let tx = 0;
      let ty = 0;
      const t0 = performance.now();
      let last = t0;
      const onPointerMove = (e) => {
        tx = e.clientX / window.innerWidth - 0.5;
        ty = e.clientY / window.innerHeight - 0.5;
      };
      window.addEventListener("pointermove", onPointerMove);

      const clamp = (v) => Math.min(1, Math.max(0, v));
      const back = (x) => {
        const c1 = 1.4;
        const c3 = c1 + 1;
        return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
      };

      const frame = (now) => {
        const t = (now - t0) / 1000;
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        mx += (tx - mx) * 0.06;
        my += (ty - my) * 0.06;
        W.rotation.y = reduce ? 0 : mx * 0.3;
        W.rotation.x = reduce ? 0 : my * 0.12;
        ticks.forEach((f) => f(t, reduce));
        items.forEach((g) => {
          const u = g.userData;
          const k = reduce ? 1 : back(clamp((t - 0.15 - u.delay) / 0.95));
          g.scale.setScalar(Math.max(0.0001, u.s * k));
          if (reduce) {
            g.position.set(u.bx, u.by, 0);
          } else {
            g.position.set(
              u.bx + Math.sin(t * 0.35 + u.ph) * 0.12 - mx * u.d * 0.5,
              u.by + Math.sin(t * u.sp + u.ph) * u.amp - my * u.d * 0.3,
              0
            );
            if (u.sway) {
              g.rotation.y = u.r0y + Math.sin(t * 0.6 + u.ph) * 0.3;
              g.rotation.x = u.r0x + Math.sin(t * 0.5 + u.ph) * 0.06;
            } else {
              g.rotation.x += u.rx * dt;
              g.rotation.y += u.ry * dt;
              g.rotation.z += u.rz * dt;
            }
          }
        });
        renderer.render(S, C);
        if (!reduce) rafId = requestAnimationFrame(frame);
      };

      fit();
      if ("ResizeObserver" in window) {
        resizeObs = new ResizeObserver(() => {
          fit();
          if (reduce) frame(performance.now());
        });
        resizeObs.observe(stage);
      } else {
        window.addEventListener("resize", fit);
      }
      rafId = requestAnimationFrame(frame);

      cleanupListeners = () => {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("resize", fit);
      };
      return true;
    };

    let pollTimer = null;
    if (!initScene()) {
      pollTimer = setInterval(() => {
        if (initScene()) {
          clearInterval(pollTimer);
          pollTimer = null;
        }
      }, 60);
    }

    return () => {
      if (pollTimer) clearInterval(pollTimer);
      if (rafId) cancelAnimationFrame(rafId);
      if (resizeObs) resizeObs.disconnect();
      if (cleanupListeners) cleanupListeners();
      if (renderer) renderer.dispose();
    };
  }, []);

  return (
    <main className="hero" id="top">
      <section className="copy">
        <div>
          <span className="status">
            <i />
            Available for professional opportunities
          </span>
          <h1>
            Hi, I’m Harshal. I build reliable software, from Java backends to
            clean interfaces.
          </h1>
          <div className="cta">
            <a className="pill solid" href="#projects">
              View projects
            </a>
            <a
              className="pill line"
              href="/Harshal_Teli_Resume.pdf"
              download
              target="_blank"
              rel="noreferrer"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 20h16" />
              </svg>
              Resume
            </a>
          </div>
        </div>
        <a className="more" href="#about">
          <span className="circle" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14m0 0l-6-6m6 6l6-6" />
            </svg>
          </span>
          Learn more about Harshal
        </a>
      </section>
      <div
        className={`stage${noGl ? " nogl" : ""}`}
        ref={stageRef}
        role="img"
        aria-label="Animated 3D laptop typing Java code, with a git branch graph, a build pipeline, code symbols and a gear floating around it"
      />
    </main>
  );
}

export default Hero;
