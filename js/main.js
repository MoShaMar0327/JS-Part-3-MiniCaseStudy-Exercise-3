// Grab login form fields and modal elements (safe across pages that may not have all of them)
const loginForm = document.getElementById("login-form")
const usernameInput = document.getElementById("uname")
const passwordInput = document.getElementById("pwd")
const modal = document.querySelector(".modal")
const modalMessage = modal ? modal.querySelector("p") : null

// Expected credentials for basic client-side authentication
const validUsername = "John Doe"
const validPassword = "HughJass420"

// Displays the modal and updates its message text if provided
function showModal(message){

  // Stop if this page does not contain a .modal element
  if (!modal) return

  // Update the modal paragraph text when a custom message is passed
  if (modalMessage && message){
    modalMessage.textContent = message
  }

  // Reveal the modal via CSS (.modal.active)
  modal.classList.add("active")
}

// Hides the modal, clears the password field, and returns focus to the username input
function dismissModal(){

  // Stop if there is no modal to hide
  if (!modal) return

  modal.classList.remove("active")

  // Clear password so stale input does not remain after closing
  if (passwordInput) passwordInput.value = ""

  // Return cursor to username input for quick re-entry
  if (usernameInput) usernameInput.focus()
}

// Checks whether entered username and password match the expected values
function verifyCredentials(username, password){
  return username === validUsername && password === validPassword
}

// Prevents default form submission, validates inputs, and handles login success or failure
function validateLogin(event){

  // Stop the browser from reloading or submitting the form normally
  if (event){
    event.preventDefault()
  }

  // Exit safely if input elements are missing on the current page
  if (!usernameInput || !passwordInput) return false

  // Trim outer spaces from username; keep password exact
  const username = usernameInput.value.trim()
  const password = passwordInput.value

  // Prompt the user if either field is left blank
  if (!username || !password){
    showModal("Please enter both a username and a password.")
    return false
  }

  // On valid credentials, ensure modal is closed and redirect to index.html
  if (verifyCredentials(username, password)){
    if (modal){
      modal.classList.remove("active")
    }
    window.location.href = "index.html"
    return true
  }

  // Otherwise show the invalid-credentials error modal
  showModal("Incorrect username or password")
  return false
}

// Attach submit handler only on pages where #login-form exists
if (loginForm){
  loginForm.addEventListener("submit", validateLogin)
}

// Tracks whether the sidebar navigation is currently expanded
let isNavOpen = false

// Toggles the sidebar width, link visibility, and toggle button rotation
function toggleNav(){
  const sidebar = document.querySelector(".nav-sidebar")
  const toggleBtn = document.querySelector(".btn-toggle-nav")

  // Exit safely if the current page has no sidebar
  if (!sidebar) return

  // Flip open/closed state and apply matching classes
  isNavOpen = !isNavOpen
  sidebar.classList.toggle("open", isNavOpen)

  // Rotate the toggle button when the toggle element exists
  if (toggleBtn){
    toggleBtn.classList.toggle("rotated", isNavOpen)
  }
}