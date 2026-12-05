document.addEventListener("DOMContentLoaded", function () {

    const legalService = document.getElementById("legalService");
    const lawyerSelect = document.getElementById("lawyerSelect");
    const appointmentDate = document.getElementById("appointmentDate");
    const appointmentTime = document.getElementById("appointmentTime");

    const lawyersByService = {
        "Corporate Law": ["Advocate Karan Mehta"],
        "Criminal Law": ["Advocate Rahul Sharma"],
        "Family Law": ["Advocate Priya Verma"],
        "Civil Law": ["Advocate Amit Singh"]
    };

    // Update lawyer dropdown
    function updateLawyers() {

        const service = legalService.value;

        lawyerSelect.innerHTML =
            '<option value="">Select Lawyer</option>';

        appointmentTime.innerHTML =
            '<option value="">Select lawyer and date first</option>';

        appointmentTime.disabled = true;

        const lawyers = lawyersByService[service];

        if (!lawyers) {
            lawyerSelect.disabled = true;
            return;
        }

        lawyers.forEach(function (lawyer) {
            const option = document.createElement("option");
            option.value = lawyer;
            option.textContent = lawyer;
            lawyerSelect.appendChild(option);
        });

        lawyerSelect.disabled = false;
    }

    // Update available appointment times
    function updateAppointmentTimes() {

        const lawyer = lawyerSelect.value;
        const date = appointmentDate.value;

        appointmentTime.innerHTML = "";

        if (!lawyer || !date) {
            appointmentTime.innerHTML =
                '<option value="">Select lawyer and date first</option>';

            appointmentTime.disabled = true;
            return;
        }

        // Sample appointment slots
        const timeSlots = [
            "10:00 AM",
            "11:00 AM",
            "12:00 PM",
            "02:00 PM",
            "03:00 PM",
            "04:00 PM",
            "05:00 PM"
        ];

        const firstOption = document.createElement("option");
        firstOption.value = "";
        firstOption.textContent = "Select Appointment Time";

        appointmentTime.appendChild(firstOption);

        timeSlots.forEach(function (time) {

            const option = document.createElement("option");

            option.value = time;
            option.textContent = time;

            appointmentTime.appendChild(option);

        });

        appointmentTime.disabled = false;
    }

    legalService.addEventListener("change", function () {
        updateLawyers();
    });

    lawyerSelect.addEventListener("change", updateAppointmentTimes);

    appointmentDate.addEventListener("change", updateAppointmentTimes);

    updateLawyers();

});
document.addEventListener("DOMContentLoaded", function () {

    const themeSelect = document.getElementById("themeSelect");

    if (!themeSelect) return;

    const savedTheme = localStorage.getItem("legalEaseTheme") || "system";

    function applyTheme(theme) {

        let darkMode = false;

        if (theme === "dark") {
            darkMode = true;
        } else if (theme === "system") {
            darkMode = window.matchMedia(
                "(prefers-color-scheme: dark)"
            ).matches;
        }

        document.documentElement.classList.toggle(
            "dark-theme",
            darkMode
        );
    }

    themeSelect.value = savedTheme;
    applyTheme(savedTheme);

    themeSelect.addEventListener("change", function () {
        localStorage.setItem("legalEaseTheme", this.value);
        applyTheme(this.value);
    });

});