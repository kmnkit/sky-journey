"use client";

import { useState, useRef } from "react";
import { type Mesh, type ExtrudeGeometry } from "three";
import { type ThreeEvent } from "@react-three/fiber";
import { JAL_COLORS } from "@/lib/constants";

interface PrefectureMeshProps {
  geometry: ExtrudeGeometry;
  prefectureId: string;
  isVisited: boolean;
  onSelect: (prefectureId: string) => void;
}

export function PrefectureMesh({
  geometry,
  prefectureId,
  isVisited,
  onSelect,
}: PrefectureMeshProps) {
  const meshRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const color = isVisited
    ? JAL_COLORS.red
    : hovered
      ? "#CCCCCC"
      : "#E5E5E5";

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelect(prefectureId);
  };

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      onClick={handleClick}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <meshStandardMaterial
        color={color}
        metalness={0.1}
        roughness={0.8}
      />
    </mesh>
  );
}
