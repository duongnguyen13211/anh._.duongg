// Properly initializing variables
let jobs = [];
let students = [];

// Function to render jobs
function renderJobs() {
    const jobsContainer = document.getElementById('jobs');
    jobsContainer.innerHTML = '';
    jobs.forEach(job => {
        const jobElement = document.createElement('div');
        jobElement.textContent = job.title;
        jobsContainer.appendChild(jobElement);
    });
}

// Function to render students
function renderStudents() {
    const studentsContainer = document.getElementById('students');
    studentsContainer.innerHTML = '';
    students.forEach(student => {
        const studentElement = document.createElement('div');
        studentElement.textContent = student.name;
        studentsContainer.appendChild(studentElement);
    });
}

// Toggle like/unlike functionality
function toggleLike(element) {
    element.classList.toggle('liked');
}

// Handling events with proper listeners
document.addEventListener('DOMContentLoaded', () => {
    try {
        renderJobs();
        renderStudents();
        document.querySelectorAll('.like-button').forEach(button => {
            button.addEventListener('click', function() {
                toggleLike(this);
            });
        });
    } catch (error) {
        console.error('Error in rendering:', error);
    }
});