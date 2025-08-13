// Temporary ticket storage
let tickets = JSON.parse(localStorage.getItem('cloudCrowdTickets')) || {
    cctv: [],
    ce: [],
    'free-orders': [],
    complaints: [],
    'time-table': []
};

let currentSection = '';

// تعريف المعلومات الرئيسية لكل قسم
const mainFields = {
    cctv: ['branch', 'staff', 'dateTime'],
    ce: ['creationDate', 'restaurant', 'issueCategory'],
    'free-orders': ['discountDate', 'decisionMaker', 'deductionFrom'],
    complaints: ['customerName', 'creationDate', 'issueCategory'],
    'time-table': ['customerName', 'orderDate', 'phone']
};

// Form fields for each section
const formFields = {
    cctv: [
        { label: 'Case Status', type: 'select', name: 'status', options: ['Closed', 'Under Review', 'Escalated'] },
        { label: 'Branch', type: 'select', name: 'branch', options: ['Wadi Saqra', 'Swefieh', 'Swefieh Village', 'Manara'] },
        { label: 'Date & Time', type: 'datetime-local', name: 'dateTime' },
        { label: 'Camera(s)', type: 'multi-select', name: 'cameras', options: [
            'Back of Kitchen', 'Kitchen', 'Pepsi Kitchen', 'Storehouse', 'Cashier', 'Main Stove',
            'Prep Back Area', 'Prep Room', 'Back Corridor', 'Fingerprint', 'Posterior View',
            'Refrigerators', '2 Pepsi Kitchen', 'Main Kitchen'
        ] },
        { label: 'Section(s)', type: 'multi-select', name: 'sections', options: [
            'Cash Wrap', 'Counter', 'Line', 'Grill', 'Fryer', 'Freezer', 'Fridge', 'Oven',
            'Station', 'Rest Area', 'Stairs', 'Front Door', 'Back Door', 'Sink', 'Front Area',
            'Kitchen', 'Prep Main Stove', 'Prep Back Area'
        ] },
        { label: 'Staff Involved', type: 'multi-select', name: 'staff', options: [
            'Khaled Al-Nimri', 'Faisal Al-Nimri', 'Ahmad Al-Masri', 'Sarah Al-Husseini',
            'Omar Al-Khatib', 'Lina Abu Zaid', 'Yazan Al-Jabari', 'Rania Al-Tamimi',
            'Tareq Al-Saleh', 'Dalia Al-Khaled', 'Ziad Al-Najjar', 'Nour Al-Faraj',
            'Hani Al-Majali', 'Maya Al-Qudah', 'Samer Al-Hassan', 'Leen Al-Rawashdeh',
            'Bilal Al-Sharif', 'Hana Al-Atrash', 'Majed Al-Din', 'Rawan Al-Bakri',
            'Zain Al-Hayek', 'Sahar Al-Saleem', 'Fadi Al-Masoud', 'Yasmin Al-Khateeb',
            'Sami Al-Khalil', 'Nourhan Al-Salem', 'Kamal Al-Zu’bi', 'Dima Al-Hamdan',
            'Mazen Al-Tarawneh', 'Huda Al-Jarrah', 'Rami Al-Nouri', 'Amal Al-Sharaf',
            'Talal Al-Masri', 'Lara Al-Farouq', 'Nader Al-Haj', 'Salma Al-Hussain',
            'Issa Al-Qasem', 'Dina Al-Majed'
        ] },
        { label: 'Review Type', type: 'select', name: 'reviewType', options: ['Recorded', 'Live'] },
        { label: 'Violated Policy', type: 'multi-select', name: 'violations', options: [
            'Cleanliness', 'Punctuality', 'Cash Handling', 'Equipment Check', 'Personal Hygiene',
            'Safety/Compliance', 'Stock Management', 'Order Accuracy', 'Staff Behavior', 'Eating',
            'Kitchen Tools Compliance', 'Other'
        ] },
        { label: 'Case Details', type: 'textarea', name: 'notes' },
        { label: 'Action Taken', type: 'textarea', name: 'actionTaken' }
    ],
    ce: [
        { label: 'Status', type: 'select', name: 'status', options: [
            'Closed', 'Under Review', 'Escalated', 'Pending (Customer Call Required)'
        ] },
        { label: 'Order Number', type: 'text', name: 'orderNumber' },
        { label: 'Department Responsible', type: 'select', name: 'department', options: [
            'Kitchen', 'Delivery/Prepared Delay', 'Customer Service', 'Frontline / Cashier',
            'IT', 'Operations', 'Management'
        ] },
        { label: 'Customer Name', type: 'text', name: 'customerName' },
        { label: 'Phone Number', type: 'text', name: 'phone' },
        { label: 'Creation Date', type: 'datetime-local', name: 'creationDate' },
        { label: 'Shift', type: 'select', name: 'shift', options: ['Shift A', 'Shift B'] },
        { label: 'Order Type', type: 'select', name: 'orderType', options: ['Delivery', 'Takeout'] },
        { label: 'Branch Name', type: 'select', name: 'branch', options: ['Swefieh', 'Wadi Saqra', 'Swefieh Village'] },
        { label: 'Restaurant', type: 'select', name: 'restaurant', options: [
            'Very Good Burger', 'Sager', 'Happy Tummies', 'Crunchychkn', 'Bun Run',
            'Butter Me Up', 'Bint Halal', 'Colors Catering', 'Heat Burger', 'Thyme Table',
            "Evi's", 'Chili Charms'
        ] },
        { label: 'Order Channel', type: 'select', name: 'channel', options: ['Web', 'Call Center'] },
        { label: 'Feedback Date', type: 'datetime-local', name: 'feedbackDate' },
        { label: 'Issue Category', type: 'select', name: 'issueCategory', options: [
            'Positive Experience', 'Service Quality', 'Food Quality', 'Delivery/Prepared Time',
            'Employee Attitude', 'Other'
        ] },
        { label: 'Case Details', type: 'textarea', name: 'customerNotes' },
        { label: 'Action Taken', type: 'textarea', name: 'actionTaken' },
        { label: 'Customer Satisfaction Level', type: 'select', name: 'satisfaction', options: ['Satisfied', 'Not Satisfied'] }
    ],
    'free-orders': [
        { label: 'Status', type: 'select', name: 'status', options: [ 'Active', 'Not Active', 'Taken', ] },
        { label: 'Customer Name', type: 'text', name: 'customerName' },
        { label: 'Phone Number', type: 'text', name: 'phone' },
        { label: 'Order Date', type: 'datetime-local', name: 'orderDate' },
        { label: 'Order Number', type: 'text', name: 'orderNumber' },
        { label: 'Order on Circa', type: 'file', name: 'orderOnCirca', accept: 'image/*' },
        { label: 'Discount Amount', type: 'text', name: 'discountAmount' },
        { label: 'Reason for Discount', type: 'textarea', name: 'reasonForDiscount' },
        { label:'Order Channel', type:'select', name:'channel', options:['Circa','Talabat','Careem','Direct Order (From Store)'] },
        { label: 'Decision Maker', type: 'text', name: 'decisionMaker' },
        { label: 'Attached', type: 'file', name: 'attached', accept: 'image/*' },
        { label: 'The date of using the discount', type: 'datetime-local', name: 'discountDate' },
        { label: 'New order number', type: 'text', name: 'newOrderNumber' },
        { label: 'Deduction from', type: 'text', name: 'deductionFrom' },
        { label: 'Case description', type: 'textarea', name: 'caseDescription' }
    ],
    complaints: [
        { label: 'Status', type: 'select', name: 'status', options: [
            'Closed', 'Under Review', 'Escalated', 'Pending (Customer Call Required)'
        ] },
        { label: 'Order Number', type: 'text', name: 'orderNumber' },
        { label: 'Department Responsible', type: 'select', name: 'department', options: [
            'Kitchen', 'Delivery/Prepared Delay', 'Customer Service', 'Frontline / Cashier',
            'IT', 'Operations', 'Management'
        ] },
        { label: 'Customer Name', type: 'text', name: 'customerName' },
        { label: 'Phone Number', type: 'text', name: 'phone' },
        { label: 'Creation Date', type: 'datetime-local', name: 'creationDate' },
        { label: 'Shift', type: 'select', name: 'shift', options: ['Shift A', 'Shift B'] },
        { label: 'Order Type', type: 'select', name: 'orderType', options: ['Delivery', 'Takeout'] },
        { label: 'Branch Name', type: 'select', name: 'branch', options: ['Swefieh', 'Wadi Saqra', 'Swefieh Village'] },
        { label: 'Restaurant', type: 'select', name: 'restaurant', options: [
            'Very Good Burger', 'Sager', 'Happy Tummies', 'Crunchychkn', 'Bun Run',
            'Butter Me Up', 'Bint Halal', 'Colors Catering', 'Heat Burger', 'Thyme Table',
            "Evi's", 'Chili Charms'
        ] },
        { label:'Order Channel', type:'select', name:'channel', options:['Circa','Talabat','Careem','Direct Order (From Store)'] },
        { label: 'Issue Category', type: 'select', name: 'issueCategory', options: [
            'Positive Experience', 'Service Quality', 'Food Quality', 'Delivery/Prepared Time',
            'Employee Attitude', 'Other'
        ] },
        { label: 'Case Details', type: 'textarea', name: 'complaintDetails' },
        { label: 'Action Taken', type: 'textarea', name: 'actionTaken' },
        { label: 'Attached', type: 'file', name: 'attached', accept: 'image/*' }
    ],
    'time-table': [
        { label: 'Status', type: 'select', name: 'status', options: [
            'No Call Needed', 'Pending Call', 'Called – No Answer', 'Called – Customer Refused Return',
            'Scheduled for Pickup', 'Scheduled for Delivery', 'Issue – Needs Follow-up', 'Returned'
        ] },
        { label: 'Customer Name', type: 'text', name: 'customerName' },
        { label: 'Phone Number', type: 'text', name: 'phone' },
        { label: 'Order Number', type: 'text', name: 'orderNumber' },
        { label: 'Order Date', type: 'datetime-local', name: 'orderDate' },
        { label: 'Return Date', type: 'datetime-local', name: 'returnDate' },
        { label: 'Amount to Be Refunded', type: 'text', name: 'amountToBeRefunded' },
        { label: 'Plates Quantity', type: 'text', name: 'platesQuantity' },
        { label: 'Plates Numbers', type: 'text', name: 'platesNumbers' },
        { label: 'Note', type: 'textarea', name: 'note' }
    ]
};

