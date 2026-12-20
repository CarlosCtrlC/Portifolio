import * as THREE from 'three'

export function iniciarCena(canvas: HTMLCanvasElement): void {
  const cena = new THREE.Scene()

  const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000,
  )
  camera.position.z = 5

  const renderizador = new THREE.WebGLRenderer({ canvas, alpha: true })
  renderizador.setSize(window.innerWidth, window.innerHeight)
  renderizador.setPixelRatio(Math.min(window.devicePixelRatio, 2))

  const quantidade = 1500
  const posicoes = new Float32Array(quantidade * 3)
  for (let i = 0; i < posicoes.length; i++) {
    posicoes[i] = (Math.random() - 0.5) * 20
  }

  const geometria = new THREE.BufferGeometry()
  geometria.setAttribute('position', new THREE.BufferAttribute(posicoes, 3))

  const material = new THREE.PointsMaterial({ color: 0x22d3ee, size: 0.03 })
  const particulas = new THREE.Points(geometria, material)
  cena.add(particulas)

  function animar(): void {
    particulas.rotation.y += 0.0005
    particulas.rotation.x += 0.0002
    renderizador.render(cena, camera)
    requestAnimationFrame(animar)
  }
  animar()

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderizador.setSize(window.innerWidth, window.innerHeight)
  })
}