// Main JavaScript for E-Commerce Admin Panel

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initSidebar();
    initModals();
    initSettingsTabs();
    initSelectAll();
    initFileUploads();
    initTooltips();
    initNotifications();
});

// Sidebar Toggle
function initSidebar() {
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
        
        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', function(e) {
            if (window.innerWidth <= 992) {
                if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                    sidebar.classList.remove('active');
                }
            }
        });
    }
}

// Modal Functions
function initModals() {
    // Close modal when clicking outside
    window.onclick = function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.classList.remove('active');
        }
    }
    
    // Close modal on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal.active');
            if (activeModal) {
                activeModal.classList.remove('active');
            }
        }
    });
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Settings Tabs
function initSettingsTabs() {
    const settingsNav = document.querySelectorAll('.settings-nav li');
    const settingsTabs = document.querySelectorAll('.settings-tab');
    
    settingsNav.forEach(item => {
        item.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remove active class from all nav items and tabs
            settingsNav.forEach(nav => nav.classList.remove('active'));
            settingsTabs.forEach(tab => tab.classList.remove('active'));
            
            // Add active class to clicked nav item and corresponding tab
            this.classList.add('active');
            const targetTab = document.getElementById(tabId);
            if (targetTab) {
                targetTab.classList.add('active');
            }
        });
    });
}

// Select All Checkbox
function initSelectAll() {
    const selectAllCheckboxes = document.querySelectorAll('.select-all');
    
    selectAllCheckboxes.forEach(selectAll => {
        selectAll.addEventListener('change', function() {
            const table = this.closest('table');
            const checkboxes = table.querySelectorAll('tbody input[type="checkbox"]');
            
            checkboxes.forEach(checkbox => {
                checkbox.checked = this.checked;
            });
        });
    });
}

// File Upload Preview
function initFileUploads() {
    const fileInputs = document.querySelectorAll('input[type="file"]');
    
    fileInputs.forEach(input => {
        input.addEventListener('change', function() {
            const file = this.files[0];
            if (file) {
                const label = this.nextElementSibling;
                if (label && label.classList.contains('file-upload-label')) {
                    const span = label.querySelector('span');
                    if (span) {
                        span.textContent = file.name;
                    }
                }
            }
        });
    });
}

// Tooltips
function initTooltips() {
    const tooltipElements = document.querySelectorAll('[title]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', function(e) {
            const title = this.getAttribute('title');
            if (title) {
                this.setAttribute('data-title', title);
                this.removeAttribute('title');
                
                const tooltip = document.createElement('div');
                tooltip.className = 'tooltip';
                tooltip.textContent = title;
                tooltip.style.cssText = `
                    position: fixed;
                    background: #1e293b;
                    color: #fff;
                    padding: 6px 12px;
                    border-radius: 6px;
                    font-size: 12px;
                    z-index: 10000;
                    pointer-events: none;
                    white-space: nowrap;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                `;
                
                document.body.appendChild(tooltip);
                
                // Force a layout calculation to get correct dimensions
                tooltip.offsetHeight;
                
                const rect = this.getBoundingClientRect();
                const tooltipWidth = tooltip.offsetWidth;
                const tooltipHeight = tooltip.offsetHeight;
                
                // Calculate center position
                let left = rect.left + (rect.width / 2) - (tooltipWidth / 2);
                let top = rect.top - tooltipHeight - 8;
                
                // Ensure tooltip stays within viewport
                const viewportWidth = window.innerWidth;
                const viewportHeight = window.innerHeight;
                
                // Adjust if too close to left edge
                if (left < 10) {
                    left = 10;
                }
                // Adjust if too close to right edge
                if (left + tooltipWidth > viewportWidth - 10) {
                    left = viewportWidth - tooltipWidth - 10;
                }
                // Adjust if too close to top edge (show below instead)
                if (top < 10) {
                    top = rect.bottom + 8;
                }
                
                tooltip.style.left = left + 'px';
                tooltip.style.top = top + 'px';
                
                this.tooltip = tooltip;
            }
        });
        
        element.addEventListener('mouseleave', function() {
            if (this.tooltip) {
                this.tooltip.remove();
                this.tooltip = null;
            }
            const dataTitle = this.getAttribute('data-title');
            if (dataTitle) {
                this.setAttribute('title', dataTitle);
                this.removeAttribute('data-title');
            }
        });
    });
}

