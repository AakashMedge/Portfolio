import React, { useRef, useEffect, useState, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Text, RoundedBox, Stars, Sparkles, Billboard, Sky, Cloud } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette, SMAA } from "@react-three/postprocessing";
import * as THREE from "three";

const MOVE_SPEED = 0.1;
const HQ_POSITION = [0, 0, -40];
const ENTRY_DISTANCE = 5;

// ─── KEYS HOOK ───────────────────────────────────────────────────────────────
function useKeys() {
    const keys = useRef({});
    useEffect(() => {
        const down = (e) => { keys.current[e.code] = true; };
        const up = (e) => { keys.current[e.code] = false; };
        window.addEventListener("keydown", down);
        window.addEventListener("keyup", up);
        return () => {
            window.removeEventListener("keydown", down);
            window.removeEventListener("keyup", up);
        };
    }, []);
    return keys;
}

// ─── PUBG STYLE CHARACTER ────────────────────────────────────────────────────
function Character({ positionRef, facingRef }) {
    const group = useRef();
    const rootGroup = useRef();
    const leftLeg = useRef();
    const rightLeg = useRef();
    const leftArm = useRef();
    const rightArm = useRef();
    const spine = useRef();
    const t = useRef(0);

    useFrame((_, delta) => {
        if (!group.current) return;
        group.current.position.set(
            positionRef.current.x,
            positionRef.current.y,
            positionRef.current.z
        );
        group.current.rotation.y = facingRef.current;

        const moving = positionRef.current._moving;
        if (moving) {
            t.current += delta * 9;
            const swing = Math.sin(t.current) * 0.55;
            if (leftLeg.current) leftLeg.current.rotation.x = swing;
            if (rightLeg.current) rightLeg.current.rotation.x = -swing;
            if (leftArm.current) leftArm.current.rotation.x = -swing * 0.6;
            if (rightArm.current) rightArm.current.rotation.x = swing * 0.6;
            if (spine.current) spine.current.rotation.z = Math.sin(t.current) * 0.03;
        } else {
            t.current += delta * 1.2;
            const breathe = Math.sin(t.current) * 0.015;
            if (spine.current) spine.current.position.y = breathe;
            if (leftLeg.current) leftLeg.current.rotation.x = 0;
            if (rightLeg.current) rightLeg.current.rotation.x = 0;
            if (leftArm.current) leftArm.current.rotation.x = 0;
            if (rightArm.current) rightArm.current.rotation.x = 0;
        }
    });

    // Colors — PUBG Tactical
    const SKIN = "#d4956a";
    const VEST = "#4a5240"; // olive drab
    const PANTS = "#3d3d2e"; // dark khaki
    const BOOT = "#2a1f14";
    const HAIR = "#1a0800";
    const GEAR = "#5a5a3a";
    const BELT = "#2d2014";
    const STRIPE = "#8b7355";

    return (
        <group ref={group} position={[0, 0, 0]}>
            <group ref={rootGroup}>

                {/* ── LEGS ── */}
                <group ref={leftLeg} position={[-0.17, 0.62, 0]}>
                    {/* Upper leg */}
                    <mesh position={[0, -0.22, 0]} castShadow>
                        <boxGeometry args={[0.18, 0.44, 0.18]} />
                        <meshStandardMaterial color={PANTS} roughness={0.9} />
                    </mesh>
                    {/* Knee pad */}
                    <mesh position={[0, -0.3, 0.09]} castShadow>
                        <boxGeometry args={[0.14, 0.1, 0.06]} />
                        <meshStandardMaterial color={GEAR} roughness={0.7} />
                    </mesh>
                    {/* Lower leg */}
                    <mesh position={[0, -0.55, 0]} castShadow>
                        <boxGeometry args={[0.16, 0.3, 0.16]} />
                        <meshStandardMaterial color={PANTS} roughness={0.9} />
                    </mesh>
                    {/* Boot */}
                    <mesh position={[0, -0.72, 0.03]} castShadow>
                        <boxGeometry args={[0.19, 0.12, 0.28]} />
                        <meshStandardMaterial color={BOOT} roughness={0.4} metalness={0.1} />
                    </mesh>
                </group>

                <group ref={rightLeg} position={[0.17, 0.62, 0]}>
                    <mesh position={[0, -0.22, 0]} castShadow>
                        <boxGeometry args={[0.18, 0.44, 0.18]} />
                        <meshStandardMaterial color={PANTS} roughness={0.9} />
                    </mesh>
                    <mesh position={[0, -0.3, 0.09]} castShadow>
                        <boxGeometry args={[0.14, 0.1, 0.06]} />
                        <meshStandardMaterial color={GEAR} roughness={0.7} />
                    </mesh>
                    <mesh position={[0, -0.55, 0]} castShadow>
                        <boxGeometry args={[0.16, 0.3, 0.16]} />
                        <meshStandardMaterial color={PANTS} roughness={0.9} />
                    </mesh>
                    <mesh position={[0, -0.72, 0.03]} castShadow>
                        <boxGeometry args={[0.19, 0.12, 0.28]} />
                        <meshStandardMaterial color={BOOT} roughness={0.4} metalness={0.1} />
                    </mesh>
                </group>

                {/* ── TORSO spine group ── */}
                <group ref={spine} position={[0, 0.65, 0]}>

                    {/* Waist / belt */}
                    <mesh position={[0, -0.01, 0]} castShadow>
                        <boxGeometry args={[0.44, 0.12, 0.22]} />
                        <meshStandardMaterial color={BELT} roughness={0.6} />
                    </mesh>
                    {/* Belt buckle */}
                    <mesh position={[0, -0.01, 0.12]} castShadow>
                        <boxGeometry args={[0.08, 0.08, 0.02]} />
                        <meshStandardMaterial color="#b8860b" roughness={0.2} metalness={0.8} />
                    </mesh>

                    {/* Main torso */}
                    <mesh position={[0, 0.3, 0]} castShadow>
                        <boxGeometry args={[0.52, 0.5, 0.26]} />
                        <meshStandardMaterial color={VEST} roughness={0.8} />
                    </mesh>

                    {/* Tactical vest front panel */}
                    <mesh position={[0, 0.3, 0.14]} castShadow>
                        <boxGeometry args={[0.4, 0.42, 0.04]} />
                        <meshStandardMaterial color={GEAR} roughness={0.7} />
                    </mesh>
                    {/* Vest straps */}
                    <mesh position={[0.12, 0.36, 0.15]}>
                        <boxGeometry args={[0.04, 0.28, 0.03]} />
                        <meshStandardMaterial color={STRIPE} roughness={0.8} />
                    </mesh>
                    <mesh position={[-0.12, 0.36, 0.15]}>
                        <boxGeometry args={[0.04, 0.28, 0.03]} />
                        <meshStandardMaterial color={STRIPE} roughness={0.8} />
                    </mesh>
                    {/* Ammo pouches */}
                    <mesh position={[0.22, 0.24, 0.13]} castShadow>
                        <boxGeometry args={[0.08, 0.1, 0.06]} />
                        <meshStandardMaterial color={GEAR} roughness={0.8} />
                    </mesh>
                    <mesh position={[-0.22, 0.24, 0.13]} castShadow>
                        <boxGeometry args={[0.08, 0.1, 0.06]} />
                        <meshStandardMaterial color={GEAR} roughness={0.8} />
                    </mesh>

                    {/* ── ARMS ── */}
                    <group ref={leftArm} position={[-0.34, 0.3, 0]}>
                        {/* Upper arm */}
                        <mesh position={[0, -0.16, 0]} castShadow>
                            <boxGeometry args={[0.15, 0.32, 0.15]} />
                            <meshStandardMaterial color={VEST} roughness={0.8} />
                        </mesh>
                        {/* Elbow pad */}
                        <mesh position={[0, -0.28, -0.07]}>
                            <boxGeometry args={[0.12, 0.08, 0.06]} />
                            <meshStandardMaterial color={GEAR} roughness={0.7} />
                        </mesh>
                        {/* Forearm */}
                        <mesh position={[0, -0.42, 0]} castShadow>
                            <boxGeometry args={[0.13, 0.26, 0.13]} />
                            <meshStandardMaterial color={SKIN} roughness={0.6} />
                        </mesh>
                        {/* Hand */}
                        <mesh position={[0, -0.6, 0.02]} castShadow>
                            <boxGeometry args={[0.12, 0.14, 0.1]} />
                            <meshStandardMaterial color={SKIN} roughness={0.5} />
                        </mesh>
                    </group>

                    <group ref={rightArm} position={[0.34, 0.3, 0]}>
                        <mesh position={[0, -0.16, 0]} castShadow>
                            <boxGeometry args={[0.15, 0.32, 0.15]} />
                            <meshStandardMaterial color={VEST} roughness={0.8} />
                        </mesh>
                        <mesh position={[0, -0.28, -0.07]}>
                            <boxGeometry args={[0.12, 0.08, 0.06]} />
                            <meshStandardMaterial color={GEAR} roughness={0.7} />
                        </mesh>
                        <mesh position={[0, -0.42, 0]} castShadow>
                            <boxGeometry args={[0.13, 0.26, 0.13]} />
                            <meshStandardMaterial color={SKIN} roughness={0.6} />
                        </mesh>
                        <mesh position={[0, -0.6, 0.02]} castShadow>
                            <boxGeometry args={[0.12, 0.14, 0.1]} />
                            <meshStandardMaterial color={SKIN} roughness={0.5} />
                        </mesh>
                    </group>

                    {/* ── NECK ── */}
                    <mesh position={[0, 0.59, 0]} castShadow>
                        <cylinderGeometry args={[0.09, 0.1, 0.14, 8]} />
                        <meshStandardMaterial color={SKIN} roughness={0.6} />
                    </mesh>

                    {/* ── HEAD ── */}
                    <group position={[0, 0.78, 0]}>
                        {/* Helmet / Cap */}
                        <mesh position={[0, 0.28, -0.02]} castShadow>
                            <boxGeometry args={[0.44, 0.12, 0.46]} />
                            <meshStandardMaterial color={GEAR} roughness={0.5} metalness={0.1} />
                        </mesh>
                        <mesh position={[0.02, 0.24, 0.26]} castShadow>
                            <boxGeometry args={[0.36, 0.06, 0.1]} />
                            <meshStandardMaterial color={GEAR} roughness={0.5} />
                        </mesh>
                        {/* Head */}
                        <RoundedBox args={[0.38, 0.44, 0.36]} radius={0.06} castShadow>
                            <meshStandardMaterial color={SKIN} roughness={0.5} />
                        </RoundedBox>
                        {/* Hair sides */}
                        <mesh position={[0, 0.16, -0.18]}>
                            <boxGeometry args={[0.34, 0.14, 0.06]} />
                            <meshStandardMaterial color={HAIR} roughness={0.9} />
                        </mesh>
                        {/* Ears */}
                        <mesh position={[-0.21, 0.02, 0]}>
                            <boxGeometry args={[0.04, 0.1, 0.12]} />
                            <meshStandardMaterial color={SKIN} roughness={0.5} />
                        </mesh>
                        <mesh position={[0.21, 0.02, 0]}>
                            <boxGeometry args={[0.04, 0.1, 0.12]} />
                            <meshStandardMaterial color={SKIN} roughness={0.5} />
                        </mesh>
                        {/* Eyes */}
                        <mesh position={[-0.1, 0.04, 0.18]}>
                            <boxGeometry args={[0.07, 0.05, 0.02]} />
                            <meshStandardMaterial color="#0f172a" roughness={0.1} metalness={0.3} />
                        </mesh>
                        <mesh position={[0.1, 0.04, 0.18]}>
                            <boxGeometry args={[0.07, 0.05, 0.02]} />
                            <meshStandardMaterial color="#0f172a" roughness={0.1} metalness={0.3} />
                        </mesh>
                        {/* Eye whites */}
                        <mesh position={[-0.1, 0.045, 0.19]}>
                            <boxGeometry args={[0.03, 0.02, 0.01]} />
                            <meshStandardMaterial color="white" emissive="white" emissiveIntensity={0.3} />
                        </mesh>
                        <mesh position={[0.1, 0.045, 0.19]}>
                            <boxGeometry args={[0.03, 0.02, 0.01]} />
                            <meshStandardMaterial color="white" emissive="white" emissiveIntensity={0.3} />
                        </mesh>
                        {/* Eyebrows */}
                        <mesh position={[-0.1, 0.1, 0.188]}>
                            <boxGeometry args={[0.09, 0.025, 0.01]} />
                            <meshStandardMaterial color={HAIR} />
                        </mesh>
                        <mesh position={[0.1, 0.1, 0.188]}>
                            <boxGeometry args={[0.09, 0.025, 0.01]} />
                            <meshStandardMaterial color={HAIR} />
                        </mesh>
                        {/* Nose */}
                        <mesh position={[0, -0.02, 0.2]}>
                            <boxGeometry args={[0.05, 0.06, 0.04]} />
                            <meshStandardMaterial color="#c4845a" roughness={0.6} />
                        </mesh>
                        {/* Mouth */}
                        <mesh position={[0, -0.1, 0.185]}>
                            <boxGeometry args={[0.1, 0.025, 0.01]} />
                            <meshStandardMaterial color="#8b3a3a" roughness={0.5} />
                        </mesh>
                    </group>
                </group>

                {/* Name label above head */}
                <Billboard position={[0, 2.2, 0]}>
                    <Text fontSize={0.22} color="#ffffff" outlineWidth={0.015} outlineColor="#000000"
                        anchorX="center" anchorY="middle">
                        AAKASH
                    </Text>
                </Billboard>
                {/* Health bar */}
                <Billboard position={[0, 2.0, 0]}>
                    <mesh position={[-0.25, 0, 0]}>
                        <planeGeometry args={[0.5, 0.06]} />
                        <meshBasicMaterial color="#1a1a1a" />
                    </mesh>
                    <mesh position={[-0.0, 0, 0.001]}>
                        <planeGeometry args={[0.5, 0.06]} />
                        <meshBasicMaterial color="#22c55e" />
                    </mesh>
                </Billboard>

            </group>

            {/* Ground shadow */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.57, 0]}>
                <circleGeometry args={[0.4, 16]} />
                <meshStandardMaterial color="black" transparent opacity={0.2} />
            </mesh>
        </group>
    );
}

