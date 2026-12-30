import { Component, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Grid, OrbitControls } from '@react-three/drei';

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'WebGL scene error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="fallback">
          <div>
            <h2>Unable to render 3D scene</h2>
            <p>{this.state.message}</p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function Centerpiece() {
  const meshRef = useRef(null);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const step = Math.min(delta, 0.05);
    meshRef.current.rotation.y += step * 0.6;
    meshRef.current.rotation.x += step * 0.25;
  });

  return (
    <mesh ref={meshRef} position={[0, 1.15, 0]}>
      <icosahedronGeometry args={[0.9, 1]} />
      <meshStandardMaterial
        color="#38bdf8"
        roughness={0.35}
        metalness={0.25}
        flatShading
      />
    </mesh>
  );
}

function Scene() {
  return (
    <>
      <color attach="background" args={['#0d1117']} />
      <fog attach="fog" args={['#0d1117', 8, 22]} />

      <hemisphereLight args={['#dbeafe', '#1e293b', 0.8]} />
      <directionalLight position={[4, 6, 4]} intensity={1.8} />

      <Centerpiece />

      <Grid
        args={[16, 16]}
        cellSize={0.5}
        cellThickness={0.5}
        cellColor="#1f2937"
        sectionSize={2}
        sectionThickness={1}
        sectionColor="#334155"
        fadeDistance={16}
        fadeStrength={1}
        infiniteGrid
      />

      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.08}
        minDistance={2.5}
        maxDistance={12}
        maxPolarAngle={Math.PI * 0.49}
      />
    </>
  );
}

export default function App() {
  const [contextLost, setContextLost] = useState(false);

  return (
    <div className="app">
      <SceneErrorBoundary>
        {contextLost ? (
          <div className="fallback">
            <div>
              <h2>WebGL context lost</h2>
              <p>Close other heavy tabs or reload this page to restore rendering.</p>
            </div>
          </div>
        ) : (
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [3.6, 2.6, 4.4], fov: 45, near: 0.1, far: 50 }}
            gl={{ antialias: true, powerPreference: 'default' }}
            onCreated={({ gl }) => {
              const canvas = gl.domElement;
              canvas.addEventListener(
                'webglcontextlost',
                (event) => {
                  event.preventDefault();
                  setContextLost(true);
                },
                false
              );
              canvas.addEventListener(
                'webglcontextrestored',
                () => setContextLost(false),
                false
              );
            }}
          >
            <Scene />
          </Canvas>
        )}
      </SceneErrorBoundary>

      <div className="hud">
        <strong>threejs-lab</strong>
        <span>Drag to orbit · Scroll to zoom · Intel HD 520 friendly</span>
      </div>
    </div>
  );
}