// دالة لحفظ التذاكر في localStorage
function saveTicketsToStorage() {
    localStorage.setItem('cloudCrowdTickets', JSON.stringify(tickets));
}

// دالة لإنشاء نص المعلومات الرئيسية لكل تذكرة
function getMainFieldsContent(ticket) {
    const fields = mainFields[currentSection];
    let content = '';
    
    fields.forEach(field => {
        const value = ticket[field] || 'Not specified';
        content += `<p><strong>${field}:</strong> ${value}</p>`;
    });
    
    return content;
}

// Render tickets
function renderTickets() {
    const ticketsContainer = document.getElementById('tickets');
    ticketsContainer.innerHTML = '';
    const sectionTickets = tickets[currentSection];

    if (sectionTickets.length === 0) {
        ticketsContainer.innerHTML = '<div class="no-tickets">No tickets registered yet</div>';
        return;
    }

    // Group tickets by status
    const groupedTickets = {};
    sectionTickets.forEach(ticket => {
        if (!groupedTickets[ticket.status]) {
            groupedTickets[ticket.status] = [];
        }
        groupedTickets[ticket.status].push(ticket);
    });

    // Create sections for each status
    for (const status in groupedTickets) {
        const statusGroup = document.createElement('section');
        statusGroup.className = 'group';
        
        const statusHeader = document.createElement('h3');
        statusHeader.textContent = status;
        statusGroup.appendChild(statusHeader);

        // Add each ticket in this status group
        groupedTickets[status].forEach((ticket, index) => {
            const ticketCard = document.createElement('div');
            ticketCard.className = 'ticket-card';
            
            let statusClass = '';
            switch (ticket.status) {
                case 'Taken': statusClass = 'status-taken'; break;
                case 'Active': statusClass = 'status-active'; break;
                case 'Not Active': statusClass = 'status-not-active'; break;
                case 'Open': statusClass = 'status-open'; break;
                case 'Follow-Up Needed': statusClass = 'status-follow-up-needed'; break;
                case 'No Response': statusClass = 'status-no-response'; break;
                case 'Call Back Scheduled': statusClass = 'status-call-back-scheduled'; break;
                case 'In Progress': statusClass = 'status-in-progress'; break;
                case 'Escalated': statusClass = 'status-escalated'; break;
                case 'Resolved': statusClass = 'status-resolved'; break;
                case 'Perfect Feedback': statusClass = 'status-perfect-feedback'; break;
                case 'No Call Needed': statusClass = 'status-no-call-needed'; break;
                case 'Pending Call': statusClass = 'status-pending-call'; break;
                case 'Called – No Answer': statusClass = 'status-called-no-answer'; break;
                case 'Called – Customer Refused Return': statusClass = 'status-called-customer-refused-return'; break;
                case 'Scheduled for Pickup': statusClass = 'status-scheduled-for-pickup'; break;
                case 'Scheduled for Delivery': statusClass = 'status-scheduled-for-delivery'; break;
                case 'Issue – Needs Follow-up': statusClass = 'status-issue-needs-follow-up'; break;
                case 'Returned': statusClass = 'status-returned'; break;
                case 'Closed': statusClass = 'status-closed'; break;
                case 'Under Review': statusClass = 'status-under-review'; break;
            }

            // تحويل التاريخ والوقت لعرض منفصل
            let dateTimeDisplay = '';
            if (ticket.dateTime || ticket.creationDate || ticket.orderDate) {
                const dateTimeStr = ticket.dateTime || ticket.creationDate || ticket.orderDate;
                const dateTime = new Date(dateTimeStr);
                const dateOptions = { year: 'numeric', month: 'numeric', day: 'numeric' };
                const timeOptions = { hour: '2-digit', minute: '2-digit', hour12: true };
                
                dateTimeDisplay = `
                    <p><strong>Date:</strong> ${dateTime.toLocaleDateString('en-US', dateOptions)}</p>
                    <p><strong>Time:</strong> ${dateTime.toLocaleTimeString('en-US', timeOptions)}</p>
                `;
            }

            // إنشاء عنصر لعرض جميع التفاصيل
            const detailsDiv = document.createElement('div');
            detailsDiv.className = 'ticket-details';
            
            // عرض جميع حقول التذكرة
            let allFieldsContent = '';
            for (const field in ticket) {
                if (ticket[field] && typeof ticket[field] !== 'object') {
                    allFieldsContent += `<p><strong>${field}:</strong> ${ticket[field]}</p>`;
                } else if (Array.isArray(ticket[field])) {
                    allFieldsContent += `<p><strong>${field}:</strong> ${ticket[field].join(', ')}</p>`;
                }
            }
            
            detailsDiv.innerHTML = allFieldsContent;

            ticketCard.innerHTML = `
                <div class="status ${statusClass}">
                    ${ticket.status}
                    <span class="status-number">${index + 1}</span>
                </div>
                ${getMainFieldsContent(ticket)}
                ${dateTimeDisplay}
            `;
            
            // إضافة زر التعديل وعرض التفاصيل
            ticketCard.appendChild(detailsDiv);
            ticketCard.innerHTML += `<button class="edit-btn" data-index="${index}">Edit Status/Action</button>`;
            
            statusGroup.appendChild(ticketCard);

            // إضافة حدث النقر على بطاقة التذكرة
            ticketCard.addEventListener('click', (e) => {
                // منع تنفيذ الحدث إذا كان النقر على زر التعديل
                if (e.target.classList.contains('edit-btn')) {
                    return;
                }
                
                // إغلاق جميع بطاقات التذاكر الأخرى
                document.querySelectorAll('.ticket-card').forEach(card => {
                    if (card !== ticketCard) {
                        card.classList.remove('active');
                    }
                });
                
                // تبديل حالة البطاقة الحالية
                ticketCard.classList.toggle('active');
            });
        });

        ticketsContainer.appendChild(statusGroup);
    }

    // إضافة معالجات الأحداث لأزرار التعديل
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation(); // منع انتشار الحدث إلى بطاقة التذكرة
            const index = e.target.getAttribute('data-index');
            openEditModal(index);
        });
    });
}