// ─── MODERN BUILDING ─────────────────────────────────────────────────────────
function Building({ position, size, color, accent, windowColor, name, isHQ = false }) {
    const [h, w, d] = size;
    const rows = Math.floor(h / 1.4);
    const cols = Math.floor(w / 1.1);

    const windows = useMemo(() => {
        const arr = [];
        const seed = Math.abs((position[0] * 73 + position[2] * 37)) | 0;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const hash = (seed + r * 17 + c * 31) % 10;
                if (hash > 1) arr.push({ r, c, lit: (seed + r * 13 + c * 7) % 10 > 4 });
            }
        }
        return arr;
    }, [rows, cols, position]);

    return (
        <group position={position}>
            {/* Main body */}
            <mesh castShadow receiveShadow position={[0, h / 2, 0]}>
                <boxGeometry args={[w, h, d]} />
                <meshStandardMaterial color={color} roughness={0.25} metalness={0.5} />
            </mesh>
            {/* Glass facade front */}
            <mesh position={[0, h / 2, d / 2 + 0.02]}>
                <boxGeometry args={[w * 0.9, h * 0.85, 0.04]} />
                <meshStandardMaterial color={accent || "#b0c4de"} roughness={0.05} metalness={0.9} transparent opacity={0.6} />
            </mesh>
            {/* Horizontal floor bands */}
            {Array.from({ length: rows }).map((_, r) => (
                <mesh key={r} position={[0, 0.7 + r * 1.4, d / 2 + 0.04]}>
                    <boxGeometry args={[w * 0.9, 0.06, 0.02]} />
                    <meshStandardMaterial color="#ffffff" roughness={0.2} metalness={0.6} />
                </mesh>
            ))}
            {/* Windows */}
            {windows.map(({ r, c, lit }, i) => (
                <mesh key={i} position={[-w / 2 + 0.55 + c * 1.1, 0.9 + r * 1.4, d / 2 + 0.06]}>
                    <planeGeometry args={[0.65, 0.8]} />
                    <meshStandardMaterial
                        color={lit ? windowColor || "#dbeafe" : "#e2e8f0"}
                        emissive={lit ? windowColor || "#93c5fd" : "#000000"}
                        emissiveIntensity={lit ? 0.3 : 0}
                        roughness={0.05} metalness={0.3}
                    />
                </mesh>
            ))}
            {/* Rooftop slab */}
            <mesh position={[0, h + 0.15, 0]} castShadow>
                <boxGeometry args={[w + 0.2, 0.3, d + 0.2]} />
                <meshStandardMaterial color="#94a3b8" roughness={0.5} metalness={0.4} />
            </mesh>
            {/* Rooftop AC units */}
            <mesh position={[w * 0.3, h + 0.45, 0]} castShadow>
                <boxGeometry args={[0.8, 0.5, 0.6]} />
                <meshStandardMaterial color="#78909c" roughness={0.6} />
            </mesh>
            {/* Antenna for HQ */}
            {isHQ && (
                <>
                    <mesh position={[0, h + 1.5, 0]}>
                        <cylinderGeometry args={[0.04, 0.06, 2.2, 8]} />
                        <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.1} />
                    </mesh>
                    <mesh position={[0, h + 2.5, 0]}>
                        <sphereGeometry args={[0.12, 8, 8]} />
                        <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={1} />
                    </mesh>
                </>
            )}
            {/* Label */}
            {name && (
                <Billboard position={[0, h + 0.8, d / 2 + 0.2]}>
                    <Text fontSize={isHQ ? 0.5 : 0.28} color={isHQ ? "#1d4ed8" : "#374151"}
                        outlineWidth={0.02} outlineColor="#ffffff" anchorX="center" anchorY="middle">
                        {name}
                    </Text>
                </Billboard>
            )}
            {/* HQ glow portal */}
            {isHQ && (
                <group position={[0, 1.8, d / 2 + 0.1]}>
                    <mesh>
                        <planeGeometry args={[2.6, 3.5]} />
                        <meshStandardMaterial color="#3b82f6" emissive="#60a5fa" emissiveIntensity={0.8} transparent opacity={0.3} />
                    </mesh>
                    <Sparkles count={40} scale={[2.5, 3.5, 0.5]} size={2} speed={0.4} color="#93c5fd" />
                </group>
            )}
        </group>
    );
}

