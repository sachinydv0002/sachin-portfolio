import { useEffect, useRef } from 'react'

function createSeededRandom(seed) {
  let value = seed >>> 0
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0
    return value / 4294967296
  }
}

function waveHeight(x, z, time, mouseX, mouseY) {
  let height =
    Math.sin(x * 0.31 + time * 0.42 + Math.sin(z * 0.28 + time * 0.12) * 0.85) * 1.48 +
    Math.sin(x * 0.14 - z * 0.42 - time * 0.21) * 1.02 +
    Math.cos(z * 0.55 + x * 0.08 + time * 0.33) * 0.66 +
    Math.sin((x + z * 0.8) * 0.21 - time * 0.15) * 0.50

  const dx = x - mouseX
  const dz = z - mouseY
  const influence = Math.exp(-(dx * dx + dz * dz) * 0.018)
  height += influence * 0.58
  return height
}

function createParticleWave(canvas, THREE) {
  let renderer
  try {
    const context = canvas.getContext('webgl2') || canvas.getContext('webgl')
    if (!context) {
      canvas.classList.add('particle-wave__canvas--unavailable')
      return undefined
    }
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: 'low-power',
    })
  } catch {
    canvas.classList.add('particle-wave__canvas--unavailable')
    return undefined
  }

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100)
  camera.position.set(0, 9.5, 17.5)
  camera.lookAt(0, 0.35, 0)

  let isMobile = window.matchMedia('(max-width: 700px)').matches
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let motionReduced = reducedMotion.matches
  let isVisible = !document.hidden
  let frameId = 0
  let startTime = 0
  let mouseX = 100
  let mouseY = 100

  const filaments = []
  const filamentData = []

  const surfaceGeometry = new THREE.PlaneGeometry(
    36,
    29,
    isMobile ? 76 : 168,
    isMobile ? 58 : 128,
  )
  const surfaceMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(100, 100) },
    },
    vertexShader: `
      uniform float uTime;
      uniform vec2 uMouse;
      varying float vHeight;
      varying float vDistance;
      void main() {
        vec3 terrain = position;
        float x = position.x;
        float z = position.y;
        float wave =
          sin(x * 0.31 + uTime * 0.42 + sin(z * 0.28 + uTime * 0.12) * 0.85) * 1.48
          + sin(x * 0.14 - z * 0.42 - uTime * 0.21) * 1.02
          + cos(z * 0.55 + x * 0.08 + uTime * 0.33) * 0.66
          + sin((x + z * 0.8) * 0.21 - uTime * 0.15) * 0.50;
        vec2 delta = vec2(x, z) - uMouse;
        wave += exp(-dot(delta, delta) * 0.018) * 0.58;
        terrain.z = wave;
        vHeight = wave;
        vDistance = clamp((z + 11.5) / 23.0, 0.0, 1.0);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(terrain, 1.0);
      }
    `,
    fragmentShader: `
      varying float vHeight;
      varying float vDistance;
      void main() {
        float crest = smoothstep(0.15, 1.8, vHeight);
        float trough = smoothstep(-1.8, -0.15, vHeight);
        float ripple = pow(max(0.0, sin(vHeight * 4.2 + vDistance * 5.0)), 10.0);
        vec3 deepNavy = vec3(0.045, 0.15, 0.24);
        vec3 oceanBlue = vec3(0.10, 0.40, 0.54);
        vec3 cyanLight = vec3(0.08, 0.65, 0.68);
        vec3 color = mix(deepNavy, oceanBlue, 0.38 + vDistance * 0.42);
        color = mix(color, cyanLight, crest * 0.62);
        color = mix(color, deepNavy, trough * 0.18);
        color += vec3(0.025, 0.18, 0.20) * ripple;
        float alpha = mix(0.88, 0.56, vDistance);
        gl_FragColor = vec4(color, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  })
  const surface = new THREE.Mesh(surfaceGeometry, surfaceMaterial)
  surface.rotation.x = -Math.PI / 2
  surface.position.y = -0.2
  surface.renderOrder = 0
  scene.add(surface)

  function rebuildFilaments() {
    for (const item of filaments) {
      scene.remove(item.line)
      item.geometry.dispose()
      item.material.dispose()
    }
    filaments.length = 0
    filamentData.length = 0

    const lineCount = isMobile ? 48 : 112
    const pointCount = isMobile ? 112 : 220

    for (let line = 0; line < lineCount; line += 1) {
      const t = line / (lineCount - 1)
      const z = -13 + t * 26
      const phase = line * 0.73
      const amplitude = 0.92 + (1 - Math.abs(t - 0.5) * 1.15) * 0.36
      const foreground = t > 0.68 ? 1 : t < 0.32 ? 0.45 : 0.72
      const positions = new Float32Array(pointCount * 3)
      const geometry = new THREE.BufferGeometry()
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

      const material = new THREE.LineBasicMaterial({
        color: line % 4 === 0 ? 0x67e8f9 : line % 3 === 0 ? 0x2dd4bf : 0x38bdf8,
        transparent: true,
        opacity: isMobile ? 0.28 : 0.14 + foreground * 0.19,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })

      const lineObject = new THREE.Line(geometry, material)
      lineObject.frustumCulled = false
      lineObject.renderOrder = 1
      scene.add(lineObject)
      filaments.push({ line: lineObject, geometry, material })
      filamentData.push({ z, phase, amplitude, foreground, pointCount })
    }
  }

  rebuildFilaments()

  const random = createSeededRandom(82461)
  const particleCount = isMobile ? 800 : 3200
  const particlePositions = new Float32Array(particleCount * 3)
  const particleSizes = new Float32Array(particleCount)
  const particlePhases = new Float32Array(particleCount)
  const particleDepth = new Float32Array(particleCount)
  const particleOriginX = new Float32Array(particleCount)
  const particleOriginZ = new Float32Array(particleCount)

  for (let i = 0; i < particleCount; i += 1) {
    particleOriginX[i] = (random() - 0.5) * 34
    particleOriginZ[i] = (random() - 0.5) * 22
    particlePositions[i * 3] = particleOriginX[i]
    particlePositions[i * 3 + 1] = 0
    particlePositions[i * 3 + 2] = particleOriginZ[i]
    particleSizes[i] = 2.5 + random() * 4.5
    particlePhases[i] = random() * Math.PI * 2
    particleDepth[i] = random()
  }

  const particleGeometry = new THREE.BufferGeometry()
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3))
  particleGeometry.setAttribute('aSize', new THREE.BufferAttribute(particleSizes, 1))

  const particleMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uPixelRatio: { value: 1 },
    },
    vertexShader: `
      attribute float aSize;
      uniform float uPixelRatio;
      varying float vDepth;
      void main() {
        vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
        vDepth = clamp((-viewPosition.z - 8.0) / 22.0, 0.0, 1.0);
        gl_PointSize = clamp(aSize * uPixelRatio * (30.0 / -viewPosition.z), 2.0, 14.0);
        gl_Position = projectionMatrix * viewPosition;
      }
    `,
    fragmentShader: `
      varying float vDepth;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float glow = 1.0 - smoothstep(0.08, 0.5, d);
        float core = 1.0 - smoothstep(0.0, 0.18, d);
        vec3 cyan = vec3(0.40, 0.91, 0.98);
        vec3 blue = vec3(0.22, 0.74, 0.94);
        vec3 color = mix(cyan, blue, vDepth);
        gl_FragColor = vec4(color, (glow * 0.68 + core * 0.92) * mix(0.6, 1.0, 1.0 - vDepth));
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })

  const particles = new THREE.Points(particleGeometry, particleMaterial)
  particles.frustumCulled = false
  particles.renderOrder = 2
  scene.add(particles)

  function updateFilaments(time) {
    surfaceMaterial.uniforms.uTime.value = time
    surfaceMaterial.uniforms.uMouse.value.set(mouseX, mouseY)
    filaments.forEach((item, index) => {
      const data = filamentData[index]
      const position = item.geometry.getAttribute('position')
      const values = position.array

      for (let point = 0; point < data.pointCount; point += 1) {
        const p = point / (data.pointCount - 1)
        const x = -17 + p * 34
          const z = data.z
            + Math.sin(x * 0.21 + data.phase * 0.7 + time * 0.20) * 1.8
            + Math.sin(x * 0.10 - data.phase + time * 0.11) * 1.1
        let y =
          waveHeight(x, z, time + data.phase * 0.025, mouseX, mouseY) * data.amplitude

        y += Math.sin(p * 12.0 + time * 0.5 + data.phase) * 0.18
        y -= 0.35 + (1 - data.foreground) * 0.95

        const offset = point * 3
        values[offset] = x
        values[offset + 1] = y
        values[offset + 2] = z
      }
      position.needsUpdate = true
    })
  }

  function updateParticles(time) {
    const positions = particleGeometry.getAttribute('position').array
    for (let i = 0; i < particleCount; i += 1) {
      const offset = i * 3
      let x = particleOriginX[i] + time * (1.0 + particleDepth[i] * 1.4)
      x = ((x + 17) % 34 + 34) % 34 - 17
      const z = particleOriginZ[i] + Math.sin(time * 0.32 + particlePhases[i]) * 0.22

      const baseWave = waveHeight(x, z, time + particlePhases[i] * 0.08, mouseX, mouseY)
      const cursorDx = x - mouseX
      const cursorDz = z - mouseY
      const cursorInfluence = Math.exp(-(cursorDx * cursorDx + cursorDz * cursorDz) * 0.035)

      positions[offset] = x + cursorDx * cursorInfluence * 0.018
      positions[offset + 1] =
        baseWave * 0.88 +
        Math.sin(time * 0.7 + particlePhases[i]) * (0.18 + particleDepth[i] * 0.25) +
        ((particleDepth[i] - 0.28) * 1.15)
      positions[offset + 2] = z + cursorDz * cursorInfluence * 0.018
    }
    particleGeometry.getAttribute('position').needsUpdate = true
  }

  const resize = () => {
    const width = Math.max(window.innerWidth, 1)
    const height = Math.max(window.innerHeight, 1)
    const nextIsMobile = width <= 700

    camera.aspect = width / height
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, nextIsMobile ? 1 : 1.5))
    renderer.setSize(width, height, false)
    particleMaterial.uniforms.uPixelRatio.value = renderer.getPixelRatio()

    if (nextIsMobile !== isMobile) {
      isMobile = nextIsMobile
      rebuildFilaments()
    }
  }

  const renderFrame = (timestamp) => {
    frameId = 0
    if (!isVisible) return
    if (!startTime) startTime = timestamp
    if (!motionReduced) {
      const time = (timestamp - startTime) * 0.00024
      updateFilaments(time)
      updateParticles(time)
      renderer.render(scene, camera)
      frameId = requestAnimationFrame(renderFrame)
    } else {
      updateFilaments(0.4)
      updateParticles(0.4)
      renderer.render(scene, camera)
    }
  }

  const handlePointerMove = (event) => {
    mouseX = ((event.clientX / window.innerWidth) - 0.5) * 24
    mouseY = ((event.clientY / window.innerHeight) - 0.5) * 14
  }

  const handlePointerUp = (event) => {
    if (event.pointerType === 'touch') {
      mouseX = 100
      mouseY = 100
    }
  }

  const handlePointerLeave = () => {
    mouseX = 100
    mouseY = 100
  }

  const handleVisibility = () => {
    isVisible = !document.hidden
    if (frameId) cancelAnimationFrame(frameId)
    frameId = 0
    if (isVisible) frameId = requestAnimationFrame(renderFrame)
  }

  const handleMotion = (event) => {
    motionReduced = event.matches
    if (frameId) cancelAnimationFrame(frameId)
    frameId = 0
    frameId = requestAnimationFrame(renderFrame)
  }

  resize()
  window.addEventListener('resize', resize, { passive: true })
  window.addEventListener('pointermove', handlePointerMove, { passive: true })
  window.addEventListener('pointerup', handlePointerUp, { passive: true })
  window.addEventListener('pointercancel', handlePointerUp, { passive: true })
  window.addEventListener('pointerleave', handlePointerLeave)
  document.addEventListener('visibilitychange', handleVisibility)
  reducedMotion.addEventListener('change', handleMotion)

  frameId = requestAnimationFrame(renderFrame)

  return () => {
    if (frameId) cancelAnimationFrame(frameId)
    window.removeEventListener('resize', resize)
    window.removeEventListener('pointermove', handlePointerMove)
    window.removeEventListener('pointerup', handlePointerUp)
    window.removeEventListener('pointercancel', handlePointerUp)
    window.removeEventListener('pointerleave', handlePointerLeave)
    document.removeEventListener('visibilitychange', handleVisibility)
    reducedMotion.removeEventListener('change', handleMotion)
    filaments.forEach((item) => {
      item.geometry.dispose()
      item.material.dispose()
    })
    particleGeometry.dispose()
    particleMaterial.dispose()
    surfaceGeometry.dispose()
    surfaceMaterial.dispose()
    renderer.dispose()
  }
}

export default function ParticleWave() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    let disposed = false
    let disposeScene

    import('three')
      .then((THREE) => {
        if (!disposed) disposeScene = createParticleWave(canvas, THREE)
      })
      .catch(() => canvas.classList.add('particle-wave__canvas--unavailable'))

    return () => {
      disposed = true
      if (disposeScene) disposeScene()
    }
  }, [])

  return (
    <div className="particle-wave" aria-hidden="true">
      <canvas ref={canvasRef} className="particle-wave__canvas" />
    </div>
  )
}
