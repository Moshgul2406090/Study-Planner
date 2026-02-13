// Global state
let currentCategory = '';
let currentTemplate = '';
let uploadedLogo = null;
let qrCodeInstance = null;

// Template configurations
const templateConfigs = {
    // Daily Planners
    'daily-minimal': {
        title: 'Daily Study Plan',
        timeSlots: true,
        slots: [
            { time: '06:00 - 07:00', subject: '', topics: '' },
            { time: '07:00 - 08:00', subject: '', topics: '' },
            { time: '08:00 - 09:00', subject: '', topics: '' },
            { time: '09:00 - 10:00', subject: '', topics: '' },
            { time: '10:00 - 11:00', subject: '', topics: '' },
            { time: '11:00 - 12:00', subject: '', topics: '' },
            { time: '12:00 - 13:00', subject: 'Lunch Break', topics: '' },
            { time: '13:00 - 14:00', subject: '', topics: '' },
            { time: '14:00 - 15:00', subject: '', topics: '' },
            { time: '15:00 - 16:00', subject: '', topics: '' },
            { time: '16:00 - 17:00', subject: '', topics: '' },
            { time: '17:00 - 18:00', subject: '', topics: '' },
            { time: '18:00 - 19:00', subject: '', topics: '' },
            { time: '19:00 - 20:00', subject: '', topics: '' },
            { time: '20:00 - 21:00', subject: '', topics: '' },
            { time: '21:00 - 22:00', subject: '', topics: '' }
        ]
    },
    'daily-colorful': {
        title: 'Daily Study Schedule',
        timeSlots: true,
        colorful: true,
        slots: [
            { time: '06:00 - 07:00', subject: '', topics: '', color: '#3b82f6' },
            { time: '07:00 - 08:00', subject: '', topics: '', color: '#10b981' },
            { time: '08:00 - 09:00', subject: '', topics: '', color: '#8b5cf6' },
            { time: '09:00 - 10:00', subject: '', topics: '', color: '#ec4899' },
            { time: '10:00 - 11:00', subject: '', topics: '', color: '#f59e0b' },
            { time: '11:00 - 12:00', subject: '', topics: '', color: '#3b82f6' },
            { time: '12:00 - 13:00', subject: 'Lunch', topics: '', color: '#6b7280' },
            { time: '13:00 - 14:00', subject: '', topics: '', color: '#10b981' },
            { time: '14:00 - 15:00', subject: '', topics: '', color: '#8b5cf6' },
            { time: '15:00 - 16:00', subject: '', topics: '', color: '#ec4899' },
            { time: '16:00 - 17:00', subject: '', topics: '', color: '#f59e0b' },
            { time: '17:00 - 18:00', subject: '', topics: '', color: '#3b82f6' },
            { time: '18:00 - 19:00', subject: '', topics: '', color: '#10b981' },
            { time: '19:00 - 20:00', subject: '', topics: '', color: '#8b5cf6' },
            { time: '20:00 - 21:00', subject: '', topics: '', color: '#ec4899' },
            { time: '21:00 - 22:00', subject: '', topics: '', color: '#f59e0b' }
        ]
    },
    'daily-modern': {
        title: 'Today\'s Study Plan',
        timeSlots: true,
        modern: true,
        slots: [
            { time: '06:00 - 07:00', subject: '', topics: '' },
            { time: '07:00 - 08:00', subject: '', topics: '' },
            { time: '08:00 - 09:00', subject: '', topics: '' },
            { time: '09:00 - 10:00', subject: '', topics: '' },
            { time: '10:00 - 11:00', subject: '', topics: '' },
            { time: '11:00 - 12:00', subject: '', topics: '' },
            { time: '12:00 - 13:00', subject: 'Break Time', topics: '' },
            { time: '13:00 - 14:00', subject: '', topics: '' },
            { time: '14:00 - 15:00', subject: '', topics: '' },
            { time: '15:00 - 16:00', subject: '', topics: '' },
            { time: '16:00 - 17:00', subject: '', topics: '' },
            { time: '17:00 - 18:00', subject: '', topics: '' },
            { time: '18:00 - 19:00', subject: '', topics: '' },
            { time: '19:00 - 20:00', subject: '', topics: '' },
            { time: '20:00 - 21:00', subject: '', topics: '' },
            { time: '21:00 - 22:00', subject: '', topics: '' }
        ]
    },
    // Weekly Planners
    'weekly-classic': {
        title: 'Weekly Study Plan',
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        subjects: [
            { name: '', topics: '' },
            { name: '', topics: '' },
            { name: '', topics: '' },
            { name: '', topics: '' },
            { name: '', topics: '' }
        ]
    },
    'weekly-timeline': {
        title: 'Week at a Glance',
        timeline: true,
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        subjects: [
            { name: '', topics: '' },
            { name: '', topics: '' },
            { name: '', topics: '' },
            { name: '', topics: '' },
            { name: '', topics: '' }
        ]
    },
    'weekly-compact': {
        title: 'Weekly Overview',
        compact: true,
        days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        subjects: [
            { name: '', topics: '' },
            { name: '', topics: '' },
            { name: '', topics: '' },
            { name: '', topics: '' },
            { name: '', topics: '' }
        ]
    },
    // Monthly Planners
    'monthly-calendar': {
        title: 'Monthly Study Goals',
        calendar: true,
        weeks: 5,
        subjects: [
            { name: '', topics: '' },
            { name: '', topics: '' },
            { name: '', topics: '' },
            { name: '', topics: '' }
        ]
    },
    'monthly-goals': {
        title: 'Monthly Progress Tracker',
        goals: true,
        subjects: [
            { name: '', topics: '', progress: 0 },
            { name: '', topics: '', progress: 0 },
            { name: '', topics: '', progress: 0 },
            { name: '', topics: '', progress: 0 },
            { name: '', topics: '', progress: 0 }
        ]
    },
    'monthly-minimal': {
        title: 'Monthly Plan',
        minimal: true,
        subjects: [
            { name: '', topics: '' },
            { name: '', topics: '' },
            { name: '', topics: '' },
            { name: '', topics: '' },
            { name: '', topics: '' },
            { name: '', topics: '' }
        ]
    },
    // Custom Planners
    'custom-blank': {
        title: 'My Study Plan',
        blank: true,
        sections: [
            { heading: 'Section 1', content: '' },
            { heading: 'Section 2', content: '' },
            { heading: 'Section 3', content: '' }
        ]
    },
    'custom-columns': {
        title: 'Study Planner',
        columns: true,
        left: [
            { heading: 'To Study', items: ['', '', ''] }
        ],
        right: [
            { heading: 'Completed', items: ['', '', ''] }
        ]
    },
    'custom-kanban': {
        title: 'Study Board',
        kanban: true,
        columns: [
            { name: 'To Do', items: ['', '', ''] },
            { name: 'In Progress', items: ['', '', ''] },
            { name: 'Done', items: ['', '', ''] }
        ]
    }
};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    setupTemplateSelection();
});