// دالة لفتح نافذة التعديل
function openEditModal(index) {
    const modal = document.getElementById('modal');
    const ticket = tickets[currentSection][index];
    
    // إنشاء نموذج التعديل
    const dynamicForm = document.getElementById('dynamic-form');
    dynamicForm.innerHTML = `
        <div>
            <form>
                <div class="form-group">
                    <label>Status</label>
                    <select name="status">
                        ${formFields[currentSection].find(f => f.name === 'status').options.map(opt => 
                            `<option value="${opt}" ${ticket.status === opt ? 'selected' : ''}>${opt}</option>`
                        ).join('')}
                    </select>
                </div>
                <div class="form-group">
                    <label>Action Taken</label>
                    <textarea name="actionTaken">${ticket.actionTaken || ''}</textarea>
                </div>
                <input type="hidden" name="ticketIndex" value="${index}" />
            </form>
    `;

    document.getElementById('modal').querySelector('h2').textContent = 'Edit Ticket';
    modal.style.display = 'flex';
}

// Go back to main sections
function goBack() {
    window.location.href = 'index.html';
}

// Open modal for new ticket
function openModal(section) {
    currentSection = section;
    const modal = document.getElementById('modal');
    const dynamicForm = document.getElementById('dynamic-form');
    dynamicForm.innerHTML = '';

    formFields[currentSection].forEach(field => {
        const formGroup = document.createElement('div');
        formGroup.classList.add('form-group');

        const label = document.createElement('label');
        label.textContent = field.label;
        formGroup.appendChild(label);

        if (field.type === 'select') {
            const select = document.createElement('select');
            select.name = field.name;
            field.options.forEach(option => {
                const opt = document.createElement('option');
                opt.value = option;
                opt.textContent = option;
                select.appendChild(opt);
            });
            formGroup.appendChild(select);
        } else if (field.type === 'multi-select') {
            const multiSelect = document.createElement('div');
            multiSelect.classList.add('multi-select');
            multiSelect.dataset.name = field.name;

            const selected = document.createElement('div');
            selected.classList.add('selected');
            selected.textContent = 'Select options...';
            multiSelect.appendChild(selected);

            const dropdown = document.createElement('div');
            dropdown.classList.add('dropdown');
            field.options.forEach(option => {
                const label = document.createElement('label');
                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.value = option;
                label.appendChild(checkbox);
                label.appendChild(document.createTextNode(option));
                dropdown.appendChild(label);
            });
            multiSelect.appendChild(dropdown);

            selected.addEventListener('click', () => multiSelect.classList.toggle('open'));
            document.addEventListener('click', (e) => {
                if (!multiSelect.contains(e.target)) {
                    multiSelect.classList.remove('open');
                }
            });

            dropdown.querySelectorAll('input').forEach(checkbox => {
                checkbox.addEventListener('change', () => updateSelected(multiSelect));
            });

            formGroup.appendChild(multiSelect);
        } else if (field.type === 'textarea') {
            const textarea = document.createElement('textarea');
            textarea.name = field.name;
            formGroup.appendChild(textarea);
        } else if (field.type === 'file') {
            const input = document.createElement('input');
            input.type = 'file';
            input.name = field.name;
            input.accept = field.accept || '*/*';
            formGroup.appendChild(input);

            const preview = document.createElement('img');
            preview.classList.add('file-preview');
            formGroup.appendChild(preview);

            input.addEventListener('change', () => {
                if (input.files && input.files[0]) {
                    const reader = new FileReader();
                    reader.onload = (e) => {
                        preview.src = e.target.result;
                        preview.style.display = 'block';
                    };
                    reader.readAsDataURL(input.files[0]);
                } else {
                    preview.style.display = 'none';
                }
            });

            input.addEventListener('paste', (e) => {
                const items = (e.clipboardData || e.originalEvent.clipboardData).items;
                for (const item of items) {
                    if (item.type.indexOf('image') !== -1) {
                        const blob = item.getAsFile();
                        const reader = new FileReader();
                        reader.onload = (ev) => {
                            preview.src = ev.target.result;
                            preview.style.display = 'block';
                            input.dataset.pasted = ev.target.result;
                        };
                        reader.readAsDataURL(blob);
                    }
                }
            });
        } else {
            const input = document.createElement('input');
            input.type = field.type;
            input.name = field.name;
            formGroup.appendChild(input);
        }

        dynamicForm.appendChild(formGroup);
    });

    // إزالة أي قيمة مخزنة لمؤشر التذكرة (حالة إضافة جديدة)
    document.getElementById('ticket-form').querySelector('[name="ticketIndex"]')?.remove();
    
    document.getElementById('modal').querySelector('h2').textContent = 'Add New Ticket';
    modal.style.display = 'flex';
}

