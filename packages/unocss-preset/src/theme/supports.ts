import type { Theme } from './types'

export const supports = {
  grid: '(display: grid)',
  timeline: '(animation-timeline: scroll())',
} satisfies Theme['supports']
