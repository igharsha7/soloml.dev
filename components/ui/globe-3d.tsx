"use client";

import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, Html, Line } from "@react-three/drei";
import * as THREE from "three";

// Convert lat/lng to 3D coordinates on sphere
function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lng + 180) * (Math.PI / 180);

    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);

    return new THREE.Vector3(x, y, z);
}

// Uplifted location marker
function LocationMarker({ lat, lng, label }: { lat: number; lng: number; label: string }) {
    const pulseRef = useRef<THREE.Mesh>(null);
    const [hovered, setHovered] = useState(false);

    const basePosition = useMemo(() => latLngToVector3(lat, lng, 1.005), [lat, lng]);
    const pinTopPosition = useMemo(() => latLngToVector3(lat, lng, 1.15), [lat, lng]);

    useFrame((state) => {
        if (pulseRef.current) {
            const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.4;
            pulseRef.current.scale.setScalar(scale);
            (pulseRef.current.material as THREE.MeshBasicMaterial).opacity =
                0.8 - Math.sin(state.clock.elapsedTime * 2) * 0.5;
        }
    });

    return (
        <group>
            {/* Pin line */}
            <Line
                points={[basePosition, pinTopPosition]}
                color="#ff4444"
                lineWidth={2}
            />

            {/* Base dot */}
            <mesh position={basePosition}>
                <sphereGeometry args={[0.015, 16, 16]} />
                <meshBasicMaterial color="#ff4444" />
            </mesh>

            {/* Pulse ring */}
            <mesh ref={pulseRef} position={basePosition}>
                <ringGeometry args={[0.02, 0.04, 32]} />
                <meshBasicMaterial color="#ff4444" transparent opacity={0.7} side={THREE.DoubleSide} />
            </mesh>

            {/* Pin head */}
            <group
                position={pinTopPosition}
                onPointerOver={() => setHovered(true)}
                onPointerOut={() => setHovered(false)}
            >
                <mesh>
                    <sphereGeometry args={[0.045, 16, 16]} />
                    <meshBasicMaterial color="#ff4444" transparent opacity={0.4} />
                </mesh>
                <mesh>
                    <sphereGeometry args={[0.03, 16, 16]} />
                    <meshStandardMaterial
                        color={hovered ? "#ffffff" : "#ff4444"}
                        emissive="#ff4444"
                        emissiveIntensity={hovered ? 2 : 1.2}
                    />
                </mesh>
                <mesh>
                    <sphereGeometry args={[0.015, 16, 16]} />
                    <meshBasicMaterial color="#ffffff" />
                </mesh>

                <Html
                    position={[0.1, 0.05, 0]}
                    style={{
                        color: "white",
                        fontSize: "10px",
                        fontFamily: "monospace",
                        fontWeight: "bold",
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        whiteSpace: "nowrap",
                        pointerEvents: "none",
                        textShadow: "0 0 10px rgba(255,68,68,1)",
                        background: "rgba(0,0,0,0.8)",
                        padding: "4px 8px",
                        borderRadius: "4px",
                        border: "1px solid rgba(255,68,68,0.6)",
                    }}
                >
                    📍 {label}
                </Html>
            </group>
        </group>
    );
}

// Globe grid lines
function GlobeGrid() {
    const lines = useMemo(() => {
        const result: THREE.Vector3[][] = [];

        // Latitude lines
        for (let lat = -60; lat <= 60; lat += 20) {
            const points: THREE.Vector3[] = [];
            for (let lng = 0; lng <= 360; lng += 5) {
                points.push(latLngToVector3(lat, lng, 1.002));
            }
            result.push(points);
        }

        // Longitude lines
        for (let lng = 0; lng < 360; lng += 20) {
            const points: THREE.Vector3[] = [];
            for (let lat = -90; lat <= 90; lat += 5) {
                points.push(latLngToVector3(lat, lng, 1.002));
            }
            result.push(points);
        }

        return result;
    }, []);

    return (
        <group>
            {lines.map((points, i) => (
                <Line key={i} points={points} color="#334455" lineWidth={0.5} transparent opacity={0.4} />
            ))}
        </group>
    );
}