// Setup template selection
function setupTemplateSelection() {
    const templateThumbs = document.querySelectorAll('.template-thumb');
    
    templateThumbs.forEach(thumb => {
        thumb.addEventListener('click', function() {
            const category = this.closest('.category-card').dataset.category;
            const template = this.dataset.template;
            
            // Remove previous selections
            document.querySelectorAll('.template-thumb').forEach(t => t.classList.remove('selected'));
            this.classList.add('selected');
            
            // Store selection
            currentCategory = category;
            currentTemplate = template;
            
            // Navigate to editor after a short delay for visual feedback
            setTimeout(() => {
                showEditor();
            }, 300);
        });
    });
}

// Show editor page
function showEditor() {
    document.getElementById('page-selection').classList.remove('active');
    document.getElementById('page-editor').classList.add('active');
    
    // Load the selected template
    loadTemplate(currentTemplate);
}

// Go back to template selection
function goBack() {
    document.getElementById('page-editor').classList.remove('active');
    document.getElementById('page-selection').classList.add('active');
    
    // Reset editor
    document.getElementById('planner-content').innerHTML = '';
    document.getElementById('logo-container').classList.add('hidden');
    document.getElementById('qr-container').classList.add('hidden');
}

// Load template
function loadTemplate(templateId) {
    const config = templateConfigs[templateId];
    const plannerContent = document.getElementById('planner-content');
    
    let html = `<h1 class="planner-title editable" contenteditable="true">${config.title}</h1>`;
    
    // Daily planners with time slots
    if (config.timeSlots) {
        html += '<div class="daily-planner">';
        
        if (config.colorful) {
            config.slots.forEach(slot => {
                html += `
                    <div class="time-slot" style="border-left: 4px solid ${slot.color};">
                        <div class="time-label">${slot.time}</div>
                        <div class="subject-input">
                            <div class="editable" contenteditable="true" data-placeholder="Subject">${slot.subject}</div>
                            <div class="editable" contenteditable="true" data-placeholder="Topics" style="font-size: 0.9em; color: #6b7280;">${slot.topics}</div>
                        </div>
                    </div>
                `;
            });
        } else if (config.modern) {
            config.slots.forEach(slot => {
                html += `
                    <div class="time-slot" style="background: linear-gradient(90deg, #f8fafc 0%, white 100%); border-radius: 8px; margin-bottom: 12px; padding: 16px;">
                        <div class="time-label" style="background: #6366f1; color: white; padding: 8px 16px; border-radius: 6px; font-size: 0.9em;">${slot.time}</div>
                        <div class="subject-input">
                            <div class="editable" contenteditable="true" data-placeholder="Subject" style="font-weight: 600;">${slot.subject}</div>
                            <div class="editable" contenteditable="true" data-placeholder="Topics" style="font-size: 0.9em; color: #6b7280;">${slot.topics}</div>
                        </div>
                    </div>
                `;
            });
        } else {
            config.slots.forEach(slot => {
                html += `
                    <div class="time-slot">
                        <div class="time-label">${slot.time}</div>
                        <div class="subject-input">
                            <div class="editable" contenteditable="true" data-placeholder="Subject">${slot.subject}</div>
                            <div class="editable" contenteditable="true" data-placeholder="Topics" style="font-size: 0.9em; color: #6b7280;">${slot.topics}</div>
                        </div>
                    </div>
                `;
            });
        }
        
        html += '</div>';
    }
    
    // Weekly planners
    else if (config.days) {
        html += '<div class="weekly-planner" style="margin-top: 24px;">';
        
        if (config.timeline) {
            config.days.forEach((day, index) => {
                html += `
                    <div style="display: flex; align-items: center; margin-bottom: 20px;">
                        <div style="width: 12px; height: 12px; background: #6366f1; border-radius: 50%; margin-right: 16px;"></div>
                        <div style="flex: 1; background: #f8fafc; padding: 16px; border-radius: 8px; border-left: 3px solid #6366f1;">
                            <h3 class="editable" contenteditable="true" style="margin: 0 0 8px 0; color: #6366f1;">${day}</h3>
                            <div class="editable" contenteditable="true" data-placeholder="Add subjects and topics">Subject: ${config.subjects[0]?.name || ''}<br>Topics: ${config.subjects[0]?.topics || ''}</div>
                        </div>
                    </div>
                `;
            });
        } else if (config.compact) {
            html += '<table style="width: 100%; border-collapse: collapse;">';
            html += '<thead><tr style="background: #6366f1; color: white;">';
            config.days.forEach(day => {
                html += `<th style="padding: 12px; border: 1px solid #e5e7eb;">${day}</th>`;
            });
            html += '</tr></thead><tbody>';
            
            for (let i = 0; i < 5; i++) {
                html += '<tr>';
                config.days.forEach(day => {
                    html += `<td style="padding: 12px; border: 1px solid #e5e7eb; min-height: 80px;"><div class="editable" contenteditable="true" data-placeholder="Subject"></div></td>`;
                });
                html += '</tr>';
            }
            html += '</tbody></table>';
        } else {
            html += '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px;">';
            config.days.forEach(day => {
                html += `
                    <div style="background: #f8fafc; padding: 16px; border-radius: 8px; border-top: 4px solid #6366f1;">
                        <h3 style="margin: 0 0 12px 0; color: #6366f1; font-size: 1.1em;">${day}</h3>
                        <div class="editable" contenteditable="true" data-placeholder="Add subjects" style="margin-bottom: 8px; min-height: 60px;"></div>
                    </div>
                `;
            });
            html += '</div>';
        }
        
        html += '</div>';
    }
    
    // Monthly planners
    else if (config.calendar !== undefined || config.goals !== undefined) {
        html += '<div class="monthly-planner" style="margin-top: 24px;">';
        
        if (config.calendar) {
            html += '<div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px; margin-bottom: 24px;">';
            const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
            daysOfWeek.forEach(day => {
                html += `<div style="padding: 8px; background: #6366f1; color: white; text-align: center; border-radius: 4px; font-weight: 600;">${day}</div>`;
            });
            
            for (let i = 1; i <= 31; i++) {
                html += `<div style="padding: 16px; background: #f8fafc; border-radius: 4px; border: 1px solid #e5e7eb; min-height: 80px;"><div style="font-weight: 600; margin-bottom: 4px;">${i}</div><div class="editable" contenteditable="true" data-placeholder="Notes" style="font-size: 0.85em;"></div></div>`;
            }
            html += '</div>';
        } else if (config.goals) {
            config.subjects.forEach(subject => {
                html += `
                    <div style="margin-bottom: 24px; background: #f8fafc; padding: 20px; border-radius: 8px;">
                        <div class="editable" contenteditable="true" data-placeholder="Goal/Subject" style="font-weight: 600; font-size: 1.1em; margin-bottom: 8px;">${subject.name}</div>
                        <div class="editable" contenteditable="true" data-placeholder="Topics to cover" style="margin-bottom: 12px; color: #6b7280;">${subject.topics}</div>
                        <div style="background: #e5e7eb; height: 20px; border-radius: 10px; overflow: hidden;">
                            <div style="background: linear-gradient(90deg, #6366f1, #8b5cf6); height: 100%; width: ${subject.progress}%; transition: width 0.3s;"></div>
                        </div>
                        <div style="text-align: right; font-size: 0.85em; color: #6b7280; margin-top: 4px;">${subject.progress}% Complete</div>
                    </div>
                `;
            });
        } else {
            config.subjects.forEach((subject, index) => {
                html += `
                    <div style="margin-bottom: 20px; padding: 20px; background: #f8fafc; border-radius: 8px; border-left: 4px solid #6366f1;">
                        <h3 class="editable" contenteditable="true" data-placeholder="Subject" style="margin: 0 0 8px 0; color: #1a1a2e;">Week ${index + 1}: ${subject.name}</h3>
                        <div class="editable" contenteditable="true" data-placeholder="Topics" style="color: #6b7280;">${subject.topics}</div>
                    </div>
                `;
            });
        }
        
        html += '</div>';
    }
    
    // Custom planners
    else if (config.blank) {
        html += '<div class="custom-planner" style="margin-top: 24px;">';
        config.sections.forEach(section => {
            html += `
                <div style="margin-bottom: 32px;">
                    <h2 class="editable" contenteditable="true" style="color: #6366f1; border-bottom: 2px solid #6366f1; padding-bottom: 8px; margin-bottom: 16px;">${section.heading}</h2>
                    <div class="editable" contenteditable="true" data-placeholder="Add your content here..." style="min-height: 150px; padding: 16px; background: #f8fafc; border-radius: 8px;">${section.content}</div>
                </div>
            `;
        });
        html += '</div>';
    } else if (config.columns) {
        html += '<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 24px;">';
        
        html += '<div>';
        config.left.forEach(section => {
            html += `<h2 class="editable" contenteditable="true" style="color: #6366f1; margin-bottom: 16px;">${section.heading}</h2>`;
            section.items.forEach(item => {
                html += `<div class="editable" contenteditable="true" data-placeholder="Add item" style="padding: 12px; margin-bottom: 8px; background: #f8fafc; border-radius: 6px; border-left: 3px solid #6366f1;">${item}</div>`;
            });
        });
        html += '</div>';
        
        html += '<div>';
        config.right.forEach(section => {
            html += `<h2 class="editable" contenteditable="true" style="color: #10b981; margin-bottom: 16px;">${section.heading}</h2>`;
            section.items.forEach(item => {
                html += `<div class="editable" contenteditable="true" data-placeholder="Add item" style="padding: 12px; margin-bottom: 8px; background: #f8fafc; border-radius: 6px; border-left: 3px solid #10b981;">${item}</div>`;
            });
        });
        html += '</div>';
        
        html += '</div>';
    } else if (config.kanban) {
        html += '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 16px; margin-top: 24px;">';
        
        const colors = ['#6366f1', '#ec4899', '#10b981'];
        config.columns.forEach((column, colIndex) => {
            html += `<div style="background: #f8fafc; padding: 16px; border-radius: 8px; border-top: 4px solid ${colors[colIndex]};">`;
            html += `<h3 class="editable" contenteditable="true" style="margin: 0 0 16px 0; color: ${colors[colIndex]};">${column.name}</h3>`;
            column.items.forEach(item => {
                html += `<div class="editable" contenteditable="true" data-placeholder="Add task" style="padding: 12px; margin-bottom: 8px; background: white; border-radius: 6px; border: 1px solid #e5e7eb; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">${item}</div>`;
            });
            html += `<button onclick="addKanbanItem(this)" style="width: 100%; padding: 8px; background: transparent; border: 2px dashed ${colors[colIndex]}; border-radius: 6px; color: ${colors[colIndex]}; cursor: pointer; font-weight: 500;">+ Add Card</button>`;
            html += '</div>';
        });
        
        html += '</div>';
    }
    
    plannerContent.innerHTML = html;
    
    // Setup placeholder behavior
    setupPlaceholders();
}

