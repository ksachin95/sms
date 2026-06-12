// SCALive Student Management System - Main JavaScript Logic

// --- STATE MANAGEMENT ---
let students = [];
let courses = [];
let currentEditingStudentId = null;
let currentDeletingStudentId = null;
let currentDeletingCourseName = null;
let currentEditingCourseName = null;

const STORAGE_KEYS = {
  STUDENTS: 'scalive_sms_students',
  COURSES: 'scalive_sms_courses',
  THEME: 'scalive_sms_theme'
};

// Seed Data
const DEFAULT_COURSES = [
  "Web Development",
  "Data Science",
  "Python Programming",
  "UX/UI Design",
  "Cyber Security"
];

const DEFAULT_STUDENTS = [
  {
    id: "SCA-1001",
    name: "Aarav Sharma",
    email: "aarav.sharma@example.com",
    phone: "9876543210",
    course: "Web Development",
    enrollDate: "2026-01-15",
    status: "Active"
  },
  {
    id: "SCA-1002",
    name: "Neha Patel",
    email: "neha.patel@example.com",
    phone: "9123456789",
    course: "Data Science",
    enrollDate: "2026-02-10",
    status: "Active"
  },
  {
    id: "SCA-1003",
    name: "Rohan Verma",
    email: "rohan.verma@example.com",
    phone: "9871234560",
    course: "Python Programming",
    enrollDate: "2026-03-01",
    status: "Completed"
  },
  {
    id: "SCA-1004",
    name: "Anjali Gupta",
    email: "anjali.gupta@example.com",
    phone: "9988776655",
    course: "UX/UI Design",
    enrollDate: "2025-11-20",
    status: "Completed"
  },
  {
    id: "SCA-1005",
    name: "Vikram Singh",
    email: "vikram.singh@example.com",
    phone: "9000111222",
    course: "Cyber Security",
    enrollDate: "2026-04-12",
    status: "Dropped"
  },
  {
    id: "SCA-1006",
    name: "Pooja Reddy",
    email: "pooja.reddy@example.com",
    phone: "9654321098",
    course: "Web Development",
    enrollDate: "2026-05-01",
    status: "Active"
  }
];

// Load App Data
function initData() {
  const storedCourses = localStorage.getItem(STORAGE_KEYS.COURSES);
  const storedStudents = localStorage.getItem(STORAGE_KEYS.STUDENTS);

  if (storedCourses) {
    courses = JSON.parse(storedCourses);
  } else {
    courses = [...DEFAULT_COURSES];
    localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(courses));
  }

  if (storedStudents) {
    students = JSON.parse(storedStudents);
  } else {
    students = [...DEFAULT_STUDENTS];
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
  }
}

