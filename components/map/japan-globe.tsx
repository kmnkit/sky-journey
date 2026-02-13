"use client";

import { Suspense, useMemo, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Shape, ExtrudeGeometry } from "three";
import { PrefectureMesh } from "@/components/map/prefecture-mesh";

interface GeoFeature {
  type: "Feature";
  properties: { id: string; name: string };
  geometry: {
    type: "Polygon" | "MultiPolygon";
    coordinates: number[][][] | number[][][][];
  };
}

interface JapanGlobeProps {
  visitedIds: Set<string>;
  onSelectPrefecture: (id: string) => void;
  className?: string;
}

function coordsToShape(coords: number[][]): Shape {
  const shape = new Shape();
  coords.forEach(([lng, lat], i) => {
    const x = (lng - 135) * 2;
    const y = (lat - 35) * 2;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  });
  shape.closePath();
  return shape;
}

function featureToGeometries(feature: GeoFeature): ExtrudeGeometry[] {
  const settings = { depth: 0.15, bevelEnabled: false };
  if (feature.geometry.type === "Polygon") {
    const coords = feature.geometry.coordinates as number[][][];
    return [new ExtrudeGeometry(coordsToShape(coords[0]), settings)];
  }
  const multiCoords = feature.geometry.coordinates as number[][][][];
  return multiCoords.map(
    (polygon) => new ExtrudeGeometry(coordsToShape(polygon[0]), settings),
  );
}

function JapanMap({ visitedIds, onSelectPrefecture }: Omit<JapanGlobeProps, "className">) {
  const [geojson, setGeojson] = useState<GeoFeature[] | null>(null);

  useEffect(() => {
    fetch("/data/japan.geojson")
      .then((r) => r.json())
      .then((data) => setGeojson(data.features));
  }, []);

  const prefectures = useMemo(() => {
    if (!geojson) return [];
    return geojson.map((feature) => ({
      id: feature.properties.id,
      geometries: featureToGeometries(feature),
    }));
  }, [geojson]);

  return (
    <group>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      {prefectures.map((pref) =>
        pref.geometries.map((geo, i) => (
          <PrefectureMesh
            key={`${pref.id}-${i}`}
            geometry={geo}
            prefectureId={pref.id}
            isVisited={visitedIds.has(pref.id)}
            onSelect={onSelectPrefecture}
          />
        )),
      )}
    </group>
  );
}

export function JapanGlobe({ visitedIds, onSelectPrefecture, className = "" }: JapanGlobeProps) {
  return (
    <div className={`h-[60vh] w-full ${className}`}>
      <Canvas camera={{ position: [0, 0, 20], fov: 45 }}>
        <Suspense fallback={null}>
          <JapanMap visitedIds={visitedIds} onSelectPrefecture={onSelectPrefecture} />
          <OrbitControls
            enablePan
            enableZoom
            enableRotate
            minDistance={8}
            maxDistance={40}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