// Setup placeholder behavior for editable elements
function setupPlaceholders() {
    const editables = document.querySelectorAll('.editable');
    
    editables.forEach(el => {
        // Show placeholder if empty
        if (el.getAttribute('data-placeholder') && !el.textContent.trim()) {
            el.classList.add('empty');
        }
        
        el.addEventListener('focus', function() {
            if (this.classList.contains('empty')) {
                this.classList.remove('empty');
            }
        });
        
        el.addEventListener('blur', function() {
            if (!this.textContent.trim() && this.getAttribute('data-placeholder')) {
                this.classList.add('empty');
            }
        });
        
        el.addEventListener('input', function() {
            if (this.textContent.trim()) {
                this.classList.remove('empty');
            }
        });
    });
}

// Add kanban item
function addKanbanItem(button) {
    const container = button.parentElement;
    const newItem = document.createElement('div');
    newItem.className = 'editable';
    newItem.contentEditable = 'true';
    newItem.setAttribute('data-placeholder', 'Add task');
    newItem.style.cssText = 'padding: 12px; margin-bottom: 8px; background: white; border-radius: 6px; border: 1px solid #e5e7eb; box-shadow: 0 1px 3px rgba(0,0,0,0.1);';
    
    container.insertBefore(newItem, button);
    newItem.focus();
    
    setupPlaceholders();
}

