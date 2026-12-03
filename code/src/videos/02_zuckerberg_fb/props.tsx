// Story-specific 3D props for 02_zuckerberg_fb in flat-toon + #241726 ink outline style
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {INK} from '../../engine/chars/charparts';
import {lookToon} from '../../engine/look/look';

export type ScreenMode = 'facemash' | 'shutdown' | 'thefacebook' | 'globe';

function makeScreenTex(mode: ScreenMode, countText: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 320;
  const ctx = c.getContext('2d')!;

  if (mode === 'facemash') {
    ctx.fillStyle = '#fbf3e0';
    ctx.fillRect(0, 0, 512, 320);
    ctx.fillStyle = '#b2391f';
    ctx.fillRect(0, 0, 512, 58);
    ctx.fillStyle = '#fdf9f6';
    ctx.font = 'bold 34px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('FACEMASH', 256, 40);

    // Two portrait cards
    for (const [x, col] of [[70, '#3f9a8c'], [282, '#d0532f']] as const) {
      ctx.fillStyle = col;
      ctx.fillRect(x, 82, 160, 150);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 6;
      ctx.strokeRect(x, 82, 160, 150);
      ctx.fillStyle = '#fdf9f6';
      ctx.beginPath();
      ctx.arc(x + 80, 145, 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = INK;
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText(countText, 256, 286);
  } else if (mode === 'shutdown') {
    ctx.fillStyle = '#241726';
    ctx.fillRect(0, 0, 512, 320);
    ctx.fillStyle = '#c8432a';
    ctx.fillRect(36, 70, 440, 180);
    ctx.strokeStyle = '#fbf3e0';
    ctx.lineWidth = 6;
    ctx.strokeRect(36, 70, 440, 180);
    ctx.fillStyle = '#fdf9f6';
    ctx.font = 'bold 42px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SHUT DOWN', 256, 150);
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('HARVARD ADMIN', 256, 200);
  } else if (mode === 'thefacebook') {
    ctx.fillStyle = '#f4ead6';
    ctx.fillRect(0, 0, 512, 320);
    ctx.fillStyle = '#3b5998';
    ctx.fillRect(0, 0, 512, 66);
    ctx.fillStyle = '#fdf9f6';
    ctx.font = 'bold 34px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('[ thefacebook ]', 24, 44);
    ctx.fillStyle = '#dfe3ee';
    ctx.fillRect(28, 88, 130, 150);
    ctx.strokeStyle = '#3b5998';
    ctx.lineWidth = 5;
    ctx.strokeRect(28, 88, 130, 150);
    ctx.fillStyle = '#3b5998';
    ctx.fillRect(184, 96, 290, 26);
    ctx.fillStyle = '#8b9dc3';
    ctx.fillRect(184, 140, 240, 20);
    ctx.fillRect(184, 176, 200, 20);
    ctx.fillStyle = INK;
    ctx.font = 'bold 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(countText, 256, 288);
  } else {
    ctx.fillStyle = '#1f3258';
    ctx.fillRect(0, 0, 512, 320);
    ctx.strokeStyle = '#6da0e8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(256, 150, 95, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#fdf9f6';
    ctx.font = 'bold 34px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(countText, 256, 292);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSignTex(title: string, bg: string, fg: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 160;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 160);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 10;
  ctx.strokeRect(6, 6, 500, 148);
  ctx.fillStyle = fg;
  ctx.font = 'bold 58px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 256, 84);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const DormDeskLaptop: React.FC<{
  p: [number, number, number];
  ry?: number;
  mode: ScreenMode;
  countText: string;
}> = ({p, ry = 0, mode, countText}) => {
  const tex = useMemo(() => makeScreenTex(mode, countText), [mode, countText]);
  const woodMat = useMemo(() => lookToon('#8a5a32'), []);
  const darkMat = useMemo(() => lookToon('#3d4a66'), []);
  const inkMat = useMemo(() => new THREE.MeshBasicMaterial({color: INK}), []);

  return (
    <group position={p} rotation={[0, ry, 0]}>
      {/* Desk top */}
      <mesh position={[0, 0.72, 0]} material={woodMat} castShadow receiveShadow>
        <boxGeometry args={[1.35, 0.07, 0.72]} />
      </mesh>
      {/* Desk legs */}
      {([[-0.6, 0.35, -0.3], [0.6, 0.35, -0.3], [-0.6, 0.35, 0.3], [0.6, 0.35, 0.3]] as const).map((lp, idx) => (
        <mesh key={idx} position={lp} material={woodMat} castShadow>
          <boxGeometry args={[0.07, 0.7, 0.07]} />
        </mesh>
      ))}
      {/* Laptop base */}
      <mesh position={[0, 0.775, 0.08]} material={darkMat} castShadow>
        <boxGeometry args={[0.52, 0.03, 0.36]} />
      </mesh>
      {/* Laptop screen frame */}
      <group position={[0, 0.96, -0.11]} rotation={[-0.18, 0, 0]}>
        <mesh material={inkMat} castShadow>
          <boxGeometry args={[0.56, 0.38, 0.03]} />
        </mesh>
        <mesh position={[0, 0, 0.017]}>
          <planeGeometry args={[0.5, 0.32]} />
          <meshBasicMaterial map={tex} />
        </mesh>
      </group>
    </group>
  );
};

export const CampusBanner: React.FC<{
  p: [number, number, number];
  title: string;
  bg: string;
  fg: string;
}> = ({p, title, bg, fg}) => {
  const tex = useMemo(() => makeSignTex(title, bg, fg), [title, bg, fg]);
  const postMat = useMemo(() => lookToon('#7a3b22'), []);
  return (
    <group position={p}>
      <mesh position={[-0.9, 1.35, 0]} material={postMat} castShadow>
        <boxGeometry args={[0.1, 2.7, 0.1]} />
      </mesh>
      <mesh position={[0.9, 1.35, 0]} material={postMat} castShadow>
        <boxGeometry args={[0.1, 2.7, 0.1]} />
      </mesh>
      <mesh position={[0, 2.35, 0]} castShadow>
        <boxGeometry args={[2.1, 0.7, 0.08]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

export const AdminPodium: React.FC<{p: [number, number, number]}> = ({p}) => {
  const woodMat = useMemo(() => lookToon('#4a2418'), []);
  return (
    <group position={p}>
      <mesh position={[0, 0.55, 0]} material={woodMat} castShadow receiveShadow>
        <boxGeometry args={[0.85, 1.1, 0.55]} />
      </mesh>
      <mesh position={[0, 1.12, 0]} material={woodMat} castShadow>
        <boxGeometry args={[0.98, 0.06, 0.65]} />
      </mesh>
    </group>
  );
};

export const NetworkGlobe: React.FC<{p: [number, number, number]; spin: number}> = ({p, spin}) => {
  const blueMat = useMemo(() => lookToon('#2a5f9a'), []);
  const nodeMat = useMemo(() => new THREE.MeshBasicMaterial({color: '#f2b234'}), []);
  return (
    <group position={p} rotation={[0.15, spin, 0]}>
      <mesh material={blueMat} castShadow>
        <sphereGeometry args={[0.62, 16, 12]} />
      </mesh>
      {([[0.64, 0.1, 0], [-0.64, -0.1, 0], [0, 0.64, 0.1], [0.3, 0.3, 0.52], [-0.35, -0.2, 0.48]] as const).map((np, i) => (
        <mesh key={i} position={np} material={nodeMat}>
          <sphereGeometry args={[0.075, 8, 8]} />
        </mesh>
      ))}
    </group>
  );
};
