/* ================================================
   HELPERS.JS - Form & Table Helpers
   ================================================ */

// Auto-save indicator for forms
function showAutoSaveIndicator(rowId, status = 'saving') {
  const indicator = document.getElementById(`status-${rowId}`);
  if (!indicator) return;
  
  const statusMessages = {
    saving: '<span class="spinner-border spinner-border-sm me-2"></span>Menyimpan...',
    success: '<span class="badge bg-success">✅ Tersimpan</span>',
    error: '<span class="badge bg-danger">❌ Gagal</span>'
  };
  
  indicator.innerHTML = statusMessages[status] || statusMessages.saving;
}

// Debounced auto-save
function autoSaveRow(rowId, data) {
  showAutoSaveIndicator(rowId, 'saving');
  
  // Simulate API call - Replace with actual fetch
  setTimeout(() => {
    console.log('Auto-saving:', rowId, data);
    showAutoSaveIndicator(rowId, 'success');
    
    // Hide success message after 3 seconds
    setTimeout(() => {
      showAutoSaveIndicator(rowId, '');
    }, 3000);
  }, 1000);
}

// Filter table
function filterTable(inputId, tableId) {
  const input = document.getElementById(inputId);
  const table = document.getElementById(tableId);
  
  if (!input || !table) return;
  
  input.addEventListener('keyup', () => {
    const filter = input.value.toLowerCase();
    const rows = table.querySelectorAll('tbody tr');
    
    rows.forEach(row => {
      const text = row.textContent.toLowerCase();
      row.style.display = text.includes(filter) ? '' : 'none';
    });
  });
}

// Delete confirmation dialog
function confirmDelete(message = 'Anda yakin ingin menghapus data ini?') {
  return confirm(message);
}

// Modal form handler
function setupModalForm(modalSelector, formSelector, saveCallback) {
  const modal = document.querySelector(modalSelector);
  const form = document.querySelector(formSelector);
  const closeBtn = modal?.querySelector('[data-bs-dismiss="modal"]');
  
  if (!modal || !form) return;
  
  // Close modal
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      form.reset();
    });
  }
  
  // Save button
  const saveBtn = form.querySelector('[type="submit"]');
  if (saveBtn) {
    saveBtn.addEventListener('click', (e) => {
      e.preventDefault();
      
      if (validateForm(formSelector)) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        if (saveCallback) {
          saveCallback(data);
        }
        
        form.reset();
        const bsModal = bootstrap.Modal.getInstance(modal);
        if (bsModal) bsModal.hide();
      }
    });
  }
}

// Table action handlers
function setupTableActions(tableId) {
  const table = document.getElementById(tableId);
  if (!table) return;
  
  // Edit button
  table.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-edit')) {
      const row = e.target.closest('tr');
      const id = e.target.dataset.id;
      console.log('Edit:', id);
      // Trigger modal with row data
    }
  });
  
  // Delete button
  table.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-delete')) {
      const id = e.target.dataset.id;
      if (confirmDelete()) {
        const row = e.target.closest('tr');
        row.remove();
        showToast('Data berhasil dihapus', 'success');
      }
    }
  });
}

// Pagination
function setupPagination(pageSize = 10) {
  const tables = document.querySelectorAll('[data-paginate]');
  
  tables.forEach(table => {
    const rows = Array.from(table.querySelectorAll('tbody tr'));
    const totalPages = Math.ceil(rows.length / pageSize);
    let currentPage = 1;
    
    function showPage(page) {
      const start = (page - 1) * pageSize;
      const end = start + pageSize;
      
      rows.forEach((row, index) => {
        row.style.display = (index >= start && index < end) ? '' : 'none';
      });
      
      currentPage = page;
    }
    
    // Create pagination buttons
    const paginationDiv = document.createElement('div');
    paginationDiv.className = 'pagination mt-3';
    
    for (let i = 1; i <= totalPages; i++) {
      const btn = document.createElement('button');
      btn.className = `btn btn-sm ${i === 1 ? 'btn-primary' : 'btn-outline-secondary'} me-1`;
      btn.textContent = i;
      btn.addEventListener('click', () => {
        showPage(i);
        document.querySelectorAll('.pagination .btn').forEach(b => {
          b.classList.remove('btn-primary');
          b.classList.add('btn-outline-secondary');
        });
        btn.classList.remove('btn-outline-secondary');
        btn.classList.add('btn-primary');
      });
      paginationDiv.appendChild(btn);
    }
    
    table.parentElement.insertAdjacentElement('afterend', paginationDiv);
    showPage(1);
  });
}