// Notification Dropdown
function initNotifications() {
    const notificationBtn = document.getElementById('notificationBtn');
    const notificationDropdown = document.getElementById('notificationDropdown');
    
    if (notificationBtn && notificationDropdown) {
        // Toggle dropdown on click
        notificationBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            notificationDropdown.classList.toggle('active');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!notificationBtn.contains(e.target)) {
                notificationDropdown.classList.remove('active');
            }
        });
        
        // Mark all as read
        const markAllRead = notificationDropdown.querySelector('.mark-all-read');
        if (markAllRead) {
            markAllRead.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                const unreadItems = notificationDropdown.querySelectorAll('.notification-item.unread');
                unreadItems.forEach(item => {
                    item.classList.remove('unread');
                });
                // Update badge
                const badge = notificationBtn.querySelector('.badge');
                if (badge) {
                    badge.style.display = 'none';
                }
            });
        }
    }
}

// Search Functionality
function filterTable(tableSelector, searchTerm) {
    const table = document.querySelector(tableSelector);
    if (!table) return;
    
    const rows = table.querySelectorAll('tbody tr');
    const term = searchTerm.toLowerCase();
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(term) ? '' : 'none';
    });
}

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Initialize search boxes
const searchInputs = document.querySelectorAll('.search-box input');
searchInputs.forEach(input => {
    input.addEventListener('input', debounce(function() {
        const table = document.querySelector('.data-table');
        if (table) {
            filterTable('.data-table', this.value);
        }
    }, 300));
});

// Form Validation
function validateForm(formSelector) {
    const form = document.querySelector(formSelector);
    if (!form) return true;
    
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.classList.add('error');
            
            // Add error message if not exists
            let errorMsg = field.parentElement.querySelector('.error-message');
            if (!errorMsg) {
                errorMsg = document.createElement('span');
                errorMsg.className = 'error-message';
                errorMsg.style.cssText = 'color: #ef4444; font-size: 0.75rem; margin-top: 4px; display: block;';
                errorMsg.textContent = 'This field is required';
                field.parentElement.appendChild(errorMsg);
            }
        } else {
            field.classList.remove('error');
            const errorMsg = field.parentElement.querySelector('.error-message');
            if (errorMsg) {
                errorMsg.remove();
            }
        }
    });
    
    return isValid;
}

// Clear form errors on input
const formInputs = document.querySelectorAll('form input, form select, form textarea');
formInputs.forEach(input => {
    input.addEventListener('input', function() {
        this.classList.remove('error');
        const errorMsg = this.parentElement.querySelector('.error-message');
        if (errorMsg) {
            errorMsg.remove();
        }
    });
});

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        border-radius: 8px;
        color: #fff;
        font-weight: 500;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6'
    };
    
    notification.style.backgroundColor = colors[type] || colors.info;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Confirmation Dialog
function confirmAction(message, callback) {
    if (confirm(message)) {
        callback();
    }
}

// Delete confirmation for delete buttons (only for buttons without modal)
document.querySelectorAll('.btn-icon.delete').forEach(btn => {
    btn.addEventListener('click', function(e) {
        // Check if this button opens a modal
        const hasModal = this.getAttribute('onclick') && this.getAttribute('onclick').includes('openModal');
        if (!hasModal) {
            e.preventDefault();
            confirmAction('Are you sure you want to delete this item?', () => {
                showNotification('Item deleted successfully', 'success');
                // In a real application, you would make an API call here
            });
        }
    });
});

// Approve/Reject review buttons
document.querySelectorAll('.btn-icon.approve').forEach(btn => {
    btn.addEventListener('click', function() {
        showNotification('Review approved successfully', 'success');
        // Update the status badge
        const card = this.closest('.review-card');
        const badge = card.querySelector('.status-badge');
        if (badge) {
            badge.className = 'status-badge approved';
            badge.textContent = 'Approved';
        }
    });
});

document.querySelectorAll('.btn-icon.reject').forEach(btn => {
    btn.addEventListener('click', function() {
        confirmAction('Are you sure you want to reject this review?', () => {
            showNotification('Review rejected', 'warning');
            const card = this.closest('.review-card');
            const badge = card.querySelector('.status-badge');
            if (badge) {
                badge.className = 'status-badge cancelled';
                badge.textContent = 'Rejected';
            }
        });
    });
});

// Export functions for global access
window.openModal = openModal;
window.closeModal = closeModal;
window.showNotification = showNotification;
window.confirmAction = confirmAction;
window.filterTable = filterTable;