// Update selected items in multi-select
function updateSelected(multiSelect) {
    const selected = multiSelect.querySelector('.selected');
    selected.innerHTML = '';
    multiSelect.querySelectorAll('input:checked').forEach(checkbox => {
        const span = document.createElement('span');
        span.textContent = checkbox.value;
        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'x';
        removeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            checkbox.checked = false;
            updateSelected(multiSelect);
        });
        span.appendChild(removeBtn);
        selected.appendChild(span);
    });
    if (selected.innerHTML === '') {
        selected.textContent = 'Select options...';
    }
}

// Close modal
function closeModal() {
    document.getElementById('modal').style.display = 'none';
    document.getElementById('ticket-form').reset();
    document.querySelectorAll('.multi-select').forEach(multi => {
        multi.querySelector('.selected').innerHTML = '';
        multi.querySelectorAll('input').forEach(cb => cb.checked = false);
        multi.classList.remove('open');
    });
    document.querySelectorAll('.file-preview').forEach(preview => {
        preview.src = '';
        preview.style.display = 'none';
    });
}

// دالة لمسح كل التذاكر
function clearTickets() {
    if (confirm('هل أنت متأكد من حذف جميع التذاكر؟')) {
        tickets = { cctv: [], ce: [], 'free-orders': [], complaints: [], 'time-table': [] };
        localStorage.setItem('cloudCrowdTickets', JSON.stringify(tickets));
        renderTickets();
    }
}

