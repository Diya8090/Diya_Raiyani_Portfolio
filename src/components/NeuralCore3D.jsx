import { useMemo, useRef, useState } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import * as THREE from "three"

function createRng(seed) {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const coreVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vPos;
  uniform float uTime;

  void main() {
    vPos = position;
    float wave = sin(position.x * 3.8 + uTime * 1.4) * cos(position.y * 3.8 - uTime * 1.1) * 0.032;
    vec3 displaced = position + normal * wave;
    vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPos = viewMatrix * worldPos;
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`

const coreFragmentShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vPos;
  uniform float uTime;
  uniform float uHover;

  void main() {
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), normalize(vViewDir)), 0.0), 2.3);
    float pattern = sin(vPos.x * 5.0 + uTime * 1.6) * sin(vPos.y * 5.0 - uTime * 1.3) * sin(vPos.z * 5.0 + uTime);
    vec3 deepNavy = vec3(0.04, 0.11, 0.28);
    vec3 electric = vec3(0.23, 0.62, 1.0);
    vec3 cyan = vec3(0.13, 0.83, 0.93);
    vec3 violet = vec3(0.55, 0.48, 1.0);

    vec3 base = mix(deepNavy, electric, 0.35 + 0.25 * pattern);
    vec3 rimColor = mix(cyan, violet, 0.4 + 0.4 * sin(uTime * 0.8 + vPos.y * 2.0));
    vec3 color = mix(base, rimColor, fresnel * (0.9 + uHover * 0.35));
    color += vec3(0.85, 0.96, 1.0) * pow(fresnel, 4.2) * (0.65 + uHover * 0.3);

    gl_FragColor = vec4(color, 0.92);
  }
`

function NeuralCoreAssembly({ pointerRef, hovered, isMobile }) {
  const rootRef = useRef(null)
  const coreMeshRef = useRef(null)
  const coreShaderRef = useRef(null)
  const innerCageRef = useRef(null)
  const ring1Ref = useRef(null)
  const ring2Ref = useRef(null)
  const ring3Ref = useRef(null)
  const particlesRef = useRef(null)
  const pulsesRef = useRef(null)
  const nodesGroupRef = useRef(null)
  const hoverTargetRef = useRef(0)

  const coreUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uHover: { value: 0 },
    }),
    [],
  )

  const { nodes, edges, edgeGeometry, pulseCount, particleGeometry } = useMemo(() => {
    const rng = createRng(202604)
    const nodeCount = isMobile ? 16 : 24
    const goldenAngle = Math.PI * (3 - Math.sqrt(5))
    const generatedNodes = []

    for (let i = 0; i < nodeCount; i += 1) {
      const y = 1 - (i / (nodeCount - 1)) * 2
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y))
      const theta = goldenAngle * i
      const shell = i % 3 === 0 ? 1.48 : i % 3 === 1 ? 1.85 : 2.18
      const pos = new THREE.Vector3(
        Math.cos(theta) * radiusAtY * shell,
        y * shell * 0.92,
        Math.sin(theta) * radiusAtY * shell,
      )
      const palette = ["#22d3ee", "#3b9eff", "#8b7cff", "#e0f2fe"]
      generatedNodes.push({
        pos,
        scale: i % 4 === 0 ? 0.068 : 0.048 + rng() * 0.02,
        color: palette[i % palette.length],
        phase: rng() * Math.PI * 2,
      })
    }

    const generatedEdges = []
    const positions = []
    const colors = []
    const cyanColor = new THREE.Color("#22d3ee")
    const electricColor = new THREE.Color("#3b9eff")
    const violetColor = new THREE.Color("#8b7cff")

    for (let i = 0; i < generatedNodes.length; i += 1) {
      // Connect each node to nearest neighbors
      const distances = []
      for (let j = i + 1; j < generatedNodes.length; j += 1) {
        distances.push({
          index: j,
          dist: generatedNodes[i].pos.distanceTo(generatedNodes[j].pos),
        })
      }
      distances.sort((a, b) => a.dist - b.dist)
      const neighborLimit = Math.min(2, distances.length)
      for (let k = 0; k < neighborLimit; k += 1) {
        const target = distances[k]
        if (target.dist < 2.25) {
          const from = generatedNodes[i].pos
          const to = generatedNodes[target.index].pos
          generatedEdges.push({ from, to, speed: 0.35 + rng() * 0.45, offset: rng() })
          positions.push(from.x, from.y, from.z, to.x, to.y, to.z)
          const cA = i % 2 === 0 ? cyanColor : electricColor
          const cB = target.index % 2 === 0 ? violetColor : electricColor
          colors.push(cA.r, cA.g, cA.b, cB.r, cB.g, cB.b)
        }
      }

      // Connect inner shell nodes directly to center core
      if (i % 3 === 0) {
        const from = new THREE.Vector3(0, 0, 0)
        const to = generatedNodes[i].pos
        generatedEdges.push({ from, to, speed: 0.55 + rng() * 0.3, offset: rng() })
        positions.push(0, 0, 0, to.x, to.y, to.z)
        colors.push(cyanColor.r, cyanColor.g, cyanColor.b, violetColor.r, violetColor.g, violetColor.b)
      }
    }

    const lineGeo = new THREE.BufferGeometry()
    lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3))
    lineGeo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3))

    // Ambient floating data dust around neural core
    const count = isMobile ? 90 : 180
    const pPositions = new Float32Array(count * 3)
    const pColors = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      const r = 1.3 + rng() * 2.1
      const theta = rng() * Math.PI * 2
      const phi = Math.acos(2 * rng() - 1)
      pPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pPositions[i * 3 + 1] = r * Math.cos(phi) * 0.85
      pPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)

      const pick = rng()
      const c = pick < 0.45 ? cyanColor : pick < 0.8 ? electricColor : violetColor
      pColors[i * 3] = c.r
      pColors[i * 3 + 1] = c.g
      pColors[i * 3 + 2] = c.b
    }

    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3))
    pGeo.setAttribute("color", new THREE.BufferAttribute(pColors, 3))

    return {
      nodes: generatedNodes,
      edges: generatedEdges,
      edgeGeometry: lineGeo,
      pulseCount: Math.min(18, generatedEdges.length),
      particleGeometry: pGeo,
    }
  }, [isMobile])

  const tempMatrix = useMemo(() => new THREE.Matrix4(), [])
  const tempPos = useMemo(() => new THREE.Vector3(), [])
  const tempScale = useMemo(() => new THREE.Vector3(), [])
  const tempQuat = useMemo(() => new THREE.Quaternion(), [])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const elapsed = state.clock.getElapsedTime()

    hoverTargetRef.current = THREE.MathUtils.damp(
      hoverTargetRef.current,
      hovered ? 1 : 0,
      4.5,
      dt,
    )

    if (coreShaderRef.current) {
      coreShaderRef.current.uniforms.uTime.value = elapsed
      coreShaderRef.current.uniforms.uHover.value = hoverTargetRef.current
    }

    if (rootRef.current) {
      const targetRotY = pointerRef.current.x * 0.42
      const targetRotX = -pointerRef.current.y * 0.28
      rootRef.current.rotation.y = THREE.MathUtils.damp(
        rootRef.current.rotation.y,
        targetRotY + elapsed * 0.14,
        3.5,
        dt,
      )
      rootRef.current.rotation.x = THREE.MathUtils.damp(
        rootRef.current.rotation.x,
        targetRotX + Math.sin(elapsed * 0.35) * 0.06,
        3.5,
        dt,
      )
      rootRef.current.position.y = Math.sin(elapsed * 0.9) * 0.08
    }

    if (coreMeshRef.current) {
      const pulse = 1 + Math.sin(elapsed * 2.2) * 0.025 + hoverTargetRef.current * 0.04
      coreMeshRef.current.scale.setScalar(pulse)
      coreMeshRef.current.rotation.y -= dt * 0.22
    }

    if (innerCageRef.current) {
      innerCageRef.current.rotation.y += dt * 0.34
      innerCageRef.current.rotation.z -= dt * 0.18
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += dt * (0.28 + hoverTargetRef.current * 0.15)
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= dt * (0.22 + hoverTargetRef.current * 0.12)
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x += dt * 0.14
      ring3Ref.current.rotation.z += dt * 0.19
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y -= dt * 0.06
      particlesRef.current.rotation.x = Math.sin(elapsed * 0.25) * 0.08
    }

    if (nodesGroupRef.current) {
      nodesGroupRef.current.children.forEach((child, index) => {
        const node = nodes[index]
        if (!node) return
        const s = 1 + Math.sin(elapsed * 2.4 + node.phase) * 0.16
        child.scale.setScalar(s)
      })
    }

    if (pulsesRef.current) {
      for (let i = 0; i < pulseCount; i += 1) {
        const edge = edges[i]
        const t = (elapsed * edge.speed + edge.offset) % 1
        tempPos.lerpVectors(edge.from, edge.to, t)
        const scaleVal = Math.sin(t * Math.PI) * (0.036 + hoverTargetRef.current * 0.012)
        tempScale.setScalar(Math.max(0.001, scaleVal))
        tempMatrix.compose(tempPos, tempQuat, tempScale)
        pulsesRef.current.setMatrixAt(i, tempMatrix)
      }
      pulsesRef.current.instanceMatrix.needsUpdate = true
    }
  })

  return (
    <group ref={rootRef}>
      {/* Central Glowing Energy Core */}
      <mesh ref={coreMeshRef}>
        <sphereGeometry args={[0.72, 48, 48]} />
        <shaderMaterial
          ref={coreShaderRef}
          vertexShader={coreVertexShader}
          fragmentShader={coreFragmentShader}
          uniforms={coreUniforms}
          transparent
        />
      </mesh>

      {/* Volumetric Outer Rim Halo */}
      <mesh scale={1.16}>
        <sphereGeometry args={[0.72, 32, 32]} />
        <meshBasicMaterial
          color="#22d3ee"
          transparent
          opacity={hovered ? 0.16 : 0.1}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Inner Crystalline Energy Lattice */}
      <mesh ref={innerCageRef}>
        <icosahedronGeometry args={[0.96, 1]} />
        <meshBasicMaterial
          color="#3b9eff"
          wireframe
          transparent
          opacity={0.28}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Rotating Orbital Rings */}
      <group ref={ring1Ref} rotation={[Math.PI / 2.7, 0.35, 0]}>
        <mesh>
          <torusGeometry args={[1.55, 0.009, 12, 96]} />
          <meshBasicMaterial
            color="#22d3ee"
            transparent
            opacity={0.62}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <mesh position={[1.55, 0, 0]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshBasicMaterial color="#e0f2fe" />
        </mesh>
      </group>

      <group ref={ring2Ref} rotation={[-Math.PI / 3.2, -0.52, 0.4]}>
        <mesh>
          <torusGeometry args={[1.92, 0.008, 12, 110]} />
          <meshBasicMaterial
            color="#8b7cff"
            transparent
            opacity={0.5}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <mesh position={[-1.92, 0, 0]}>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshBasicMaterial color="#8b7cff" />
        </mesh>
      </group>

      <group ref={ring3Ref} rotation={[0.95, 0.9, -0.35]}>
        <mesh>
          <torusGeometry args={[2.28, 0.006, 10, 120]} />
          <meshBasicMaterial
            color="#3b9eff"
            transparent
            opacity={0.34}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      {/* Neural Filaments */}
      <lineSegments geometry={edgeGeometry}>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={hovered ? 0.56 : 0.36}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      {/* Orbiting Neural Nodes */}
      <group ref={nodesGroupRef}>
        {nodes.map((node, index) => (
          <mesh key={index} position={node.pos}>
            <sphereGeometry args={[node.scale, 14, 14]} />
            <meshStandardMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={1.6}
              roughness={0.2}
              metalness={0.3}
            />
          </mesh>
        ))}
      </group>

      {/* Traveling Synaptic Signal Pulses */}
      <instancedMesh ref={pulsesRef} args={[null, null, pulseCount]}>
        <sphereGeometry args={[1, 10, 10]} />
        <meshBasicMaterial
          color="#e0f2fe"
          transparent
          opacity={0.95}
          blending={THREE.AdditiveBlending}
        />
      </instancedMesh>

      {/* Floating Ambient Particles */}
      <points ref={particlesRef} geometry={particleGeometry}>
        <pointsMaterial
          size={0.032}
          vertexColors
          transparent
          opacity={0.78}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  )
}

export default function NeuralCore3D({ isMobile = false }) {
  const pointerRef = useRef({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1
    const y = -(((event.clientY - rect.top) / rect.height) * 2 - 1)
    pointerRef.current = { x, y }
  }

  const handlePointerLeave = () => {
    setHovered(false)
    pointerRef.current = { x: 0, y: 0 }
  }

  return (
    <div
      className="relative h-[340px] w-full sm:h-[430px] lg:h-[490px]"
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={handlePointerLeave}
      aria-label="Interactive 3D AI Neural Core visualization"
      role="img"
    >
      <Canvas
        dpr={[1, isMobile ? 1.5 : 2]}
        camera={{ position: [0, 0, 5.75], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.45} />
        <pointLight position={[3, 3, 4]} intensity={2.2} color="#22d3ee" />
        <pointLight position={[-3, -2, 3]} intensity={1.8} color="#8b7cff" />
        <pointLight position={[0, 0, 2]} intensity={1.4} color="#3b9eff" />
        <NeuralCoreAssembly
          pointerRef={pointerRef}
          hovered={hovered}
          isMobile={isMobile}
        />
      </Canvas>
    </div>
  )
}
