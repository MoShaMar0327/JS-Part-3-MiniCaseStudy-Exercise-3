// Grab login form fields and modal elements (safe across pages that may not have all of them)
const loginForm = document.getElementById("login-form")
const usernameInput = document.getElementById("uname")
const passwordInput = document.getElementById("pwd")
const modal = document.querySelector(".modal")
const modalMessage = modal ? modal.querySelector("p") : null

// Hide modal by default since style.css does not define a hidden or .active state
if (modal) {
  modal.style.display = "none"
}

// Expected credentials for basic client-side authentication
const validUsername = "John Doe"
const validPassword = "HughJass420"

// Displays the modal and updates its message text if provided
function showModal(message) {
  if (!modal) return

  if (modalMessage && message) {
    modalMessage.textContent = message
  }

  modal.style.display = "block"
}

// Hides the modal, clears the password field, and returns focus to the username input
function dismissModal() {
  if (!modal) return

  modal.style.display = "none"

  if (usernameInput) usernameInput.focus()
  if (usernameInput) usernameInput.value = ""
  if (passwordInput) passwordInput.value = ""
}

// Checks whether entered username and password match the expected values
function verifyCredentials(username, password) {
  return username === validUsername && password === validPassword
}

// Prevents default form submission, validates inputs, and handles login success or failure
function validateLogin(event) {
  if (event) {
    event.preventDefault()
  }

  if (!usernameInput || !passwordInput) return false

  const username = usernameInput.value.trim()
  const password = passwordInput.value

  if (!username || !password) {
    showModal("Please enter both a username and a password.")
    return false
  }

  if (verifyCredentials(username, password)) {
    if (modal) {
      modal.style.display = "none"
    }
    window.location.href = "index.html"
    return true
  }

  showModal("Incorrect username or password")
  return false
}

if (loginForm) {
  loginForm.addEventListener("submit", validateLogin)
}

// Tracks whether the sidebar navigation is currently expanded
let isNavOpen = false

// Toggles the sidebar width, link visibility, and toggle button rotation via inline styles
function toggleNav() {
  const sidebar = document.querySelector(".nav-sidebar")
  const toggleBtn = document.querySelector(".btn-toggle-nav")

  if (!sidebar) return

  const navList = sidebar.querySelector("ul")
  isNavOpen = !isNavOpen

  sidebar.style.width = isNavOpen ? "240px" : "50px"

  if (navList) {
    navList.style.visibility = isNavOpen ? "visible" : "hidden"
    navList.style.overflow = isNavOpen ? "visible" : "hidden"
  }

  if (toggleBtn) {
    toggleBtn.style.transform = isNavOpen ? "rotate(90deg)" : "rotate(0deg)"
  }
}