// ─── CITY ─────────────────────────────────────────────────────────────────────
function City() {
    const buildings = [
        // Main HQ - center
        { pos: [0, 0, -40], size: [20, 9, 9], color: "#e8edf2", accent: "#bfdbfe", windowColor: "#93c5fd", name: "AAKASH.DEV HQ", isHQ: true },
        // Left side
        { pos: [-14, 0, -35], size: [14, 6, 7], color: "#d1d5db", accent: "#a7f3d0", windowColor: "#6ee7b7", name: "PROJECTS" },
        { pos: [-26, 0, -28], size: [10, 8, 6], color: "#e5e7eb", accent: "#fde68a", windowColor: "#fbbf24", name: "LABS" },
        { pos: [-38, 0, -35], size: [8, 5, 5], color: "#f3f4f6", accent: "#fca5a5", windowColor: "#f87171", name: "STUDIO" },
        { pos: [-14, 0, -18], size: [8, 4, 5], color: "#cbd5e1", accent: "#ddd6fe", windowColor: "#a78bfa", name: "" },
        { pos: [-26, 0, -15], size: [12, 7, 6], color: "#e2e8f0", accent: "#c4b5fd", windowColor: "#8b5cf6", name: "RESEARCH" },
        // Right side
        { pos: [14, 0, -35], size: [16, 7, 7], color: "#d1d5db", accent: "#bbf7d0", windowColor: "#4ade80", name: "WORK" },
        { pos: [28, 0, -28], size: [10, 9, 6], color: "#e5e7eb", accent: "#fed7aa", windowColor: "#fb923c", name: "ABOUT" },
        { pos: [40, 0, -35], size: [7, 5, 5], color: "#f3f4f6", accent: "#fecdd3", windowColor: "#fb7185", name: "" },
        { pos: [14, 0, -18], size: [9, 4, 5], color: "#cbd5e1", accent: "#bae6fd", windowColor: "#38bdf8", name: "" },
        { pos: [28, 0, -15], size: [11, 6, 6], color: "#e2e8f0", accent: "#d1fae5", windowColor: "#34d399", name: "CONTACT" },
        // Background skyline
        { pos: [-50, 0, -55], size: [16, 12, 8], color: "#c8d0d8", accent: "#bfdbfe", windowColor: "#93c5fd", name: "" },
        { pos: [-32, 0, -58], size: [10, 10, 8], color: "#cfd6dc", accent: "#a7f3d0", windowColor: "#6ee7b7", name: "" },
        { pos: [0, 0, -62], size: [14, 13, 8], color: "#d6dde3", accent: "#fde68a", windowColor: "#fbbf24", name: "" },
        { pos: [32, 0, -58], size: [12, 11, 8], color: "#c8d0d8", accent: "#fca5a5", windowColor: "#f87171", name: "" },
        { pos: [52, 0, -55], size: [9, 10, 8], color: "#cfd6dc", accent: "#c4b5fd", windowColor: "#8b5cf6", name: "" },
    ];

    return (
        <group>
            {/* === GROUND === */}
            {/* Grass base */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.57, 0]} receiveShadow>
                <planeGeometry args={[300, 300]} />
                <meshStandardMaterial color="#7cb97c" roughness={1} />
            </mesh>
            {/* Footpath / pavement */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.555, 0]} receiveShadow>
                <planeGeometry args={[8, 120]} />
                <meshStandardMaterial color="#c8c8c0" roughness={0.8} />
            </mesh>
            {/* Road center */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.545, 0]} receiveShadow>
                <planeGeometry args={[5.5, 120]} />
                <meshStandardMaterial color="#64748b" roughness={0.95} />
            </mesh>
            {/* Road markings */}
            {[-50, -40, -30, -20, -10, 0, 10, 20, 30].map((z, i) => (
                <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.535, z]}>
                    <planeGeometry args={[0.2, 3.5]} />
                    <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.1} />
                </mesh>
            ))}
            {/* Sidewalks */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-5, -0.548, 0]}>
                <planeGeometry args={[2, 120]} />
                <meshStandardMaterial color="#d4d0c8" roughness={0.9} />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[5, -0.548, 0]}>
                <planeGeometry args={[2, 120]} />
                <meshStandardMaterial color="#d4d0c8" roughness={0.9} />
            </mesh>

            {/* Curb lines */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-3.9, -0.54, 0]}>
                <planeGeometry args={[0.12, 120]} />
                <meshStandardMaterial color="#94a3b8" roughness={0.8} />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[3.9, -0.54, 0]}>
                <planeGeometry args={[0.12, 120]} />
                <meshStandardMaterial color="#94a3b8" roughness={0.8} />
            </mesh>

            {/* === TREES === */}
            {[-35, -25, -15, -5, 5, 15, 25, 35].map((z, i) => (
                <group key={i}>
                    {/* Left trees */}
                    <mesh position={[-7, 0.5, z]} castShadow>
                        <cylinderGeometry args={[0.08, 0.12, 1.2, 6]} />
                        <meshStandardMaterial color="#5d3f1a" roughness={1} />
                    </mesh>
                    <mesh position={[-7, 1.8, z]} castShadow>
                        <coneGeometry args={[0.7, 1.6, 8]} />
                        <meshStandardMaterial color={i % 2 === 0 ? "#4ade80" : "#22c55e"} roughness={1} />
                    </mesh>
                    <mesh position={[-7, 2.8, z]} castShadow>
                        <coneGeometry args={[0.5, 1.2, 8]} />
                        <meshStandardMaterial color={i % 2 === 0 ? "#16a34a" : "#15803d"} roughness={1} />
                    </mesh>
                    {/* Right trees */}
                    <mesh position={[7, 0.5, z]} castShadow>
                        <cylinderGeometry args={[0.08, 0.12, 1.2, 6]} />
                        <meshStandardMaterial color="#5d3f1a" roughness={1} />
                    </mesh>
                    <mesh position={[7, 1.8, z]} castShadow>
                        <coneGeometry args={[0.7, 1.6, 8]} />
                        <meshStandardMaterial color={i % 2 === 0 ? "#4ade80" : "#22c55e"} roughness={1} />
                    </mesh>
                    <mesh position={[7, 2.8, z]} castShadow>
                        <coneGeometry args={[0.5, 1.2, 8]} />
                        <meshStandardMaterial color={i % 2 === 0 ? "#16a34a" : "#15803d"} roughness={1} />
                    </mesh>
                </group>
            ))}

            {/* === STREET FURNITURE === */}
            {[-30, -15, 0, 15, 30].map((z, i) => (
                <group key={i}>
                    {/* Left lamp */}
                    <mesh position={[-4.5, 1.8, z]} castShadow>
                        <cylinderGeometry args={[0.05, 0.07, 3.6, 6]} />
                        <meshStandardMaterial color="#475569" metalness={0.8} roughness={0.2} />
                    </mesh>
                    <mesh position={[-4.5, 3.6, z]}>
                        <sphereGeometry args={[0.18, 8, 8]} />
                        <meshStandardMaterial color="#fefce8" emissive="#fde68a" emissiveIntensity={0.5} />
                    </mesh>
                    <pointLight position={[-4.5, 3.5, z]} color="#fffbeb" intensity={1.5} distance={10} />
                    {/* Right lamp */}
                    <mesh position={[4.5, 1.8, z]} castShadow>
                        <cylinderGeometry args={[0.05, 0.07, 3.6, 6]} />
                        <meshStandardMaterial color="#475569" metalness={0.8} roughness={0.2} />
                    </mesh>
                    <mesh position={[4.5, 3.6, z]}>
                        <sphereGeometry args={[0.18, 8, 8]} />
                        <meshStandardMaterial color="#fefce8" emissive="#fde68a" emissiveIntensity={0.5} />
                    </mesh>
                    <pointLight position={[4.5, 3.5, z]} color="#fffbeb" intensity={1.5} distance={10} />
                    {/* Bench */}
                    <mesh position={[-7.5, 0.1, z]} castShadow>
                        <boxGeometry args={[0.9, 0.12, 0.4]} />
                        <meshStandardMaterial color="#713f12" roughness={0.9} />
                    </mesh>
                    <mesh position={[-7.5, 0.3, z]}>
                        <boxGeometry args={[0.9, 0.1, 0.1]} />
                        <meshStandardMaterial color="#92400e" roughness={0.9} />
                    </mesh>
                </group>
            ))}

            {/* Buildings */}
            {buildings.map((b, i) => (
                <Building key={i} position={b.pos} size={b.size} color={b.color}
                    accent={b.accent} windowColor={b.windowColor} name={b.name} isHQ={b.isHQ} />
            ))}

            {/* HQ blue point light */}
            <pointLight position={[0, 5, -40]} color="#3b82f6" intensity={4} distance={20} />
        </group>
    );
}

