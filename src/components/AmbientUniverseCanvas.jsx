import { useEffect, useMemo, useRef } from "react"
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

function UniverseField({ isMobile, scrollRef, pointerRef }) {
  const fieldRef = useRef(null)
  const poly1Ref = useRef(null)
  const poly2Ref = useRef(null)
  const poly3Ref = useRef(null)

  const { starGeometry, constellationGeometry } = useMemo(() => {
    const rng = createRng(98173)
    const count = isMobile ? 160 : 340
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)

    const cCyan = new THREE.Color("#22d3ee")
    const cElectric = new THREE.Color("#3b9eff")
    const cViolet = new THREE.Color("#8b7cff")
    const cSnow = new THREE.Color("#e2ecff")

    const anchorNodes = []

    for (let i = 0; i < count; i += 1) {
      const x = (rng() - 0.5) * 26
      const y = (rng() - 0.5) * 22
      const z = -2 - rng() * 14
      positions[i * 3] = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = z

      if (i < (isMobile ? 18 : 30)) {
        anchorNodes.push(new THREE.Vector3(x, y, z))
      }

      const pick = rng()
      const c =
        pick < 0.35 ? cElectric : pick < 0.6 ? cCyan : pick < 0.82 ? cViolet : cSnow
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }

    const sGeo = new THREE.BufferGeometry()
    sGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    sGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3))

    // Subtle background neural constellation filaments
    const linePositions = []
    for (let i = 0; i < anchorNodes.length; i += 1) {
      for (let j = i + 1; j < anchorNodes.length; j += 1) {
        if (anchorNodes[i].distanceTo(anchorNodes[j]) < 5.2) {
          linePositions.push(
            anchorNodes[i].x,
            anchorNodes[i].y,
            anchorNodes[i].z,
            anchorNodes[j].x,
            anchorNodes[j].y,
            anchorNodes[j].z,
          )
        }
      }
    }

    const cGeo = new THREE.BufferGeometry()
    cGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linePositions, 3),
    )

    return { starGeometry: sGeo, constellationGeometry: cGeo }
  }, [isMobile])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const elapsed = state.clock.getElapsedTime()
    const scroll = scrollRef.current

    if (fieldRef.current) {
      fieldRef.current.rotation.y = THREE.MathUtils.damp(
        fieldRef.current.rotation.y,
        pointerRef.current.x * 0.06 + elapsed * 0.012,
        2.5,
        dt,
      )
      fieldRef.current.rotation.x = THREE.MathUtils.damp(
        fieldRef.current.rotation.x,
        -pointerRef.current.y * 0.04 + scroll * 0.12,
        2.5,
        dt,
      )
      fieldRef.current.position.y = THREE.MathUtils.damp(
        fieldRef.current.position.y,
        scroll * 2.2,
        3,
        dt,
      )
    }

    if (poly1Ref.current) {
      poly1Ref.current.rotation.x += dt * 0.09
      poly1Ref.current.rotation.y += dt * 0.12
      poly1Ref.current.position.y = 2.6 + Math.sin(elapsed * 0.4) * 0.35 - scroll * 1.4
    }

    if (poly2Ref.current) {
      poly2Ref.current.rotation.y -= dt * 0.1
      poly2Ref.current.rotation.z += dt * 0.08
      poly2Ref.current.position.y = -2.4 + Math.cos(elapsed * 0.35) * 0.3 + scroll * 1.6
    }

    if (poly3Ref.current) {
      poly3Ref.current.rotation.x -= dt * 0.07
      poly3Ref.current.rotation.z -= dt * 0.11
    }
  })

  return (
    <group ref={fieldRef}>
      <points geometry={starGeometry}>
        <pointsMaterial
          size={0.055}
          vertexColors
          transparent
          opacity={0.72}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      <lineSegments geometry={constellationGeometry}>
        <lineBasicMaterial
          color="#3b9eff"
          transparent
          opacity={0.1}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      {/* Distant Abstract Geometric Artifacts */}
      <mesh ref={poly1Ref} position={[-5.4, 2.6, -7]}>
        <octahedronGeometry args={[1.05, 0]} />
        <meshBasicMaterial
          color="#22d3ee"
          wireframe
          transparent
          opacity={0.14}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <mesh ref={poly2Ref} position={[5.6, -2.4, -8]}>
        <icosahedronGeometry args={[1.35, 0]} />
        <meshBasicMaterial
          color="#8b7cff"
          wireframe
          transparent
          opacity={0.12}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {!isMobile ? (
        <mesh ref={poly3Ref} position={[-4.5, -3.5, -10]} rotation={[0.5, 0.4, 0]}>
          <torusGeometry args={[1.4, 0.012, 8, 48]} />
          <meshBasicMaterial
            color="#3b9eff"
            transparent
            opacity={0.16}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ) : null}
    </group>
  )
}

export default function AmbientUniverseCanvas({ isMobile = false }) {
  const scrollRef = useRef(0)
  const pointerRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      )
      scrollRef.current = window.scrollY / maxScroll
    }

    const onPointerMove = (event) => {
      pointerRef.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -((event.clientY / window.innerHeight) * 2 - 1),
      }
    }

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("pointermove", onPointerMove)
    }
  }, [])

  return (
    <Canvas
      dpr={[1, 1.4]}
      camera={{ position: [0, 0, 5], fov: 55 }}
      gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
    >
      <UniverseField
        isMobile={isMobile}
        scrollRef={scrollRef}
        pointerRef={pointerRef}
      />
    </Canvas>
  )
}
