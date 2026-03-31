import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { FaCompress, FaExpand } from 'react-icons/fa'
import { getPanoramaUrl } from '../utils/helpers'
import './PanoramaViewer.css'

function PanoramaViewer({ panoramaUrl, hotspots = [] }) {
  const containerRef = useRef(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!containerRef.current || !panoramaUrl) return

    setIsLoading(true)

    const container = containerRef.current
    const width = container.clientWidth
    const height = container.clientHeight

    const scene = new THREE.Scene()

    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000)
    camera.position.set(0, 0, 0.1)

    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(width, height)
    container.appendChild(renderer.domElement)

    const textureLoader = new THREE.TextureLoader()
    textureLoader.crossOrigin = 'Anonymous'
    textureLoader.load(
      getPanoramaUrl(panoramaUrl),
      (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace
        const geometry = new THREE.SphereGeometry(500, 60, 40)
        geometry.scale(-1, 1, 1)

        const material = new THREE.MeshBasicMaterial({ map: texture })
        const sphere = new THREE.Mesh(geometry, material)
        scene.add(sphere)
        setIsLoading(false)
      },
      undefined,
      (error) => {
        console.error('Error loading panorama:', error)
        setIsLoading(false)
      }
    )

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableZoom = true
    controls.enablePan = false
    controls.enableDamping = true
    controls.dampingFactor = 0.05
    controls.autoRotate = false
    // Invert the drag direction since we are inside the sphere
    controls.rotateSpeed = -0.4

    let animationId
    const animate = () => {
      animationId = requestAnimationFrame(animate)
      controls.update()
      renderer.render(scene, camera)
    }

    animate()

    const handleResize = () => {
      const w = container.clientWidth
      const h = container.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', handleResize)
      controls.dispose()
      renderer.dispose()
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [panoramaUrl])

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  if (!panoramaUrl) {
    return (
      <div className="panorama-viewer">
        <div className="panorama-placeholder">
          <span>360° view not available</span>
        </div>
      </div>
    )
  }

  return (
    <div className="panorama-viewer" ref={containerRef}>
      {isLoading && (
        <div className="panorama-loading">
          <div className="spinner"></div>
          <span>Loading 360° view...</span>
        </div>
      )}
      <button className="fullscreen-btn" onClick={toggleFullscreen}>
        {isFullscreen ? <FaCompress /> : <FaExpand />}
      </button>
      <div className="panorama-hint">
        Click and drag to look around
      </div>
    </div>
  )
}

export default PanoramaViewer
