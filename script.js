// =========================================
// 1. GRAB THE ELEMENTS WE NEED
// =========================================
// For the tab pages
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page-content');

// For the popup
const openBtn = document.getElementById('open-popup');
const closeBtn = document.getElementById('close-popup');
const popup = document.getElementById('my-popup');

// =========================================
// 2. THE TAB SWAPPING FUNCTION
// =========================================
function showPage(pageId) {
  // Step A: Hide all pages
  pages.forEach(page => {
    page.classList.remove('active-page');
  });
  
  // Step B: Show the target page
  const targetPage = document.getElementById(pageId + '-page');
  if (targetPage) {
    targetPage.classList.add('active-page');
  }

  // Step C: Update the orange buttons
  const topNavLinks = document.querySelectorAll('nav a');
  topNavLinks.forEach(link => {
    link.classList.remove('active-nav');
  });
  const activeTopLink = document.querySelector(`nav a[data-target="${pageId}"]`);
  if (activeTopLink) {
    activeTopLink.classList.add('active-nav');
  }

  // Step D: HIDE THE NAV BAR ON THE SECRET PAGE
  const mainNav = document.querySelector('nav');
  if (pageId === 'album') {
    mainNav.style.display = 'none'; // Hide it
  } else {
    mainNav.style.display = 'flex'; // Show it for all other pages
  }
  const mainTitle = document.getElementById('main-title');
  if (pageId === 'album') {
    mainTitle.textContent = 'the secret stash!'
  } else {
    mainTitle.textContent = "sad cat's disco"
  }
}

// =========================================
// 3. LISTEN FOR CLICKS ON TABS
// =========================================
navLinks.forEach(link => {
  link.addEventListener('click', (event) => {
    event.preventDefault(); // Stops the page from jumping to the top
    const pageId = link.getAttribute('data-target'); // Get the target page name
    showPage(pageId); // Run the function!
  });
});

// =========================================
// 4. POPUP LOGIC (Open & Close)
// =========================================
// Open the popup
openBtn.addEventListener('click', () => {
  // We use 'flex' here because of the centering CSS we just added!
  popup.style.display = 'flex'; 
});

// Close the popup with the Close button
closeBtn.addEventListener('click', () => {
  popup.style.display = 'none';
});

// Close the popup by clicking anywhere on the dark background
popup.addEventListener('click', (event) => {
  // If the thing we clicked is the background overlay itself (not the white box inside)
  if (event.target === popup) {
    popup.style.display = 'none';
  }
});

// =========================================
// 5. START THE SITE ON THE HOME PAGE
// =========================================
// This runs immediately when the page loads
showPage('home');