function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// --- DOM ELEMENTS ---
const elements = {
  themeToggle: document.getElementById('theme-toggle'),
  themeIconSun: document.getElementById('theme-icon-sun'),
  themeIconMoon: document.getElementById('theme-icon-moon'),
  currentTime: document.getElementById('current-time'),
  currentDate: document.getElementById('current-date'),
  pageTitle: document.getElementById('page-title'),
  pageSubtitle: document.getElementById('page-subtitle'),
  
  // Navigation
  navItems: document.querySelectorAll('.sidebar-nav-item'),
  panels: document.querySelectorAll('.content-panel'),
  
  // Dashboard KPIs
  kpiTotalStudents: document.getElementById('kpi-total-students'),
  kpiActiveStudents: document.getElementById('kpi-active-students'),
  kpiCompletedStudents: document.getElementById('kpi-completed-students'),
  kpiDroppedStudents: document.getElementById('kpi-dropped-students'),
  courseChartContainer: document.getElementById('course-chart-container'),
  statusDonutChart: document.getElementById('status-donut-chart'),
  statusDonutTotal: document.getElementById('status-donut-total'),
  legendActiveVal: document.getElementById('legend-active-val'),
  legendCompletedVal: document.getElementById('legend-completed-val'),
  legendDroppedVal: document.getElementById('legend-dropped-val'),
  
  // Student Panel Elements
  searchStudents: document.getElementById('search-students'),
  filterCourse: document.getElementById('filter-course'),
  filterStatus: document.getElementById('filter-status'),
  btnClearFilters: document.getElementById('btn-clear-filters'),
  btnAddStudent: document.getElementById('btn-add-student'),
  studentsTableBody: document.getElementById('students-table-body'),
  studentsEmptyState: document.getElementById('students-empty-state'),
  
  // Course Panel Elements
  courseForm: document.getElementById('course-form'),
  courseFormTitle: document.getElementById('course-form-title'),
  courseNameInput: document.getElementById('course-name-input'),
  courseNameError: document.getElementById('course-name-error'),
  editCourseOldName: document.getElementById('edit-course-old-name'),
  btnSaveCourse: document.getElementById('btn-save-course'),
  btnCancelCourseEdit: document.getElementById('btn-cancel-course-edit'),
  coursesListContainer: document.getElementById('courses-list-container'),
  coursesEmptyState: document.getElementById('courses-empty-state'),
  
  // Modals
  studentModal: document.getElementById('student-modal'),
  studentForm: document.getElementById('student-form'),
  studentIdField: document.getElementById('student-id-field'),
  studentModalTitle: document.getElementById('student-modal-title'),
  studentName: document.getElementById('student-name'),
  studentEmail: document.getElementById('student-email'),
  studentPhone: document.getElementById('student-phone'),
  studentCourseSelect: document.getElementById('student-course'),
  studentDate: document.getElementById('student-date'),
  studentStatus: document.getElementById('student-status'),
  
  studentNameError: document.getElementById('student-name-error'),
  studentEmailError: document.getElementById('student-email-error'),
  studentPhoneError: document.getElementById('student-phone-error'),
  
  btnCancelStudent: document.getElementById('btn-cancel-student'),
  btnSubmitStudent: document.getElementById('btn-submit-student'),
  btnCloseStudentModal: document.getElementById('btn-close-student-modal'),
  
  // Delete Modals
  deleteModal: document.getElementById('delete-modal'),
  btnCancelDelete: document.getElementById('btn-cancel-delete'),
  btnConfirmDelete: document.getElementById('btn-confirm-delete'),
  btnCloseDeleteModal: document.getElementById('btn-close-delete-modal'),
  
  courseDeleteModal: document.getElementById('course-delete-modal'),
  courseDeleteWarningText: document.getElementById('course-delete-warning-text'),
  btnCancelCourseDelete: document.getElementById('btn-cancel-course-delete'),
  btnConfirmCourseDelete: document.getElementById('btn-confirm-course-delete'),
  btnCloseCourseDeleteModal: document.getElementById('btn-close-course-delete-modal'),
  
  toastContainer: document.getElementById('toast-container')
};

// --- SYSTEM CLOCK & TIME ---
function updateClock() {
  const now = new Date();
  
  // Format Time
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12; // Hour '0' should be '12'
  elements.currentTime.textContent = `${hours}:${minutes}:${seconds} ${ampm}`;
  
  // Format Date
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  elements.currentDate.textContent = now.toLocaleDateString('en-US', options);
}

// --- THEME SWITCHER ---
function initTheme() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  
  if (savedTheme === 'dark') {
    elements.themeIconSun.style.display = 'block';
    elements.themeIconMoon.style.display = 'none';
  } else {
    elements.themeIconSun.style.display = 'none';
    elements.themeIconMoon.style.display = 'block';
  }
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem(STORAGE_KEYS.THEME, newTheme);
  
  if (newTheme === 'dark') {
    elements.themeIconSun.style.display = 'block';
    elements.themeIconMoon.style.display = 'none';
    showToast('Switched to Dark Mode', 'info');
  } else {
    elements.themeIconSun.style.display = 'none';
    elements.themeIconMoon.style.display = 'block';
    showToast('Switched to Light Mode', 'info');
  }
}

