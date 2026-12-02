import { onMounted, onUnmounted } from 'vue'

export function useScrollReveal() {
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    document.documentElement.classList.add('scroll-reveal-ready')

    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('revealed'))
      return
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            // Una vez revelado, dejamos de observarlo
            observer?.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.03,
        rootMargin: '0px 0px 12% 0px',
      }
    )

    // Observa todos los elementos con atributo data-reveal
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      observer?.observe(el)
    })
  })

  onUnmounted(() => {
    observer?.disconnect()
  })
}
