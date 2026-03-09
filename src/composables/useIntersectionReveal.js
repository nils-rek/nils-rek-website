import { onMounted, onUnmounted } from 'vue'

export function useIntersectionReveal(rootRef) {
  let observer = null

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.15 }
    )

    const root = rootRef?.value || document
    const elements = root.querySelectorAll('.reveal')
    elements.forEach((el) => observer.observe(el))
  })

  onUnmounted(() => {
    observer?.disconnect()
  })
}