// --- TOAST NOTIFICATIONS ---
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let iconClass = 'fa-circle-check';
  if (type === 'danger') iconClass = 'fa-triangle-exclamation';
  if (type === 'warning') iconClass = 'fa-triangle-exclamation';
  if (type === 'info') iconClass = 'fa-circle-info';
  
  toast.innerHTML = `
    <i class="fa-solid ${iconClass}"></i>
    <span>${message}</span>
  `;
  
  elements.toastContainer.appendChild(toast);
  
  // Remove after 3s
  setTimeout(() => {
    toast.style.animation = 'fadeIn 0.3s ease-out reverse forwards';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

// --- NAVIGATION & ROUTING ---
function handleNavigation(e) {
  const navItem = e.currentTarget;
  const targetPanelId = navItem.getAttribute('data-target');
  
  // Update Active Link styling
  elements.navItems.forEach(item => item.classList.remove('active'));
  navItem.classList.add('active');
  
  // Switch Panels
  elements.panels.forEach(panel => {
    panel.classList.remove('active');
    if (panel.id === targetPanelId) {
      panel.classList.add('active');
    }
  });
  
  // Update page header info
  updateHeaderInfo(targetPanelId);
  
  // Trigger appropriate panel renders
  if (targetPanelId === 'panel-dashboard') {
    renderDashboard();
  } else if (targetPanelId === 'panel-students') {
    renderStudentsList();
  } else if (targetPanelId === 'panel-courses') {
    renderCoursesList();
  }
}

function updateHeaderInfo(panelId) {
  if (panelId === 'panel-dashboard') {
    elements.pageTitle.textContent = "Dashboard";
    elements.pageSubtitle.textContent = "Track records, check analytics, and manage enrollments.";
  } else if (panelId === 'panel-students') {
    elements.pageTitle.textContent = "Student Directory";
    elements.pageSubtitle.textContent = "Search, filter, update details, or delete student profiles.";
  } else if (panelId === 'panel-courses') {
    elements.pageTitle.textContent = "Course Manager";
    elements.pageSubtitle.textContent = "Add, update, and manage student course categories.";
  }
}

// --- DASHBOARD RENDERER ---
function renderDashboard() {
  const total = students.length;
  const active = students.filter(s => s.status === 'Active').length;
  const completed = students.filter(s => s.status === 'Completed').length;
  const dropped = students.filter(s => s.status === 'Dropped').length;
  
  // Render KPIs with countup effect (simple value assignment here)
  elements.kpiTotalStudents.textContent = total;
  elements.kpiActiveStudents.textContent = active;
  elements.kpiCompletedStudents.textContent = completed;
  elements.kpiDroppedStudents.textContent = dropped;
  
  // Render CSS horizontal bar charts
  renderCourseChart();
  
  // Render CSS conic-gradient donut chart
  renderStatusDonut(total, active, completed, dropped);
}

function renderCourseChart() {
  elements.courseChartContainer.innerHTML = '';
  
  if (courses.length === 0) {
    elements.courseChartContainer.innerHTML = `
      <div class="empty-state" style="padding: 1.5rem 0;">
        <i class="fa-solid fa-book-open" style="font-size: 2rem;"></i>
        <h3>No courses available</h3>
      </div>
    `;
    return;
  }
  
  // Calculate enrollment count per course
  const courseCounts = {};
  courses.forEach(c => courseCounts[c] = 0);
  
  students.forEach(s => {
    if (courseCounts[s.course] !== undefined) {
      courseCounts[s.course]++;
    } else if (s.course) {
      // Handles unassigned or custom items
      if (!courseCounts[s.course]) {
        courseCounts[s.course] = 0;
      }
      courseCounts[s.course]++;
    }
  });
  
  // Find highest enrollment count to scale chart relatively
  const counts = Object.values(courseCounts);
  const maxCount = Math.max(...counts, 1); // Avoid division by 0
  
  // Render Horizontal CSS Bars
  const colors = [
    'var(--chart-gradient-1)',
    'var(--chart-gradient-2)',
    'var(--chart-gradient-3)',
    'var(--chart-gradient-4)',
    'var(--chart-gradient-5)'
  ];
  
  courses.forEach((courseName, index) => {
    const count = courseCounts[courseName] || 0;
    const percentage = (count / maxCount) * 100;
    const color = colors[index % colors.length];
    
    const barItem = document.createElement('div');
    barItem.className = 'course-bar-item';
    barItem.innerHTML = `
      <div class="course-bar-label" title="${courseName}">${courseName}</div>
      <div class="course-bar-wrapper">
        <div class="course-bar-fill" style="width: 0%; background: ${color};"></div>
      </div>
      <div class="course-bar-value">${count} Enrolled</div>
    `;
    elements.courseChartContainer.appendChild(barItem);
    
    // Trigger animation frame for fluid expansion transition
    requestAnimationFrame(() => {
      setTimeout(() => {
        const fill = barItem.querySelector('.course-bar-fill');
        if (fill) fill.style.width = `${percentage}%`;
      }, 50);
    });
  });
}

function renderStatusDonut(total, active, completed, dropped) {
  elements.statusDonutTotal.textContent = total;
  
  let activePct = 0;
  let completedPct = 0;
  let droppedPct = 0;
  
  if (total > 0) {
    activePct = (active / total) * 100;
    completedPct = (completed / total) * 100;
    droppedPct = (dropped / total) * 100;
  }
  
  // Conic gradient calculations
  // Active goes from 0% to activePct%
  // Completed goes from activePct% to (activePct + completedPct)%
  // Dropped goes from (activePct + completedPct)% to 100%
  const activeEnd = activePct;
  const completedEnd = activePct + completedPct;
  
  if (total === 0) {
    elements.statusDonutChart.style.background = `conic-gradient(var(--text-muted) 0% 100%)`;
  } else {
    // Colors match: Active -> #10b981 (emerald), Completed -> #3b82f6 (blue), Dropped -> #ef4444 (red)
    elements.statusDonutChart.style.background = `conic-gradient(
      #10b981 0% ${activeEnd}%, 
      #3b82f6 ${activeEnd}% ${completedEnd}%, 
      #ef4444 ${completedEnd}% 100%
    )`;
  }
  
  // Update Legend Stats text
  elements.legendActiveVal.textContent = `${active} (${Math.round(activePct)}%)`;
  elements.legendCompletedVal.textContent = `${completed} (${Math.round(completedPct)}%)`;
  elements.legendDroppedVal.textContent = `${dropped} (${Math.round(droppedPct)}%)`;
}

// --- STUDENT DIRECTORY & CRUD ---

function populateFilterDropdowns() {
  const currentFilterVal = elements.filterCourse.value;
  elements.filterCourse.innerHTML = '<option value="">All Courses</option>';
  
  courses.forEach(c => {
    const option = document.createElement('option');
    option.value = c;
    option.textContent = c;
    elements.filterCourse.appendChild(option);
  });
  
  // Restore filter selection if it still exists
  if (courses.includes(currentFilterVal)) {
    elements.filterCourse.value = currentFilterVal;
  }
}

function populateModalCourseDropdown() {
  elements.studentCourseSelect.innerHTML = '<option value="" disabled selected>Select Course</option>';
  courses.forEach(c => {
    const option = document.createElement('option');
    option.value = c;
    option.textContent = c;
    elements.studentCourseSelect.appendChild(option);
  });
}

function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function renderStudentsList() {
  const searchQuery = elements.searchStudents.value.toLowerCase().trim();
  const selectedCourse = elements.filterCourse.value;
  const selectedStatus = elements.filterStatus.value;
  
  elements.studentsTableBody.innerHTML = '';
  
  // Filter Dataset
  const filteredStudents = students.filter(student => {
    // Search query matches Name, Email, Phone, ID, or Course
    const matchesSearch = !searchQuery || 
      student.name.toLowerCase().includes(searchQuery) ||
      student.email.toLowerCase().includes(searchQuery) ||
      student.phone.toLowerCase().includes(searchQuery) ||
      student.id.toLowerCase().includes(searchQuery) ||
      student.course.toLowerCase().includes(searchQuery);
      
    // Course filter
    const matchesCourse = !selectedCourse || student.course === selectedCourse;
    
    // Status filter
    const matchesStatus = !selectedStatus || student.status === selectedStatus;
    
    return matchesSearch && matchesCourse && matchesStatus;
  });
  
  if (filteredStudents.length === 0) {
    elements.studentsTableBody.style.display = 'none';
    elements.studentsEmptyState.style.display = 'flex';
  } else {
    elements.studentsTableBody.style.display = 'table-row-group';
    elements.studentsEmptyState.style.display = 'none';
    
    filteredStudents.forEach(student => {
      const tr = document.createElement('tr');
      
      const initials = getInitials(student.name);
      const statusClass = student.status.toLowerCase();
      
      tr.innerHTML = `
        <td style="font-weight: 600; font-family: 'Outfit'; color: var(--text-primary);">${student.id}</td>
        <td>
          <div class="student-name-cell">
            <div class="student-avatar-small">${initials}</div>
            <div style="display: flex; flex-direction: column;">
              <span class="student-detail-name">${escapeHtml(student.name)}</span>
              <span class="student-detail-email">${escapeHtml(student.email)}</span>
            </div>
          </div>
        </td>
        <td>${escapeHtml(student.phone)}</td>
        <td><span style="font-weight: 500;">${escapeHtml(student.course)}</span></td>
        <td>${student.enrollDate}</td>
        <td>
          <span class="status-badge ${statusClass}">${student.status}</span>
        </td>
        <td>
          <div class="table-actions">
            <button class="action-btn edit-student-btn" data-id="${student.id}" title="Edit details">
              <i class="fa-regular fa-pen-to-square"></i>
            </button>
            <button class="action-btn delete delete-student-btn" data-id="${student.id}" title="Delete record">
              <i class="fa-regular fa-trash-can"></i>
            </button>
          </div>
        </td>
      `;
      elements.studentsTableBody.appendChild(tr);
    });
    
    // Attach event listeners to newly rendered table buttons
    document.querySelectorAll('.edit-student-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        openEditStudentModal(id);
      });
    });
    
    document.querySelectorAll('.delete-student-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        openDeleteStudentModal(id);
      });
    });
  }
}