// Toggle settings panel
function toggleSettings() {
    const panel = document.getElementById('settings-panel');
    panel.classList.toggle('active');
}

// Toggle logo upload section
function toggleLogoUpload() {
    const checkbox = document.getElementById('enable-logo');
    const section = document.getElementById('logo-upload-section');
    const container = document.getElementById('logo-container');
    
    if (checkbox.checked) {
        section.classList.remove('hidden');
    } else {
        section.classList.add('hidden');
        container.classList.add('hidden');
        container.innerHTML = '';
        uploadedLogo = null;
    }
}

// Handle logo upload
function handleLogoUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        uploadedLogo = e.target.result;
        
        // Preview in settings
        const preview = document.getElementById('logo-preview');
        preview.innerHTML = `<img src="${uploadedLogo}" alt="Logo">`;
        preview.classList.add('active');
        
        // Add to planner
        const container = document.getElementById('logo-container');
        container.innerHTML = `<img src="${uploadedLogo}" alt="Logo" style="max-width: 150px; max-height: 100px; object-fit: contain;">`;
        container.classList.remove('hidden');
    };
    reader.readAsDataURL(file);
}

// Toggle QR section
function toggleQRSection() {
    const checkbox = document.getElementById('enable-qr');
    const section = document.getElementById('qr-section');
    
    if (checkbox.checked) {
        section.classList.remove('hidden');
    } else {
        section.classList.add('hidden');
        document.getElementById('qr-container').classList.add('hidden');
    }
}

