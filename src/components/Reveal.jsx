import { motion } from 'motion/react'

export const EASE_OUT = [0.23, 1, 0.32, 1]

// Rises 14px and fades in the first time it scrolls into view.
// `i` is the position in a group, used for a 50ms stagger.
// Under reduced motion, <MotionConfig reducedMotion="user"> in App drops the movement
// and keeps only the fade.
export function Reveal({ as = 'div', i = 0, children, ...rest }) {
  const Comp = motion[as]
  return (
    <Comp
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -6% 0px' }}
      transition={{ duration: 0.28, ease: EASE_OUT, delay: i * 0.05 }}
      {...rest}
    >
      {children}
    </Comp>
  )
}