// Student Form Validation
function validateStudentForm() {
  let isValid = true;
  
  // Name validation
  const name = elements.studentName.value.trim();
  if (name.length < 3) {
    elements.studentName.classList.add('is-invalid');
    elements.studentNameError.style.display = 'block';
    isValid = false;
  } else {
    elements.studentName.classList.remove('is-invalid');
    elements.studentNameError.style.display = 'none';
  }
  
  // Email validation
  const email = elements.studentEmail.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    elements.studentEmail.classList.add('is-invalid');
    elements.studentEmailError.style.display = 'block';
    isValid = false;
  } else {
    elements.studentEmail.classList.remove('is-invalid');
    elements.studentEmailError.style.display = 'none';
  }
  
  // Phone validation (10 digit format)
  const phone = elements.studentPhone.value.trim();
  const phoneRegex = /^[0-9]{10}$/;
  if (!phoneRegex.test(phone)) {
    elements.studentPhone.classList.add('is-invalid');
    elements.studentPhoneError.style.display = 'block';
    isValid = false;
  } else {
    elements.studentPhone.classList.remove('is-invalid');
    elements.studentPhoneError.style.display = 'none';
  }
  
  // Course selection validation
  if (!elements.studentCourseSelect.value) {
    elements.studentCourseSelect.classList.add('is-invalid');
    isValid = false;
  } else {
    elements.studentCourseSelect.classList.remove('is-invalid');
  }
  
  // Enrollment date validation
  if (!elements.studentDate.value) {
    elements.studentDate.classList.add('is-invalid');
    isValid = false;
  } else {
    elements.studentDate.classList.remove('is-invalid');
  }
  
  return isValid;
}

