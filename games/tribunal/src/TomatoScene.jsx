// Tomate 3D de verdade (WebGL/three.js): uma esfera com gomos, cabinho e folhas,
// iluminada, que sai de perto da câmera (de quem assiste) e voa em arco, girando,
// até o ponto do card onde vai estourar. A câmera enxerga o palco de 1280x720
// exatamente no plano z = 0, então as coordenadas do palco viram coordenadas 3D.
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { FLIGHT_MS, FlyingTomato } from "./Tomatoes.jsx";

const W = 1280;
const H = 720;
const FOV = 40;
const CAM_Z = H / 2 / Math.tan(((FOV / 2) * Math.PI) / 180); // ~989: plano z=0 = palco inteiro

function makeTomato() {
  const group = new THREE.Group();

  // corpo: esfera achatada com 6 gomos e uma covinha em cima
  const geo = new THREE.SphereGeometry(34, 64, 48);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n = v.clone().normalize();
    const az = Math.atan2(n.z, n.x);
    const side = 1 - n.y * n.y; // 0 nos polos, 1 no equador
    let r = 34 * (1 + 0.035 * Math.cos(az * 6) * side);
    if (n.y > 0.75) r -= (n.y - 0.75) * 40; // covinha onde fica o cabinho
    if (n.y < -0.85) r -= (-n.y - 0.85) * 12;
    v.copy(n).multiplyScalar(r);
    v.y *= 0.82;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  const skin = new THREE.MeshPhysicalMaterial({
    color: 0xd81e12,
    roughness: 0.32,
    clearcoat: 0.8,
    clearcoatRoughness: 0.25,
    sheen: 0.3,
    sheenColor: new THREE.Color(0xff8a6a),
  });
  group.add(new THREE.Mesh(geo, skin));

  // folhinhas (sépalas) em estrela e o cabinho
  const green = new THREE.MeshStandardMaterial({ color: 0x2f9a3a, roughness: 0.6, side: THREE.DoubleSide });
  const leafShape = new THREE.Shape();
  leafShape.moveTo(0, -3);
  leafShape.quadraticCurveTo(7, 6, 0, 22);
  leafShape.quadraticCurveTo(-7, 6, 0, -3);
  const leafGeo = new THREE.ShapeGeometry(leafShape, 8);
  for (let i = 0; i < 6; i++) {
    const leaf = new THREE.Mesh(leafGeo, green);
    leaf.position.y = 24.5;
    leaf.rotation.order = "YXZ";
    leaf.rotation.y = (i / 6) * Math.PI * 2 + 0.3;
    leaf.rotation.x = -Math.PI / 2 + 0.28; // deitada sobre o tomate, um pouco caída
    group.add(leaf);
  }
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 3, 12, 10), new THREE.MeshStandardMaterial({ color: 0x3b7a24, roughness: 0.7 }));
  stem.position.y = 30;
  stem.rotation.z = 0.25;
  group.add(stem);
  return group;
}

const bezier = (a, b, c, t) => a * (1 - t) * (1 - t) + 2 * b * (1 - t) * t + c * t * t;

export default function TomatoScene({ flying, onLand }) {
  const canvasRef = useRef(null);
  const three = useRef(null);
  const landRef = useRef(onLand);
  landRef.current = onLand;
  const [failed, setFailed] = useState(false);

  // cria a cena uma vez
  useEffect(() => {
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, alpha: true, antialias: true });
    } catch {
      setFailed(true); // sem WebGL: usa o tomate desenhado em CSS
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(W, H, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(FOV, W / H, 1, 4000);
    camera.position.set(0, 0, CAM_Z);
    scene.add(new THREE.HemisphereLight(0xfff1e0, 0x3a1a10, 1.4));
    const sun = new THREE.DirectionalLight(0xffffff, 2.6);
    sun.position.set(-300, 500, 900);
    scene.add(sun);
    const rim = new THREE.DirectionalLight(0x9fb8ff, 0.9);
    rim.position.set(400, -200, -300);
    scene.add(rim);
    const template = makeTomato();
    three.current = { renderer, scene, camera, template, live: new Map(), raf: 0 };
    return () => {
      cancelAnimationFrame(three.current?.raf);
      renderer.dispose();
      three.current = null;
    };
  }, []);

  // adiciona os tomates novos e anima enquanto houver algum no ar
  useEffect(() => {
    const t3 = three.current;
    if (!t3) return;
    const now = performance.now();
    for (const t of flying) {
      if (t3.live.has(t.id)) continue;
      const mesh = t3.template.clone();
      t3.scene.add(mesh);
      const axis = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
      t3.live.set(t.id, {
        t,
        mesh,
        axis,
        turns: (1.6 + Math.random() * 1.4) * Math.PI * 2,
        start: now,
        // começa quase colado na câmera, embaixo, e termina no card (z = 0)
        from: new THREE.Vector3((t.sx - W / 2) * 0.12, -70, CAM_Z - 170),
        ctrl: new THREE.Vector3((t.x - W / 2) * 0.55, 230, CAM_Z * 0.45),
        to: new THREE.Vector3(t.x - W / 2, H / 2 - t.y, 20),
      });
    }
    for (const [id, item] of t3.live) {
      if (!flying.some((t) => t.id === id)) {
        t3.scene.remove(item.mesh);
        t3.live.delete(id);
      }
    }
    if (t3.raf || !t3.live.size) return;
    const tick = () => {
      const time = performance.now();
      for (const [id, item] of t3.live) {
        const k = Math.min(1, (time - item.start) / FLIGHT_MS);
        const e = 1 - Math.pow(1 - k, 1.6); // desacelera um pouco no fim
        item.mesh.position.set(
          bezier(item.from.x, item.ctrl.x, item.to.x, e),
          bezier(item.from.y, item.ctrl.y, item.to.y, e),
          bezier(item.from.z, item.ctrl.z, item.to.z, e)
        );
        item.mesh.quaternion.setFromAxisAngle(item.axis, item.turns * e);
        if (k >= 1) {
          t3.scene.remove(item.mesh);
          t3.live.delete(id);
          landRef.current(item.t);
        }
      }
      t3.renderer.render(t3.scene, t3.camera);
      t3.raf = t3.live.size ? requestAnimationFrame(tick) : 0;
    };
    t3.raf = requestAnimationFrame(tick);
  }, [flying]);

  if (failed) return flying.map((t) => <FlyingTomato key={t.id} t={t} onLand={onLand} />);
  return <canvas ref={canvasRef} className="tomato-scene" width={W} height={H} aria-hidden="true" />;
}