// Simplified continent shapes
function Continents() {
    const continents = useMemo(() => {
        // India region
        const india: [number, number][] = [
            [8, 77], [12, 80], [17, 83], [22, 88], [26, 90], [28, 85], [32, 77],
            [35, 75], [32, 72], [28, 68], [23, 68], [18, 73], [12, 75], [8, 77]
        ];

        // Asia simplified
        const asia: [number, number][] = [
            [35, 25], [40, 50], [50, 60], [55, 80], [55, 100], [50, 130], [40, 130],
            [35, 120], [25, 120], [20, 110], [25, 100], [28, 90], [30, 80], [35, 25]
        ];

        // Africa
        const africa: [number, number][] = [
            [35, -5], [30, 32], [15, 42], [0, 42], [-15, 35], [-35, 20], [-35, 18],
            [-20, 13], [-5, 8], [5, -5], [15, -17], [35, -5]
        ];

        // Europe
        const europe: [number, number][] = [
            [36, -10], [45, -5], [55, 10], [70, 25], [60, 50], [45, 40], [36, -10]
        ];

        // North America
        const northAmerica: [number, number][] = [
            [70, -160], [55, -130], [40, -125], [25, -105], [30, -80], [45, -70],
            [55, -60], [70, -80], [70, -160]
        ];

        // South America
        const southAmerica: [number, number][] = [
            [10, -75], [-5, -80], [-20, -70], [-55, -70], [-50, -55], [-25, -45],
            [-5, -35], [5, -55], [10, -75]
        ];

        // Australia
        const australia: [number, number][] = [
            [-12, 130], [-25, 115], [-35, 120], [-35, 150], [-25, 153], [-12, 142], [-12, 130]
        ];

        return [india, asia, africa, europe, northAmerica, southAmerica, australia].map(
            continent => continent.map(([lat, lng]) => latLngToVector3(lat, lng, 1.003))
        );
    }, []);

    return (
        <group>
            {continents.map((points, i) => (
                <Line key={i} points={points} color="#66aaff" lineWidth={1.5} transparent opacity={0.6} />
            ))}
        </group>
    );
}

// Landmass fill (simplified dots)
function LandmassDots() {
    const dots = useMemo(() => {
        const positions: THREE.Vector3[] = [];

        // India dots
        for (let lat = 8; lat <= 35; lat += 3) {
            for (let lng = 68; lng <= 92; lng += 3) {
                if (lat > 8 && lat < 35 && lng > 70 && lng < 90) {
                    positions.push(latLngToVector3(lat, lng, 1.001));
                }
            }
        }

        return positions;
    }, []);

    return (
        <group>
            {dots.map((pos, i) => (
                <mesh key={i} position={pos}>
                    <sphereGeometry args={[0.008, 8, 8]} />
                    <meshBasicMaterial color="#4488cc" transparent opacity={0.3} />
                </mesh>
            ))}
        </group>
    );
}

// The Earth
function Earth() {
    const earthRef = useRef<THREE.Group>(null);
    const atmosphereRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (earthRef.current) {
            earthRef.current.rotation.y += 0.0004;
        }
        if (atmosphereRef.current) {
            const scale = 1.08 + Math.sin(state.clock.elapsedTime * 0.3) * 0.01;
            atmosphereRef.current.scale.setScalar(scale);
        }
    });

    return (
        <group ref={earthRef} rotation={[0.15, -1.4, 0]}>
            {/* Earth base sphere */}
            <Sphere args={[1, 64, 64]}>
                <meshStandardMaterial
                    color="#0a1628"
                    roughness={0.9}
                    metalness={0.1}
                />
            </Sphere>

            {/* Grid */}
            <GlobeGrid />

            {/* Continents */}
            <Continents />

            {/* India landmass dots */}
            <LandmassDots />

            {/* Inner atmosphere */}
            <mesh ref={atmosphereRef}>
                <sphereGeometry args={[1.03, 64, 64]} />
                <meshBasicMaterial
                    color="#4488ff"
                    transparent
                    opacity={0.05}
                    side={THREE.BackSide}
                />
            </mesh>

            {/* Outer atmosphere */}
            <mesh>
                <sphereGeometry args={[1.1, 64, 64]} />
                <meshBasicMaterial
                    color="#ff4444"
                    transparent
                    opacity={0.03}
                    side={THREE.BackSide}
                />
            </mesh>

            {/* Hyderabad marker */}
            <LocationMarker
                lat={17.3850}
                lng={78.4867}
                label="Hyderabad, India"
            />
        </group>
    );
}

// Main component
export function Globe3D({ className }: { className?: string }) {
    return (
        <div className={className}>
            <Canvas
                camera={{ position: [0, 0, 2.5], fov: 45 }}
                gl={{ antialias: true, alpha: true }}
                style={{ background: "transparent" }}
            >
                <ambientLight intensity={0.3} />
                <directionalLight position={[5, 3, 5]} intensity={0.8} color="#ffffff" />
                <pointLight position={[-5, -3, 5]} intensity={0.3} color="#4488ff" />

                <Earth />

                <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    autoRotate
                    autoRotateSpeed={0.12}
                    minPolarAngle={Math.PI / 3}
                    maxPolarAngle={Math.PI / 1.5}
                />
            </Canvas>
        </div>
    );
}