// Open modals
function openAddStudentModal() {
  currentEditingStudentId = null;
  elements.studentModalTitle.textContent = "Add Student Record";
  elements.studentForm.reset();
  
  // Reset form validation classes
  elements.studentName.classList.remove('is-invalid');
  elements.studentEmail.classList.remove('is-invalid');
  elements.studentPhone.classList.remove('is-invalid');
  elements.studentCourseSelect.classList.remove('is-invalid');
  elements.studentDate.classList.remove('is-invalid');
  
  elements.studentNameError.style.display = 'none';
  elements.studentEmailError.style.display = 'none';
  elements.studentPhoneError.style.display = 'none';
  
  // Set default enrollment date as today
  const today = new Date().toISOString().split('T')[0];
  elements.studentDate.value = today;
  elements.studentStatus.value = "Active";
  
  populateModalCourseDropdown();
  
  elements.studentModal.classList.add('active');
}

function openEditStudentModal(id) {
  currentEditingStudentId = id;
  const student = students.find(s => s.id === id);
  if (!student) return;
  
  elements.studentModalTitle.textContent = "Edit Student Details";
  
  // Reset validations
  elements.studentName.classList.remove('is-invalid');
  elements.studentEmail.classList.remove('is-invalid');
  elements.studentPhone.classList.remove('is-invalid');
  elements.studentCourseSelect.classList.remove('is-invalid');
  elements.studentDate.classList.remove('is-invalid');
  
  elements.studentNameError.style.display = 'none';
  elements.studentEmailError.style.display = 'none';
  elements.studentPhoneError.style.display = 'none';
  
  populateModalCourseDropdown();
  
  // Populate Form
  elements.studentIdField.value = student.id;
  elements.studentName.value = student.name;
  elements.studentEmail.value = student.email;
  elements.studentPhone.value = student.phone;
  elements.studentCourseSelect.value = student.course;
  elements.studentDate.value = student.enrollDate;
  elements.studentStatus.value = student.status;
  
  elements.studentModal.classList.add('active');
}

