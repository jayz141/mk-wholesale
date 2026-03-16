// MK Wholesale - Animations

export function initAnimations() {
  // Animate stats counter
  const stats = document.querySelectorAll('.stat-value')
  
  const animateCounter = (el, target) => {
    let current = 0
    const increment = target / 50
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        el.textContent = target
        clearInterval(timer)
      } else {
        el.textContent = Math.floor(current)
      }
    }, 30)
  }

  // Intersection Observer for stats
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
        entry.target.classList.add('counted')
        const target = parseInt(entry.target.dataset.count)
        animateCounter(entry.target, target)
      }
    })
  }, { threshold: 0.5 })

  stats.forEach(stat => statsObserver.observe(stat))

  // Scroll animations for sections
  const scrollElements = document.querySelectorAll('.feature-card, .product-card, .section-header')
  
  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1'
          entry.target.style.transform = 'translateY(0)'
        }, index * 100)
      }
    })
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' })

  scrollElements.forEach(el => {
    el.style.opacity = '0'
    el.style.transform = 'translateY(30px)'
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease'
    scrollObserver.observe(el)
  })

  // Smooth scroll for navigation
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute('href'))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    })
  })

  // Navigation background on scroll
  const nav = document.querySelector('.nav')
  let lastScroll = 0

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset
    
    if (currentScroll > 100) {
      nav.style.background = 'rgba(10, 10, 15, 0.95)'
    } else {
      nav.style.background = 'rgba(10, 10, 15, 0.8)'
    }
    
    lastScroll = currentScroll
  })
}
