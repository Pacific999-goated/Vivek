// Konami Code Detection
const KONAMI_CODE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "KeyB",
  "KeyA",
]

const userInput = []
let konamiActivated = false

// Loading Screen
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loading-screen").style.display = "none"
    document.getElementById("main-content").classList.remove("hidden")

    // Start animations
    animateLetters()
    animateFriendCards()
  }, 2000)
})

// Animate letters in title
function animateLetters() {
  const letters = document.querySelectorAll(".letter")
  letters.forEach((letter, index) => {
    const delay = Number.parseInt(letter.dataset.delay)
    setTimeout(() => {
      letter.style.animationDelay = "0s"
      letter.style.opacity = "1"
      letter.style.transform = "translateY(0)"
    }, delay)
  })
}

// Animate friend cards
function animateFriendCards() {
  const cards = document.querySelectorAll(".friend-card")
  cards.forEach((card, index) => {
    const delay = Number.parseInt(card.dataset.delay)
    setTimeout(() => {
      card.style.animationDelay = "0s"
      card.style.opacity = "1"
      card.style.transform = "scale(1) rotate(0deg)"
    }, 2000 + delay)
  })
}

// Konami Code Detection
document.addEventListener("keydown", (event) => {
  if (konamiActivated) return

  userInput.push(event.code)

  // Keep only the last 10 keys
  if (userInput.length > KONAMI_CODE.length) {
    userInput.shift()
  }

  // Check if the sequence matches
  if (userInput.length === KONAMI_CODE.length) {
    const matches = userInput.every((key, index) => key === KONAMI_CODE[index])

    if (matches) {
      konamiActivated = true
      // Redirect to secret page
      window.location.href = "secret.html"
    }
  }
})

// Add some interactive effects
document.addEventListener("DOMContentLoaded", () => {
  // Add hover effects to friend cards
  const friendCards = document.querySelectorAll(".friend-card")
  friendCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "scale(1.05) translateY(-10px)"
    })

    card.addEventListener("mouseleave", function () {
      this.style.transform = "scale(1) translateY(0)"
    })
  })

  // Add click effect to CTA button
  const ctaButton = document.querySelector(".cta-button")
  if (ctaButton) {
    ctaButton.addEventListener("click", function () {
      this.style.transform = "scale(0.95)"
      setTimeout(() => {
        this.style.transform = "scale(1.05)"
      }, 100)
      setTimeout(() => {
        this.style.transform = "scale(1)"
      }, 200)
    })
  }
})