function closeStudentModal() {
  elements.studentModal.classList.remove('active');
  currentEditingStudentId = null;
}

function handleSaveStudent() {
  if (!validateStudentForm()) return;
  
  const idVal = elements.studentIdField.value;
  const nameVal = elements.studentName.value.trim();
  const emailVal = elements.studentEmail.value.trim();
  const phoneVal = elements.studentPhone.value.trim();
  const courseVal = elements.studentCourseSelect.value;
  const dateVal = elements.studentDate.value;
  const statusVal = elements.studentStatus.value;
  
  if (currentEditingStudentId) {
    // Update Mode
    const index = students.findIndex(s => s.id === currentEditingStudentId);
    if (index !== -1) {
      students[index] = {
        id: currentEditingStudentId,
        name: nameVal,
        email: emailVal,
        phone: phoneVal,
        course: courseVal,
        enrollDate: dateVal,
        status: statusVal
      };
      saveData(STORAGE_KEYS.STUDENTS, students);
      showToast(`Student record for ${nameVal} updated successfully.`, 'success');
    }
  } else {
    // Create Mode
    // Generate new unique ID
    let newNum = 1001;
    if (students.length > 0) {
      // Find highest ID number
      const ids = students.map(s => {
        const match = s.id.match(/SCA-(\d+)/);
        return match ? parseInt(match[1]) : 1000;
      });
      newNum = Math.max(...ids) + 1;
    }
    const newId = `SCA-${newNum}`;
    
    const newStudent = {
      id: newId,
      name: nameVal,
      email: emailVal,
      phone: phoneVal,
      course: courseVal,
      enrollDate: dateVal,
      status: statusVal
    };
    
    students.push(newStudent);
    saveData(STORAGE_KEYS.STUDENTS, students);
    showToast(`New student ${nameVal} registered successfully.`, 'success');
  }
  
  closeStudentModal();
  renderStudentsList();
}

// Student Deletion
function openDeleteStudentModal(id) {
  currentDeletingStudentId = id;
  elements.deleteModal.classList.add('active');
}

function closeDeleteModal() {
  elements.deleteModal.classList.remove('active');
  currentDeletingStudentId = null;
}

function handleConfirmDelete() {
  if (!currentDeletingStudentId) return;
  
  const index = students.findIndex(s => s.id === currentDeletingStudentId);
  if (index !== -1) {
    const studentName = students[index].name;
    students.splice(index, 1);
    saveData(STORAGE_KEYS.STUDENTS, students);
    showToast(`Student record for ${studentName} has been deleted.`, 'danger');
  }
  
  closeDeleteModal();
  renderStudentsList();
}

// --- COURSE MANAGER & CRUD ---

