/* ================================================
   MAIN.JS - Global JavaScript Functions
   ================================================ */

// Toggle Sidebar
function toggleSidebar() {
  const sidebar = document.querySelector('.sidebar');
  if (sidebar) {
    sidebar.classList.toggle('show');
  }
}

// Active menu link
function setActiveMenu(selector) {
  document.querySelectorAll('.sidebar-menu a').forEach(link => {
    link.classList.remove('active');
  });
  if (selector) {
    const activeLink = document.querySelector(selector);
    if (activeLink) {
      activeLink.classList.add('active');
      // Expand parent submenu
      const submenu = activeLink.closest('.sidebar-submenu');
      if (submenu) {
        submenu.parentElement.classList.add('open');
      }
    }
  }
}

// Accordion menu toggle
function initSidebarMenu() {
  const menuItems = document.querySelectorAll('.sidebar-menu li');
  menuItems.forEach(item => {
    const link = item.querySelector('a');
    if (link) {
      link.addEventListener('click', function(e) {
        const submenu = this.nextElementSibling;
        if (submenu && submenu.classList.contains('sidebar-submenu')) {
          e.preventDefault();
          item.classList.toggle('open');
        }
      });
    }
  });
}

// Toast notification
function showToast(message, type = 'success', duration = 3000) {
  const toastId = 'toast-' + Date.now();
  const toastHTML = `
    <div id="${toastId}" class="toast align-items-center text-white border-0 bg-${type === 'success' ? 'success' : type === 'danger' ? 'danger' : 'info'}" role="alert" aria-live="assertive" aria-atomic="true" style="position: fixed; bottom: 30px; right: 30px; z-index: 9999;">
      <div class="d-flex">
        <div class="toast-body">
          <span class="me-2">${type === 'success' ? '✅' : type === 'danger' ? '❌' : 'ℹ️'}</span>
          ${message}
        </div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
    </div>
  `;
  
  document.body.insertAdjacentHTML('beforeend', toastHTML);
  const toast = new bootstrap.Toast(document.getElementById(toastId));
  toast.show();
  
  setTimeout(() => {
    document.getElementById(toastId).remove();
  }, duration);
}

// Form validation
function validateForm(formSelector) {
  const form = document.querySelector(formSelector);
  if (!form) return true;
  
  let isValid = true;
  const requiredFields = form.querySelectorAll('[required]');
  
  requiredFields.forEach(field => {
    if (!field.value.trim()) {
      field.classList.add('is-invalid');
      isValid = false;
    } else {
      field.classList.remove('is-invalid');
    }
  });
  
  return isValid;
}

// Debounce function
function debounce(func, delay = 500) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

// Format date to Indonesian
function formatDateID(date) {
  const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
  return new Date(date).toLocaleDateString('id-ID', options);
}

// Format time
function formatTime() {
  const now = new Date();
  return now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

// Update current time display
function updateCurrentTime() {
  const timeElement = document.getElementById('current-time');
  if (timeElement) {
    timeElement.textContent = formatTime();
    setTimeout(updateCurrentTime, 1000);
  }
}

// Initialize tooltips (Bootstrap)
function initTooltips() {
  const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
  tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
  });
}

// Initialize popovers (Bootstrap)
function initPopovers() {
  const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
  popoverTriggerList.map(function (popoverTriggerEl) {
    return new bootstrap.Popover(popoverTriggerEl);
  });
}

// Close mobile sidebar when clicking outside
function initSidebarOutsideClick() {
  document.addEventListener('click', (e) => {
    const sidebar = document.querySelector('.sidebar');
    const hamburger = document.querySelector('.hamburger-btn');
    
    if (sidebar && hamburger && sidebar.classList.contains('show')) {
      if (!sidebar.contains(e.target) && !hamburger.contains(e.target)) {
        sidebar.classList.remove('show');
      }
    }
  });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  initSidebarMenu();
  initSidebarOutsideClick();
  initTooltips();
  initPopovers();
  updateCurrentTime();
});