// Generate QR code
function generateQRCode() {
    const url = document.getElementById('qr-url').value;
    const description = document.getElementById('qr-description').value;
    
    if (!url) return;
    
    const qrContainer = document.getElementById('qr-container');
    const qrCode = document.getElementById('qr-code');
    const qrDesc = document.getElementById('qr-desc');
    
    // Clear previous QR code
    qrCode.innerHTML = '';
    
    // Generate new QR code
    new QRCode(qrCode, {
        text: url,
        width: 128,
        height: 128,
        colorDark: '#000000',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.H
    });
    
    qrDesc.textContent = description || '';
    qrContainer.classList.remove('hidden');
}

// Change planner font
function changePlannerFont() {
    const fontSelect = document.getElementById('font-select');
    const planner = document.getElementById('planner-preview');
    planner.style.fontFamily = fontSelect.value;
}

// Show download modal
function showDownloadModal() {
    // Generate QR code if enabled
    const qrCheckbox = document.getElementById('enable-qr');
    if (qrCheckbox.checked) {
        generateQRCode();
    }
    
    const modal = document.getElementById('download-modal');
    modal.classList.add('active');
}

// Close download modal
function closeDownloadModal() {
    const modal = document.getElementById('download-modal');
    modal.classList.remove('active');
}

// Download as PDF
async function downloadAsPDF() {
    const fileName = document.getElementById('file-name').value || 'study-planner';
    const planner = document.getElementById('planner-preview');
    
    // Show loading state
    const modal = document.getElementById('download-modal');
    const originalContent = modal.querySelector('.modal-body').innerHTML;
    modal.querySelector('.modal-body').innerHTML = '<div style="text-align: center; padding: 40px;"><div class="loading"></div><p style="margin-top: 16px;">Generating PDF...</p></div>';
    
    try {
        // Use html2canvas to capture the planner
        const canvas = await html2canvas(planner, {
            scale: 2,
            useCORS: true,
            logging: false,
            backgroundColor: '#ffffff'
        });
        
        const imgData = canvas.toDataURL('image/png');
        
        // Create PDF
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({
            orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
            unit: 'px',
            format: [canvas.width, canvas.height]
        });
        
        pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
        pdf.save(`${fileName}.pdf`);
        
        // Close modal
        closeDownloadModal();
    } catch (error) {
        console.error('PDF generation error:', error);
        alert('Error generating PDF. Please try JPG format instead.');
    }
    
    // Restore modal content
    modal.querySelector('.modal-body').innerHTML = originalContent;
}

