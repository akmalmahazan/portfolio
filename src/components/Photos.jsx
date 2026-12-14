import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { useFancyPointer, useReducedMotionPref } from '../lib/media.js'
import { ColourBrush } from './ColourBrush.jsx'
import { Illustration } from './Illustrations.jsx'

const srcSet = (name, small, large) => `/img/${name}-${small}.webp ${small}w, /img/${name}-${large}.webp ${large}w`

// A background photograph that moves slower than the page, so it feels far away.
// With a mouse, moving over it brushes the photo's real colour back in.
export function Backdrop({ name, alt, height, sizes, priority }) {
  const ref = useRef(null)
  const still = useReducedMotionPref()
  const brush = useFancyPointer()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%'])
  return (
    <div className="photo" ref={ref}>
      <motion.div className="photo-layer" style={{ y: still ? '0%' : y, scale: 1.16 }}>
        <img
          sizes={sizes}
          srcSet={srcSet(name, 1280, 2560)}
          src={`/img/${name}-2560.webp`}
          width="2560"
          height={height}
          alt={alt}
          fetchPriority={priority ? 'high' : undefined}
          loading={priority ? undefined : 'lazy'}
        />
        {brush && <ColourBrush src={`/img/${name}-colour.webp`} />}
      </motion.div>
    </div>
  )
}

// My own pictures come up like a print in a developing tray:
// dark and grey as they enter the screen, full colour by the time you reach them.
export function Print({ className = '', ...img }) {
  const ref = useRef(null)
  const still = useReducedMotionPref()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.95', 'start 0.45'] })
  const filter = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ['grayscale(1) brightness(0.25)', 'grayscale(1) brightness(0.9)', 'grayscale(0) brightness(1)'],
  )
  return (
    <div className={`print ${className}`} ref={ref}>
      <motion.img loading="lazy" style={{ filter: still ? 'none' : filter }} {...img} />
    </div>
  )
}

// A project's screenshot if it has one, otherwise its drawing. Both are 16:9.
export function Preview({ project, sizes }) {
  const { id, image, imageAlt } = project
  if (!image) return <Illustration id={id} />
  return <Print srcSet={srcSet(image, 960, 1920)} sizes={sizes} src={`/img/${image}-1920.webp`} width="1920" height="1080" alt={imageAlt} />
}