function renderCoursesList() {
  elements.coursesListContainer.innerHTML = '';
  
  if (courses.length === 0) {
    elements.coursesListContainer.style.display = 'none';
    elements.coursesEmptyState.style.display = 'flex';
  } else {
    elements.coursesListContainer.style.display = 'flex';
    elements.coursesEmptyState.style.display = 'none';
    
    courses.forEach(courseName => {
      // Get student count for course
      const count = students.filter(s => s.course === courseName).length;
      
      const courseItem = document.createElement('div');
      courseItem.className = 'course-item';
      courseItem.innerHTML = `
        <div class="course-item-info">
          <span class="course-item-name">${escapeHtml(courseName)}</span>
          <span class="course-item-count">${count} Students Enrolled</span>
        </div>
        <div class="table-actions">
          <button class="action-btn edit-course-btn" data-name="${escapeHtml(courseName)}" title="Edit course name">
            <i class="fa-regular fa-pen-to-square"></i>
          </button>
          <button class="action-btn delete delete-course-btn" data-name="${escapeHtml(courseName)}" title="Delete course">
            <i class="fa-regular fa-trash-can"></i>
          </button>
        </div>
      `;
      elements.coursesListContainer.appendChild(courseItem);
    });
    
    // Attach event listeners to course buttons
    document.querySelectorAll('.edit-course-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const name = e.currentTarget.getAttribute('data-name');
        startEditCourse(name);
      });
    });
    
    document.querySelectorAll('.delete-course-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const name = e.currentTarget.getAttribute('data-name');
        openDeleteCourseModal(name);
      });
    });
  }
}

function startEditCourse(courseName) {
  currentEditingCourseName = courseName;
  elements.courseFormTitle.textContent = `Rename Course: ${courseName}`;
  elements.courseNameInput.value = courseName;
  elements.editCourseOldName.value = courseName;
  elements.btnSaveCourse.innerHTML = '<i class="fa-solid fa-check"></i> Save Changes';
  elements.btnCancelCourseEdit.style.display = 'inline-flex';
}

function cancelCourseEdit() {
  currentEditingCourseName = null;
  elements.courseFormTitle.textContent = "Create New Course";
  elements.courseForm.reset();
  elements.editCourseOldName.value = '';
  elements.btnSaveCourse.innerHTML = '<i class="fa-solid fa-plus"></i> Create Course';
  elements.btnCancelCourseEdit.style.display = 'none';
  elements.courseNameInput.classList.remove('is-invalid');
  elements.courseNameError.style.display = 'none';
}

function handleSaveCourse(e) {
  e.preventDefault();
  
  const newName = elements.courseNameInput.value.trim();
  const oldName = elements.editCourseOldName.value.trim();
  
  if (!newName) {
    elements.courseNameInput.classList.add('is-invalid');
    elements.courseNameError.textContent = "Please enter a valid course name.";
    elements.courseNameError.style.display = 'block';
    return;
  }
  
  // Check duplicates
  const isDuplicate = courses.some(c => c.toLowerCase() === newName.toLowerCase() && c !== oldName);
  if (isDuplicate) {
    elements.courseNameInput.classList.add('is-invalid');
    elements.courseNameError.textContent = "This course name already exists.";
    elements.courseNameError.style.display = 'block';
    return;
  }
  
  elements.courseNameInput.classList.remove('is-invalid');
  elements.courseNameError.style.display = 'none';
  
  if (currentEditingCourseName) {
    // Rename course
    const index = courses.findIndex(c => c === oldName);
    if (index !== -1) {
      courses[index] = newName;
      
      // Update course reference for all matching students!
      students.forEach(s => {
        if (s.course === oldName) {
          s.course = newName;
        }
      });
      
      saveData(STORAGE_KEYS.COURSES, courses);
      saveData(STORAGE_KEYS.STUDENTS, students);
      
      showToast(`Course renamed from "${oldName}" to "${newName}"`, 'success');
      cancelCourseEdit();
    }
  } else {
    // Add Course
    courses.push(newName);
    saveData(STORAGE_KEYS.COURSES, courses);
    showToast(`New course "${newName}" created.`, 'success');
    elements.courseForm.reset();
  }
  
  populateFilterDropdowns();
  renderCoursesList();
}

// Delete Course Modals
function openDeleteCourseModal(courseName) {
  currentDeletingCourseName = courseName;
  const count = students.filter(s => s.course === courseName).length;
  
  if (count > 0) {
    elements.courseDeleteWarningText.innerHTML = `
      The course <strong>"${escapeHtml(courseName)}"</strong> currently has <strong>${count} enrolled student(s)</strong>.<br><br>
      Deleting this course will set their course category to <strong>"Unassigned"</strong>. Are you sure you want to proceed?
    `;
  } else {
    elements.courseDeleteWarningText.innerHTML = `
      Are you sure you want to delete the course <strong>"${escapeHtml(courseName)}"</strong>? This cannot be undone.
    `;
  }
  
  elements.courseDeleteModal.classList.add('active');
}

