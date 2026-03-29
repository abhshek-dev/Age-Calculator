document.addEventListener('DOMContentLoaded', () => {
    const dobInput = document.getElementById('dob');
    const form = document.getElementById('age-form');
    const resultContainer = document.getElementById('result-container');
    const resYears = document.getElementById('res-years');
    const resMonths = document.getElementById('res-months');
    const resDays = document.getElementById('res-days');
    const errorMsg = document.getElementById('error-msg');

    // Set max date to today
    const today = new Date();
    // Getting YYYY-MM-DD
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const formattedToday = `${yyyy}-${mm}-${dd}`;
    dobInput.max = formattedToday;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const dobValue = dobInput.value;
        if (!dobValue) {
            showError("Please enter a valid date.");
            return;
        }

        const dob = new Date(dobValue);
        const now = new Date();

        if (dob > now) {
            showError("Date of birth cannot be in the future.");
            return;
        }

        clearError();
        calculateAge(dob, now);
    });

    function calculateAge(birthDate, currentDate) {
        let years = currentDate.getFullYear() - birthDate.getFullYear();
        let months = currentDate.getMonth() - birthDate.getMonth();
        let days = currentDate.getDate() - birthDate.getDate();

        if (days < 0) {
            months--;
            // Get days in the previous month
            const prevMonthDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0);
            days += prevMonthDate.getDate();
        }

        if (months < 0) {
            years--;
            months += 12;
        }

        resultContainer.style.display = 'flex';
        
        // Remove old span values before animating
        resYears.innerText = "0";
        resMonths.innerText = "0";
        resDays.innerText = "0";

        animateValue(resYears, 0, years, 1000);
        animateValue(resMonths, 0, months, 1000);
        animateValue(resDays, 0, days, 1000);
    }

    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            // Ease out cubic
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            obj.innerHTML = Math.floor(easeProgress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                obj.innerHTML = end;
            }
        };
        window.requestAnimationFrame(step);
    }

    function showError(msg) {
        errorMsg.textContent = msg;
        resultContainer.style.display = 'none';
        
        // Shake animation for the card
        const card = document.querySelector('.calculator-card');
        card.animate([
            { transform: 'translateX(0)' },
            { transform: 'translateX(-10px)' },
            { transform: 'translateX(10px)' },
            { transform: 'translateX(-10px)' },
            { transform: 'translateX(10px)' },
            { transform: 'translateX(0)' }
        ], {
            duration: 400,
            easing: 'ease-in-out'
        });
    }

    function clearError() {
        errorMsg.textContent = "";
    }
});
