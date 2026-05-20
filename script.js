

// Form Switcher
function toggleForm() {
    const login = document.getElementById('login-container');
    const reg = document.getElementById('register-container');
    const forgot = document.getElementById('forgot-container');
    
    if (forgot && forgot.style.display === 'block') {
        forgot.style.display = 'none';
        login.style.display = 'block';
        return;
    }
    
    if (login.style.display === 'none') {
        login.style.display = 'block';
        reg.style.display = 'none';
    } else {
        login.style.display = 'none';
        reg.style.display = 'block';
    }
}

function toggleForgot() {
    const login = document.getElementById('login-container');
    const reg = document.getElementById('register-container');
    const forgot = document.getElementById('forgot-container');
    
    login.style.display = 'none';
    reg.style.display = 'none';
    forgot.style.display = 'block';
    document.getElementById('forgot-step-1').style.display = 'block';
    document.getElementById('forgot-step-2').style.display = 'none';
}

async function sendOTP() {
    const email = document.getElementById('forgot-email').value;
    if(!email) return alert('Enter registered email');

    const res = await fetch('/cgi-bin/forgot.py', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `email=${encodeURIComponent(email)}`
    });
    const data = await res.json();
    alert(data.message);
    if(data.status === 'success') {
        // Simulating email:
        alert(`[SIMULATED EMAIL]\nYour OTP is: ${data.mock_otp}`);
        document.getElementById('forgot-step-1').style.display = 'none';
        document.getElementById('forgot-step-2').style.display = 'block';
    }
}

async function resetPassword() {
    const email = document.getElementById('forgot-email').value;
    const otp = document.getElementById('forgot-otp').value;
    const pass = document.getElementById('forgot-new-password').value;
    
    if(!otp || !pass) return alert('Fill all fields');

    const res = await fetch('/cgi-bin/reset.py', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `email=${encodeURIComponent(email)}&otp=${encodeURIComponent(otp)}&password=${encodeURIComponent(pass)}`
    });
    const data = await res.json();
    alert(data.message);
    if(data.status === 'success') {
        toggleForgot(); // go back to login
        toggleForm(); // ensures login is visible
        document.getElementById('login-container').style.display = 'block';
        document.getElementById('forgot-container').style.display = 'none';
    }
}

// Authentication Logic
async function studentRegister() {
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const pass = document.getElementById('reg-password').value;
    const subject = document.getElementById('reg-subject').value;
    if(!name || !email || !pass) return alert('Fill all fields');

    const res = await fetch('/cgi-bin/register.py', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}&password=${encodeURIComponent(pass)}&subject=${encodeURIComponent(subject)}`
    });
    const data = await res.json();
    alert(data.message);
    if(data.status === 'success') {
        toggleForm();
    }
}

async function studentLogin() {
    const name = document.getElementById('login-name').value;
    const email = document.getElementById('login-email').value;
    const pass = document.getElementById('login-password').value;
    if(!name || !email || !pass) return alert('Fill all fields');

    const res = await fetch('/cgi-bin/login.py', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}&password=${encodeURIComponent(pass)}`
    });
    const data = await res.json();
    if(data.status === 'success') {
        localStorage.setItem('studentLoggedIn', 'true');
        if(data.name) localStorage.setItem('studentName', data.name);
        if(data.email) localStorage.setItem('studentEmail', data.email);
        if(data.subject) localStorage.setItem('studentSubject', data.subject);
        window.location.href = 'dashboard.html';
    } else {
        alert(data.message);
    }
}

async function adminLogin() {
    const email = document.getElementById('admin-email').value;
    const pass = document.getElementById('admin-password').value;
    if(!email || !pass) return alert('Fill all fields');

    const res = await fetch('/cgi-bin/admin.py', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `email=${encodeURIComponent(email)}&password=${encodeURIComponent(pass)}`
    });
    const data = await res.json();
    if(data.status === 'success') {
        window.location.href = 'admin_dashboard.html';
    } else {
        alert(data.message);
    }
}

async function submitFeedback(event, formElement) {
    event.preventDefault();
    const name = formElement.name.value;
    const email = formElement.email.value;
    const message = formElement.message.value;

    if (!name || !email || !message) return alert('Fill all fields');

    const res = await fetch('/cgi-bin/feedback.py', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}&message=${encodeURIComponent(message)}`
    });
    const data = await res.json();
    alert(data.message);
    if(data.status === 'success') {
        formElement.reset();
    }
}

function logoutStudent() {
    localStorage.removeItem('studentLoggedIn');
    localStorage.removeItem('studentName');
    localStorage.removeItem('studentEmail');
    localStorage.removeItem('studentSubject');
    window.location.href = 'index.html';
}

const logout = logoutStudent; // Global alias for backward compatibility

// Backend Persistence Logic
async function syncProgressToBackend() {
    const email = localStorage.getItem('studentEmail');
    const progress = localStorage.getItem('codingProgress');
    if (!email || !progress) return;

    try {
        const formData = new FormData();
        formData.append('action', 'save');
        formData.append('email', email);
        formData.append('progress', progress);

        const res = await fetch('/cgi-bin/manage_progress.py', {
            method: 'POST',
            body: formData
        });
        const data = await res.json();
        console.log('Progress synced:', data);
    } catch (e) {
        console.error('Sync failed:', e);
    }
}

async function fetchProgressFromBackend() {
    const email = localStorage.getItem('studentEmail');
    if (!email) return;

    try {
        const res = await fetch(`/cgi-bin/manage_progress.py?action=get&email=${encodeURIComponent(email)}`);
        const data = await res.json();
        if (data.status === 'success' && data.progress) {
            localStorage.setItem('codingProgress', JSON.stringify(data.progress));
            // Trigger local UI updates if on sandbox
            if (typeof renderSidebar === 'function') renderSidebar();
        }
    } catch (e) {
        console.error('Fetch failed:', e);
    }
}

// AI Assistant logic removed for performance and focus.