// Download as JPG
async function downloadAsJPG() {
    const fileName = document.getElementById('file-name').value || 'study-planner';
    const planner = document.getElementById('planner-preview');
    
    // Show loading state
    const modal = document.getElementById('download-modal');
    const originalContent = modal.querySelector('.modal-body').innerHTML;
    modal.querySelector('.modal-body').innerHTML = '<div style="text-align: center; padding: 40px;"><div class="loading"></div><p style="margin-top: 16px;">Generating JPG...</p></div>';
    
    try {
        // Use html2canvas to capture the planner
        const canvas = await html2canvas(planner, {
            scale: 2,
            useCORS: true,
            logging: false,
            backgroundColor: '#ffffff'
        });
        
        // Convert to blob and download
        canvas.toBlob(function(blob) {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${fileName}.jpg`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            closeDownloadModal();
        }, 'image/jpeg', 0.95);
    } catch (error) {
        console.error('JPG generation error:', error);
        alert('Error generating JPG. Please try again.');
    }
    
    // Restore modal content
    modal.querySelector('.modal-body').innerHTML = originalContent;
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('download-modal');
    if (event.target === modal) {
        closeDownloadModal();
    }
});

// Close settings panel when clicking outside
document.addEventListener('click', function(event) {
    const panel = document.getElementById('settings-panel');
    const settingsBtn = document.querySelector('[onclick="toggleSettings()"]');
    
    if (panel.classList.contains('active') && 
        !panel.contains(event.target) && 
        !settingsBtn.contains(event.target)) {
        panel.classList.remove('active');
    }
});