function closeCourseDeleteModal() {
  elements.courseDeleteModal.classList.remove('active');
  currentDeletingCourseName = null;
}

function handleConfirmCourseDelete() {
  if (!currentDeletingCourseName) return;
  
  // Remove Course
  courses = courses.filter(c => c !== currentDeletingCourseName);
  saveData(STORAGE_KEYS.COURSES, courses);
  
  // Reassign students
  let updatedCount = 0;
  students.forEach(s => {
    if (s.course === currentDeletingCourseName) {
      s.course = "Unassigned"; // Fallback placeholder
      updatedCount++;
    }
  });
  
  if (updatedCount > 0) {
    saveData(STORAGE_KEYS.STUDENTS, students);
    showToast(`Deleted "${currentDeletingCourseName}" course and unassigned ${updatedCount} student(s).`, 'warning');
  } else {
    showToast(`Course "${currentDeletingCourseName}" deleted successfully.`, 'danger');
  }
  
  closeCourseDeleteModal();
  
  // Reset any active editing if that course was deleted
  if (currentEditingCourseName === currentDeletingCourseName) {
    cancelCourseEdit();
  }
  
  populateFilterDropdowns();
  renderCoursesList();
}

// Reset filters button
function clearFilters() {
  elements.searchStudents.value = '';
  elements.filterCourse.value = '';
  elements.filterStatus.value = '';
  showToast('Filters cleared', 'info');
  renderStudentsList();
}

// --- UTILITIES ---
function escapeHtml(str) {
  if (typeof str !== 'string') return str;
  return str.replace(/[&<>"']/g, function(match) {
    const escapes = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#x27;'
    };
    return escapes[match];
  });
}

// --- EVENT LISTENERS ---
function setupEventListeners() {
  // Theme Toggle
  elements.themeToggle.addEventListener('click', toggleTheme);
  
  // Navigation tabs
  elements.navItems.forEach(item => {
    item.addEventListener('click', handleNavigation);
  });
  
  // Student Filters
  elements.searchStudents.addEventListener('input', renderStudentsList);
  elements.filterCourse.addEventListener('change', renderStudentsList);
  elements.filterStatus.addEventListener('change', renderStudentsList);
  elements.btnClearFilters.addEventListener('click', clearFilters);
  
  // Student Modal Toggle Buttons
  elements.btnAddStudent.addEventListener('click', openAddStudentModal);
  elements.btnCloseStudentModal.addEventListener('click', closeStudentModal);
  elements.btnCancelStudent.addEventListener('click', closeStudentModal);
  elements.btnSubmitStudent.addEventListener('click', handleSaveStudent);
  
  // Student Delete Modal Actions
  elements.btnCloseDeleteModal.addEventListener('click', closeDeleteModal);
  elements.btnCancelDelete.addEventListener('click', closeDeleteModal);
  elements.btnConfirmDelete.addEventListener('click', handleConfirmDelete);
  
  // Course Form Submit
  elements.courseForm.addEventListener('submit', handleSaveCourse);
  elements.btnCancelCourseEdit.addEventListener('click', cancelCourseEdit);
  
  // Course Delete Modal Actions
  elements.btnCloseCourseDeleteModal.addEventListener('click', closeCourseDeleteModal);
  elements.btnCancelCourseDelete.addEventListener('click', closeCourseDeleteModal);
  elements.btnConfirmCourseDelete.addEventListener('click', handleConfirmCourseDelete);
  
  // Global modal overlay click close
  window.addEventListener('click', (e) => {
    if (e.target === elements.studentModal) closeStudentModal();
    if (e.target === elements.deleteModal) closeDeleteModal();
    if (e.target === elements.courseDeleteModal) closeCourseDeleteModal();
  });
}

// --- APP INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initData();
  
  // Set up header filters and forms list
  populateFilterDropdowns();
  setupEventListeners();
  
  // Start clock
  updateClock();
  setInterval(updateClock, 1000);
  
  // Initial renders
  renderDashboard();
  renderStudentsList();
  renderCoursesList();
  
  // Success message
  showToast('SCALive SMS initialized successfully.', 'success');
});