// معالجة إرسال النموذج لدعم التعديل والإضافة
document.addEventListener('DOMContentLoaded', () => {
    const ticketForm = document.getElementById('ticket-form');
    if (ticketForm) {
        // Remove any existing submit handlers to prevent duplicates
        ticketForm.removeEventListener('submit', window._cloudCrowdTicketSubmitHandler);

        // Define the handler function
        window._cloudCrowdTicketSubmitHandler = function(e) {
            e.preventDefault();
            const formData = new FormData(e.target);
            const ticketIndex = formData.get('ticketIndex');
            
            if (ticketIndex !== null && ticketIndex !== '' && tickets[currentSection][ticketIndex]) {
                // حالة التعديل على تذكرة موجودة
                const ticket = tickets[currentSection][ticketIndex];
                ticket.status = formData.get('status');
                ticket.actionTaken = formData.get('actionTaken');
            } else {
                // حالة إضافة تذكرة جديدة
                const ticketData = {};
                formFields[currentSection].forEach(field => {
                    if (field.type === 'multi-select') {
                        const multiSelect = document.querySelector(`.multi-select[data-name="${field.name}"]`);
                        ticketData[field.name] = multiSelect
                            ? Array.from(multiSelect.querySelectorAll('input:checked')).map(cb => cb.value)
                            : [];
                    } else if (field.type === 'file') {
                        const input = e.target.elements[field.name];
                        ticketData[field.name] = input && (input.dataset.pasted || (input.files && input.files[0] ? URL.createObjectURL(input.files[0]) : ''));
                    } else {
                        const input = e.target.elements[field.name];
                        if (input) {
                            ticketData[field.name] = input.value;
                        }
                    }
                });
                tickets[currentSection].push(ticketData);
            }

            saveTicketsToStorage();
            renderTickets();
            closeModal();
        };

        // Attach the handler
        ticketForm.addEventListener('submit', window._cloudCrowdTicketSubmitHandler);
    } else {
        console.error('Element with ID "ticket-form" not found.');
    }
});

// تحميل التذاكر عند فتح الصفحة
window.addEventListener('load', () => {
    const savedTickets = localStorage.getItem('cloudCrowdTickets');
    if (savedTickets) {
        tickets = JSON.parse(savedTickets);
    }
});