// ─── CAMERA ──────────────────────────────────────────────────────────────────
function CameraController({ positionRef }) {
    const { camera } = useThree();
    useFrame(() => {
        const target = new THREE.Vector3(
            positionRef.current.x,
            positionRef.current.y + 4,
            positionRef.current.z + 10
        );
        camera.position.lerp(target, 0.08);
        camera.lookAt(positionRef.current.x, positionRef.current.y + 1, positionRef.current.z - 2);
    });
    return null;
}

// ─── GAME LOGIC ──────────────────────────────────────────────────────────────
function GameLogic({ positionRef, facingRef, onEnterHQ, setNearHQ }) {
    const keys = useKeys();

    useFrame(() => {
        const p = positionRef.current;
        let dx = 0, dz = 0;
        if (keys.current["ArrowLeft"] || keys.current["KeyA"]) dx -= MOVE_SPEED;
        if (keys.current["ArrowRight"] || keys.current["KeyD"]) dx += MOVE_SPEED;
        if (keys.current["ArrowUp"] || keys.current["KeyW"]) dz -= MOVE_SPEED;
        if (keys.current["ArrowDown"] || keys.current["KeyS"]) dz += MOVE_SPEED;

        const moving = dx !== 0 || dz !== 0;
        positionRef.current._moving = moving;

        if (moving) {
            facingRef.current = Math.atan2(dx, dz) + Math.PI;
            positionRef.current = { ...p, x: p.x + dx, z: p.z + dz, _moving: moving };
        }

        const dist = Math.sqrt(
            Math.pow(positionRef.current.x - HQ_POSITION[0], 2) +
            Math.pow(positionRef.current.z - HQ_POSITION[2], 2)
        );
        setNearHQ(dist < ENTRY_DISTANCE);
    });

    useEffect(() => {
        const handler = (e) => {
            if (e.code !== "KeyE") return;
            const dist = Math.sqrt(
                Math.pow(positionRef.current.x - HQ_POSITION[0], 2) +
                Math.pow(positionRef.current.z - HQ_POSITION[2], 2)
            );
            if (dist < ENTRY_DISTANCE) onEnterHQ();
        };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [onEnterHQ, positionRef]);

    return null;
}

// ─── EXPORT ───────────────────────────────────────────────────────────────────
export default function CityWorld({ onComplete }) {
    const positionRef = useRef({ x: 0, y: -0.57, z: 18, _moving: false });
    const facingRef = useRef(Math.PI);
    const [nearHQ, setNearHQ] = useState(false);
    const [charPos, setCharPos] = useState({ x: 0, z: 0 });
    const [entering, setEntering] = useState(false);

    useEffect(() => {
        const id = setInterval(() => {
            setCharPos({ x: positionRef.current.x, z: positionRef.current.z });
        }, 100);
        return () => clearInterval(id);
    }, []);

    const handleEnterHQ = () => {
        if (entering) return;
        setEntering(true);
        setTimeout(() => onComplete(), 1500);
    };

    return (
        <div className="fixed inset-0" style={{ zIndex: 5000 }}>
            <Canvas
                shadows
                camera={{ position: [0, 4, 22], fov: 60, near: 0.1, far: 600 }}
                gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2 }}
            >
                {/* Realistic Day Sky */}
                <Sky sunPosition={[100, 80, 100]} turbidity={2} rayleigh={0.5} azimuth={0.25} />

                {/* Daylight fog */}
                <fog attach="fog" args={["#d4e9f7", 60, 180]} />

                {/* Sun directional light with shadows */}
                <directionalLight
                    position={[60, 80, 40]}
                    intensity={2.5}
                    color="#fff9e6"
                    castShadow
                    shadow-mapSize-width={2048}
                    shadow-mapSize-height={2048}
                    shadow-camera-near={0.5}
                    shadow-camera-far={200}
                    shadow-camera-left={-60}
                    shadow-camera-right={60}
                    shadow-camera-top={60}
                    shadow-camera-bottom={-60}
                />
                {/* Sky fill */}
                <ambientLight intensity={0.8} color="#c8dff5" />
                {/* Bounce light */}
                <hemisphereLight args={["#87ceeb", "#4a7c59", 0.6]} />

                <Cloud position={[-30, 25, -80]} opacity={0.6} speed={0.1} />
                <Cloud position={[40, 30, -100]} opacity={0.5} speed={0.08} />
                <Cloud position={[0, 28, -60]} opacity={0.4} speed={0.12} />

                <City />
                <Character positionRef={positionRef} facingRef={facingRef} />
                <CameraController positionRef={positionRef} />
                <GameLogic positionRef={positionRef} facingRef={facingRef} onEnterHQ={handleEnterHQ} setNearHQ={setNearHQ} />

                <EffectComposer multisampling={4}>
                    <Bloom intensity={0.2} luminanceThreshold={0.9} luminanceSmoothing={0.4} radius={0.4} />
                    <Vignette eskil={false} offset={0.1} darkness={0.4} />
                    <SMAA />
                </EffectComposer>
            </Canvas>

            {/* ── HUD ── */}
            {/* Top mission bar */}
            <div className="absolute top-0 left-0 right-0 bg-black/40 backdrop-blur-sm py-2 px-6 flex justify-between items-center z-20">
                <div className="font-mono text-xs text-white/70 tracking-widest">AAKASH-OS OPEN WORLD v2.0</div>
                <div className="font-mono text-xs text-yellow-300 tracking-wider">🎯 OBJECTIVE: Walk to AAKASH.DEV HQ and press E</div>
                <div className="font-mono text-xs text-white/70">WASD / ARROWS to move</div>
            </div>

            {/* Near HQ prompt */}
            {nearHQ && !entering && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
                    <div className="bg-white/90 backdrop-blur border-2 border-blue-500 rounded-2xl px-10 py-5 text-center shadow-2xl animate-bounce">
                        <p className="text-blue-700 font-bold text-lg tracking-wider">AAKASH.DEV HQ</p>
                        <p className="text-gray-700 text-sm mt-1">Press <span className="bg-gray-200 rounded px-2 font-mono font-bold">E</span> to Enter</p>
                    </div>
                </div>
            )}

            {/* Minimap */}
            <div className="absolute top-14 right-4 z-20">
                <div className="w-32 h-32 bg-white/80 backdrop-blur border-2 border-gray-300 rounded-xl relative overflow-hidden shadow-lg">
                    {/* HQ marker */}
                    <div className="absolute left-1/2 top-1/3 w-4 h-4 -translate-x-1/2 -translate-y-1/2">
                        <div className="w-full h-full rounded bg-blue-500 animate-ping opacity-70" />
                        <div className="absolute inset-1 rounded bg-blue-600" />
                    </div>
                    {/* Player */}
                    <div className="absolute w-3 h-3 rounded-full bg-red-500 border-2 border-white shadow"
                        style={{
                            left: `${Math.min(Math.max(50 + charPos.x * 1.4, 5), 95)}%`,
                            top: `${Math.min(Math.max(33 + charPos.z * 0.8, 5), 95)}%`,
                            transform: "translate(-50%,-50%)",
                            transition: "left 0.1s, top 0.1s",
                        }}
                    />
                    <p className="absolute bottom-1 left-0 right-0 text-center text-[9px] text-gray-500 font-mono font-bold">MAP</p>
                </div>
            </div>

            {/* Controls bottom */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
                <div className="bg-black/50 backdrop-blur border border-white/20 rounded-xl px-8 py-3 text-white font-mono text-xs flex gap-6">
                    <span>⬆⬇⬅➡ Move</span>
                    <span className="text-white/40">|</span>
                    <span>E — Enter building</span>
                </div>
            </div>

            {/* Entry flash */}
            {entering && (
                <div className="absolute inset-0 bg-white z-30" style={{ animation: "fadeIn 1.5s ease forwards" }} />
            )}
        </div>
    );
}
