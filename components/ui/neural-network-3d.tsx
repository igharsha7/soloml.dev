"use client";

import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

// Neural Network node (neuron)
function Neuron({
    position,
    color = "#ff4444",
    pulseDelay = 0,
    isActive = false
}: {
    position: [number, number, number];
    color?: string;
    pulseDelay?: number;
    isActive?: boolean;
}) {
    const meshRef = useRef<THREE.Mesh>(null);
    const glowRef = useRef<THREE.Mesh>(null);
    const [hovered, setHovered] = useState(false);

    useFrame((state) => {
        if (meshRef.current && glowRef.current) {
            // Pulsing animation
            const pulse = Math.sin(state.clock.elapsedTime * 2 + pulseDelay) * 0.15 + 1;
            meshRef.current.scale.setScalar(hovered ? 1.3 : pulse);
            glowRef.current.scale.setScalar(pulse * 1.8);

            // Intensity based on activity
            const intensity = isActive
                ? 0.8 + Math.sin(state.clock.elapsedTime * 4 + pulseDelay) * 0.2
                : 0.4 + Math.sin(state.clock.elapsedTime * 2 + pulseDelay) * 0.1;

            (glowRef.current.material as THREE.MeshBasicMaterial).opacity = intensity * 0.3;
        }
    });

    return (
        <group position={position}>
            {/* Glow sphere */}
            <mesh ref={glowRef}>
                <sphereGeometry args={[0.15, 16, 16]} />
                <meshBasicMaterial
                    color={color}
                    transparent
                    opacity={0.3}
                />
            </mesh>
            {/* Core sphere */}
            <mesh
                ref={meshRef}
                onPointerOver={() => setHovered(true)}
                onPointerOut={() => setHovered(false)}
            >
                <sphereGeometry args={[0.06, 16, 16]} />
                <meshStandardMaterial
                    color={hovered ? "#ffffff" : color}
                    emissive={color}
                    emissiveIntensity={hovered ? 1.5 : 0.8}
                />
            </mesh>
        </group>
    );
}

// Connection line between neurons
function Connection({
    start,
    end,
    color = "#ff4444"
}: {
    start: [number, number, number];
    end: [number, number, number];
    color?: string;
}) {
    const line = useMemo(() => {
        const points = [
            new THREE.Vector3(...start),
            new THREE.Vector3(...end),
        ];
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        const material = new THREE.LineBasicMaterial({
            color: color,
            transparent: true,
            opacity: 0.25,
        });
        return new THREE.Line(geometry, material);
    }, [start, end, color]);

    useFrame((state) => {
        if (line.material instanceof THREE.LineBasicMaterial) {
            const pulse = Math.sin(state.clock.elapsedTime * 1.5) * 0.15 + 0.25;
            line.material.opacity = pulse;
        }
    });

    return <primitive object={line} />;
}

// Data particle flowing along connection
function DataParticle({
    start,
    end,
    delay = 0,
    speed = 1
}: {
    start: [number, number, number];
    end: [number, number, number];
    delay?: number;
    speed?: number;
}) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            const t = ((state.clock.elapsedTime * speed + delay) % 2) / 2;
            meshRef.current.position.lerpVectors(
                new THREE.Vector3(...start),
                new THREE.Vector3(...end),
                t
            );
            // Fade in/out at ends
            const fade = Math.sin(t * Math.PI);
            (meshRef.current.material as THREE.MeshBasicMaterial).opacity = fade * 0.8;
        }
    });

    return (
        <mesh ref={meshRef}>
            <sphereGeometry args={[0.02, 8, 8]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.8} />
        </mesh>
    );
}

// Mouse-following camera movement
function CameraController() {
    const { camera } = useThree();
    const mouseRef = useRef({ x: 0, y: 0 });

    useFrame((state) => {
        // Smooth camera movement based on mouse
        const targetX = mouseRef.current.x * 0.5;
        const targetY = mouseRef.current.y * 0.3;
        camera.position.x += (targetX - camera.position.x) * 0.02;
        camera.position.y += (targetY - camera.position.y) * 0.02;
        camera.lookAt(0, 0, 0);
    });

    return null;
}

// Main Neural Network structure
function NeuralNetworkMesh() {
    const groupRef = useRef<THREE.Group>(null);

    // Define layers: input (4), hidden1 (6), hidden2 (6), output (3)
    const layers = useMemo(() => {
        const layerSpacing = 1.2;
        const nodes: { position: [number, number, number]; layer: number }[] = [];

        // Input layer (4 nodes)
        for (let i = 0; i < 4; i++) {
            const y = (i - 1.5) * 0.6;
            nodes.push({ position: [-layerSpacing * 1.5, y, 0], layer: 0 });
        }

        // Hidden layer 1 (5 nodes)
        for (let i = 0; i < 5; i++) {
            const y = (i - 2) * 0.5;
            nodes.push({ position: [-layerSpacing * 0.5, y, 0.3], layer: 1 });
        }

        // Hidden layer 2 (5 nodes)
        for (let i = 0; i < 5; i++) {
            const y = (i - 2) * 0.5;
            nodes.push({ position: [layerSpacing * 0.5, y, -0.3], layer: 2 });
        }

        // Output layer (3 nodes)
        for (let i = 0; i < 3; i++) {
            const y = (i - 1) * 0.6;
            nodes.push({ position: [layerSpacing * 1.5, y, 0], layer: 3 });
        }

        return nodes;
    }, []);

    // Generate connections between adjacent layers
    const connections = useMemo(() => {
        const conns: { start: [number, number, number]; end: [number, number, number] }[] = [];

        layers.forEach((node, i) => {
            layers.forEach((otherNode, j) => {
                if (otherNode.layer === node.layer + 1) {
                    // Only connect adjacent layers, with some randomness
                    if (Math.random() > 0.3) {
                        conns.push({ start: node.position, end: otherNode.position });
                    }
                }
            });
        });

        return conns;
    }, [layers]);

    // Slow rotation
    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.3;
            groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.1;
        }
    });

    return (
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
            <group ref={groupRef}>
                {/* Connections */}
                {connections.map((conn, i) => (
                    <Connection key={`conn-${i}`} start={conn.start} end={conn.end} />
                ))}

                {/* Data particles on some connections */}
                {connections.slice(0, 15).map((conn, i) => (
                    <DataParticle
                        key={`particle-${i}`}
                        start={conn.start}
                        end={conn.end}
                        delay={i * 0.3}
                        speed={0.8 + Math.random() * 0.4}
                    />
                ))}

                {/* Neurons */}
                {layers.map((node, i) => (
                    <Neuron
                        key={`neuron-${i}`}
                        position={node.position}
                        pulseDelay={i * 0.5}
                        isActive={node.layer === 1 || node.layer === 2}
                    />
                ))}
            </group>
        </Float>
    );
}

// Main component
export function NeuralNetwork3D({ className }: { className?: string }) {
    return (
        <div className={className}>
            <Canvas
                camera={{ position: [0, 0, 4], fov: 50 }}
                gl={{ antialias: true, alpha: true }}
                style={{ background: "transparent" }}
            >
                <ambientLight intensity={0.3} />
                <pointLight position={[5, 5, 5]} intensity={1} color="#ff4444" />
                <pointLight position={[-5, -5, -5]} intensity={0.5} color="#ffffff" />

                <NeuralNetworkMesh />

                <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    autoRotate
                    autoRotateSpeed={0.5}
                    maxPolarAngle={Math.PI / 1.8}
                    minPolarAngle={Math.PI / 2.2}
                />
            </Canvas>
        </div>
    );
}
