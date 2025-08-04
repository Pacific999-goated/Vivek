// Generate animated stars
function createStars() {
  const starsContainer = document.querySelector(".stars-container")
  const numberOfStars = 20

  for (let i = 0; i < numberOfStars; i++) {
    const star = document.createElement("div")
    star.className = "star"
    star.style.left = Math.random() * 100 + "%"
    star.style.top = Math.random() * 100 + "%"
    star.style.animationDelay = Math.random() * 3 + "s"
    starsContainer.appendChild(star)
  }
}

// Animate decorative emojis
function animateEmojis() {
  const emojis = document.querySelectorAll(".emoji")
  emojis.forEach((emoji, index) => {
    const delay = Number.parseInt(emoji.dataset.delay) || 0
    setTimeout(() => {
      emoji.style.animationDelay = "0s"
    }, delay)
  })
}

// Initialize secret page
document.addEventListener("DOMContentLoaded", () => {
  createStars()
  animateEmojis()

  // Add some interactive effects
  const sebastianAvatar = document.querySelector(".sebastian-avatar")
  if (sebastianAvatar) {
    sebastianAvatar.addEventListener("click", function () {
      this.style.animation = "none"
      setTimeout(() => {
        this.style.animation = "rotate 4s linear infinite, pulse 2s ease-in-out infinite"
      }, 100)
    })
  }

  // Add hover effect to quote box
  const quoteBox = document.querySelector(".quote-box")
  if (quoteBox) {
    quoteBox.addEventListener("mouseenter", function () {
      this.style.transform = "scale(1.05)"
    })

    quoteBox.addEventListener("mouseleave", function () {
      this.style.transform = "scale(1)"
    })
  }
})
