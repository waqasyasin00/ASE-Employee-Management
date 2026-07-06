document.getElementById('registration-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const errorBox = document.getElementById('error-message-box');
    const errorContainer = document.getElementById('error-text-container');
    
    const employeeId = document.getElementById('employee-id').value.trim();
    const fullName = document.getElementById('full-name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const department = document.getElementById('department').value;
    const designation = document.getElementById('designation').value.trim();
    const joiningDateInput = document.getElementById('joining-date').value;
    const salary = document.getElementById('salary').value.trim();
    const gender = document.querySelector('input[name="gender"]:checked');

    let errors = [];

    if (!employeeId || !fullName || !email || !phone || !department || !designation || !joiningDateInput || !salary || !gender) {
        errors.push("All form operational fields are explicitly marked as required.");
    }

    if (employeeId && !employeeId.startsWith('ASE-')) {
        errors.push("Employee ID criteria violation: System string descriptor must start with prefix 'ASE-' (e.g., ASE-0499).");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !emailRegex.test(email)) {
        errors.push("Invalid formatting syntax detected within the Email address string.");
    }

    const phoneRegex = /^\d{11}$/;
    if (phone && !phoneRegex.test(phone)) {
        errors.push("Phone Data Error: Numeric sequence must consist of exactly 11 digits (e.g., 03001234567).");
    }

    if (salary && parseFloat(salary) < 0) {
        errors.push("Financial Registry Alert: System metrics allocation for Salary metrics cannot be negative.");
    }

    if (joiningDateInput) {
        const selectedDate = new Date(joiningDateInput);
        const currentDate = new Date();
        
        selectedDate.setHours(0,0,0,0);
        currentDate.setHours(0,0,0,0);

        if (selectedDate > currentDate) {
            errors.push("Chronological bound violation: The designated Joining Date cannot reside in future timelines.");
        }
    }

    if (errors.length > 0) {
        errorContainer.innerHTML = `<ul class="list-disc pl-5 space-y-1">${errors.map(err => `<li>${err}</li>`).join('')}</ul>`;
        errorBox.classList.remove('hidden');
        errorBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
        errorBox.classList.add('hidden');
        alert(`Success: Profile for ${fullName} (${employeeId}) has been successfully compiled and registered inside system storage arrays!`);
        document.getElementById('registration-form').reset();
    }
});
// Feature Registration Line Trace: Enhanced data array boundary Checking compiled.
