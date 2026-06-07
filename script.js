// Global Variables
let animationFrameId = null;
let birthDateTime = null;
let starfieldCanvas = null;
let starfieldContext = null;
let stars = [];
const STAR_COUNT = 85;
let shootingStars = [];
const MAX_SHOOTING_STARS = 2;
let mouseX = -9999;
let mouseY = -9999;
let nebulaTime = 0;
let burstParticles = [];
let isCountingUp = true;
let countUpStartTime = null;

// Life expectancy constant (years)
const AVERAGE_LIFESPAN = 80;

// Month info mapping
const MONTHS_INFO = [
    { name: "January", days: 31 },
    { name: "February", days: 28 }, // Leap year handled dynamically
    { name: "March", days: 31 },
    { name: "April", days: 30 },
    { name: "May", days: 31 },
    { name: "June", days: 30 },
    { name: "July", days: 31 },
    { name: "August", days: 31 },
    { name: "September", days: 30 },
    { name: "October", days: 31 },
    { name: "November", days: 30 },
    { name: "December", days: 31 }
];

// Western Zodiac data
const ZODIAC_SIGNS = [
    { name: "Capricorn", emoji: "♑", start: { month: 11, day: 22 }, end: { month: 0, day: 19 } },
    { name: "Aquarius", emoji: "♒", start: { month: 0, day: 20 }, end: { month: 1, day: 18 } },
    { name: "Pisces", emoji: "♓", start: { month: 1, day: 19 }, end: { month: 2, day: 20 } },
    { name: "Aries", emoji: "♈", start: { month: 2, day: 21 }, end: { month: 3, day: 19 } },
    { name: "Taurus", emoji: "♉", start: { month: 3, day: 20 }, end: { month: 4, day: 20 } },
    { name: "Gemini", emoji: "♊", start: { month: 4, day: 21 }, end: { month: 5, day: 20 } },
    { name: "Cancer", emoji: "♋", start: { month: 5, day: 21 }, end: { month: 6, day: 22 } },
    { name: "Leo", emoji: "♌", start: { month: 6, day: 23 }, end: { month: 7, day: 22 } },
    { name: "Virgo", emoji: "♍", start: { month: 7, day: 23 }, end: { month: 8, day: 22 } },
    { name: "Libra", emoji: "♎", start: { month: 8, day: 23 }, end: { month: 9, day: 22 } },
    { name: "Scorpio", emoji: "♏", start: { month: 9, day: 23 }, end: { month: 10, day: 21 } },
    { name: "Sagittarius", emoji: "♐", start: { month: 10, day: 22 }, end: { month: 11, day: 21 } }
];

// Chinese Zodiac animals
const CHINESE_ZODIAC = [
    { name: "Rat", emoji: "🐀" },
    { name: "Ox", emoji: "🐂" },
    { name: "Tiger", emoji: "🐅" },
    { name: "Rabbit", emoji: "🐇" },
    { name: "Dragon", emoji: "🐉" },
    { name: "Snake", emoji: "🐍" },
    { name: "Horse", emoji: "🐎" },
    { name: "Goat", emoji: "🐐" },
    { name: "Monkey", emoji: "🐒" },
    { name: "Rooster", emoji: "🐓" },
    { name: "Dog", emoji: "🐕" },
    { name: "Pig", emoji: "🐖" }
];

// Birth Details by Month (Stone, Flower)
const BIRTH_METADATA = [
    { stone: "Garnet (Constancy & Loyalty)", flower: "Carnation" },
    { stone: "Amethyst (Sincerity & Peace)", flower: "Violet" },
    { stone: "Aquamarine (Courage & Health)", flower: "Daffodil" },
    { stone: "Diamond (Innocence & Love)", flower: "Daisy" },
    { stone: "Emerald (Happiness & Fertility)", flower: "Lily of the Valley" },
    { stone: "Pearl (Health & Longevity)", flower: "Rose" },
    { stone: "Ruby (Love & Passion)", flower: "Larkspur" },
    { stone: "Peridot (Fidelity & Strength)", flower: "Gladiolus" },
    { stone: "Sapphire (Wisdom & Truth)", flower: "Aster" },
    { stone: "Opal (Hope & Purity)", flower: "Marigold" },
    { stone: "Topaz (Fidelity & Healing)", flower: "Chrysanthemum" },
    { stone: "Turquoise (Success & Prosperity)", flower: "Narcissus" }
];

const ZODIAC_DETAILS = {
    "Aries": { element: "Fire", badgeClass: "element-fire", emoji: "🔥", ruling: "Mars", horoscope: "Your direct approach and burning energy are your greatest assets today. Take the leap on that deferred project." },
    "Taurus": { element: "Earth", badgeClass: "element-earth", emoji: "⛰️", ruling: "Venus", horoscope: "Stability is your sanctuary, but a small leap of faith will reveal hidden wonders in your work life today." },
    "Gemini": { element: "Air", badgeClass: "element-air", emoji: "💨", ruling: "Mercury", horoscope: "Your quick wit is flying high. Write down your fleeting inspirations; one of them is gold." },
    "Cancer": { element: "Water", badgeClass: "element-water", emoji: "💧", ruling: "Moon", horoscope: "An emotional alignment suggests a nurturing focus. Prioritize personal space to recharge your intuition." },
    "Leo": { element: "Fire", badgeClass: "element-fire", emoji: "🔥", ruling: "Sun", horoscope: "The sun fuels your expression. Lead with courage, but remember to shine a light on others too." },
    "Virgo": { element: "Earth", badgeClass: "element-earth", emoji: "⛰️", ruling: "Mercury", horoscope: "Precision is key. A minor adjustment in your daily ritual will yield massive energy returns today." },
    "Libra": { element: "Air", badgeClass: "element-air", emoji: "💨", ruling: "Venus", horoscope: "Harmonies surround you today. It is a perfect moment to bridge connections or settle old balances." },
    "Scorpio": { element: "Water", badgeClass: "element-water", emoji: "💧", ruling: "Pluto", horoscope: "Intensity is your superpower. Focus your laser gaze on single-minded goals; you will pierce any obstacle." },
    "Sagittarius": { element: "Fire", badgeClass: "element-fire", emoji: "🔥", ruling: "Jupiter", horoscope: "An expansive energy beckons you to learn or explore. Embrace spontaneous conversations." },
    "Capricorn": { element: "Earth", badgeClass: "element-earth", emoji: "⛰️", ruling: "Saturn", horoscope: "Ambitious pathways are opening. Step steady, for your endurance is highly favored in current sectors." },
    "Aquarius": { element: "Air", badgeClass: "element-air", emoji: "💨", ruling: "Uranus", horoscope: "Innovation sparks in your air grid. Break away from standard routines; the unusual path holds the key." },
    "Pisces": { element: "Water", badgeClass: "element-water", emoji: "💧", ruling: "Neptune", horoscope: "Your dreams are vivid and carry guidance. Listen to the quiet whispers of your deep imagination." }
};

const MILESTONE_WISDOM = {
    "Growth": "Embrace curiosity and self-discovery. This is the era of laying roots, learning lessons, and forming the blueprint of your future self.",
    "Ambition": "Focus on building your foundation. Direct your fiery drive toward relationships, career architecture, and finding your authentic voice in the world.",
    "Mastery": "Refine your skills and lead with authority. You have gathered the tools; now execute with precision and govern your cosmic space with poise.",
    "Wisdom": "Harvest your experiences and mentor others. Look at the patterns of your journey; pass down valuable insights, and find depth in quiet reflection.",
    "Legacy": "Radiate peace and celebrate your lifetime story. Your footprints are written in the stars; stand as an anchor of lineage, memory, and ultimate wisdom."
};

// Initialize on page load
window.addEventListener("DOMContentLoaded", () => {
    initThemeSwitcher();
    initStarfield();
    populateYearSelect();
    setupDateFormListeners();
    setupTimePickerListener();
    setupCardSpotlights();

    // Track mouse positions for canvas gravitational particles
    window.addEventListener("mousemove", e => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    window.addEventListener("mouseleave", () => {
        mouseX = -9999;
        mouseY = -9999;
    });
});

function initThemeSwitcher() {
    const savedTheme = localStorage.getItem("chronos-theme") || "supernova";
    setTheme(savedTheme);

    const themeButtons = document.querySelectorAll(".theme-btn");
    themeButtons.forEach(btn => {
        const themeName = btn.getAttribute("data-theme");
        btn.classList.toggle("active", themeName === savedTheme);
        
        btn.addEventListener("click", () => {
            themeButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            setTheme(themeName);
            localStorage.setItem("chronos-theme", themeName);
            showToast(`Theme changed to ${themeName.charAt(0).toUpperCase() + themeName.slice(1)}`);
        });
    });
}

function setTheme(themeName) {
    const themes = ["theme-supernova", "theme-nebula", "theme-aurora", "theme-deepspace"];
    themes.forEach(t => document.body.classList.remove(t));
    if (themeName !== "supernova") {
        document.body.classList.add(`theme-${themeName}`);
    }
    // Also re-generate some star colors to match theme
    if (stars && stars.length > 0) {
        stars.forEach(star => {
            star.color = getRandomStarColor();
        });
    }
}

function setupCardSpotlights() {
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
}

function setupTimePickerListener() {
    const timeInput = document.getElementById("dob-time");
    if (timeInput) {
        timeInput.addEventListener("click", function() {
            try {
                if (typeof this.showPicker === "function") {
                    this.showPicker();
                }
            } catch (e) {
                console.log("showPicker not supported: ", e);
            }
        });
    }
}

// Particle system background
function initStarfield() {
    starfieldCanvas = document.getElementById("starfield");
    starfieldContext = starfieldCanvas.getContext("2d");

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Generate stars
    stars = [];
    for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
            x: Math.random() * starfieldCanvas.width,
            y: Math.random() * starfieldCanvas.height,
            size: Math.random() * 1.5 + 0.5,
            speed: Math.random() * 0.15 + 0.05,
            alpha: Math.random() * 0.7 + 0.3,
            color: getRandomStarColor()
        });
    }

    animateStarfield();
}

function resizeCanvas() {
    if (starfieldCanvas) {
        starfieldCanvas.width = window.innerWidth;
        starfieldCanvas.height = window.innerHeight;
    }
}

function getRandomStarColor() {
    const isNebula = document.body.classList.contains("theme-nebula");
    const isAurora = document.body.classList.contains("theme-aurora");
    const isDeepSpace = document.body.classList.contains("theme-deepspace");

    if (isNebula) {
        const colors = [
            "rgba(255, 255, 255, ",
            "rgba(245, 158, 11, ",
            "rgba(249, 115, 22, ",
            "rgba(234, 179, 8, "
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    } else if (isAurora) {
        const colors = [
            "rgba(255, 255, 255, ",
            "rgba(16, 185, 129, ",
            "rgba(45, 212, 191, ",
            "rgba(99, 102, 241, "
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    } else if (isDeepSpace) {
        const colors = [
            "rgba(255, 255, 255, ",
            "rgba(203, 213, 225, ",
            "rgba(56, 189, 248, ",
            "rgba(148, 163, 184, "
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    } else {
        const colors = [
            "rgba(255, 255, 255, ",
            "rgba(139, 92, 246, ",
            "rgba(6, 182, 212, ",
            "rgba(236, 72, 153, "
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }
}

function drawNebulae() {
    nebulaTime += 1;
    const width = starfieldCanvas.width;
    const height = starfieldCanvas.height;
    
    // Choose colors based on theme
    let color1 = "rgba(139, 92, 246, 0.08)"; // Purple
    let color2 = "rgba(236, 72, 153, 0.05)"; // Pink
    
    if (document.body.classList.contains("theme-nebula")) {
        color1 = "rgba(245, 158, 11, 0.07)"; // Gold
        color2 = "rgba(249, 115, 22, 0.05)"; // Orange
    } else if (document.body.classList.contains("theme-aurora")) {
        color1 = "rgba(16, 185, 129, 0.08)"; // Emerald
        color2 = "rgba(45, 212, 191, 0.05)"; // Teal
    } else if (document.body.classList.contains("theme-deepspace")) {
        color1 = "rgba(56, 189, 248, 0.06)"; // Ice Blue
        color2 = "rgba(100, 116, 139, 0.04)"; // Slate
    }

    // Cloud 1
    const x1 = width * 0.5 + Math.cos(nebulaTime * 0.002) * width * 0.2;
    const y1 = height * 0.45 + Math.sin(nebulaTime * 0.001) * height * 0.15;
    const rad1 = Math.min(width, height) * 0.6;
    
    const grad1 = starfieldContext.createRadialGradient(x1, y1, 0, x1, y1, rad1);
    grad1.addColorStop(0, color1);
    grad1.addColorStop(1, "rgba(0, 0, 0, 0)");
    
    starfieldContext.fillStyle = grad1;
    starfieldContext.beginPath();
    starfieldContext.arc(x1, y1, rad1, 0, Math.PI * 2);
    starfieldContext.fill();

    // Cloud 2
    const x2 = width * 0.35 + Math.sin(nebulaTime * 0.0015) * width * 0.15;
    const y2 = height * 0.55 + Math.cos(nebulaTime * 0.0025) * height * 0.1;
    const rad2 = Math.min(width, height) * 0.5;
    
    const grad2 = starfieldContext.createRadialGradient(x2, y2, 0, x2, y2, rad2);
    grad2.addColorStop(0, color2);
    grad2.addColorStop(1, "rgba(0, 0, 0, 0)");
    
    starfieldContext.fillStyle = grad2;
    starfieldContext.beginPath();
    starfieldContext.arc(x2, y2, rad2, 0, Math.PI * 2);
    starfieldContext.fill();
}

function animateStarfield() {
    starfieldContext.clearRect(0, 0, starfieldCanvas.width, starfieldCanvas.height);

    // Render gas clouds in background
    drawNebulae();

    stars.forEach(star => {
        // Render star
        starfieldContext.fillStyle = star.color + star.alpha + ")";
        starfieldContext.beginPath();
        starfieldContext.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        starfieldContext.fill();

        // Move star down slowly with default speed
        let dx = 0;
        let dy = star.speed;

        // Gravitational mouse influence
        if (mouseX > 0 && mouseY > 0) {
            const xDiff = mouseX - star.x;
            const yDiff = mouseY - star.y;
            const dist = Math.sqrt(xDiff * xDiff + yDiff * yDiff);
            if (dist < 220) {
                const force = ((220 - dist) / 220) * 0.45;
                dx += (xDiff / dist) * force;
                dy += (yDiff / dist) * force;
            }
        }

        star.x += dx;
        star.y += dy;

        // Reset if offscreen
        if (star.y > starfieldCanvas.height) {
            star.y = 0;
            star.x = Math.random() * starfieldCanvas.width;
        }
    });

    // Shooting Stars Logic
    if (shootingStars.length < MAX_SHOOTING_STARS && Math.random() < 0.008) {
        shootingStars.push({
            x: Math.random() * starfieldCanvas.width,
            y: Math.random() * (starfieldCanvas.height * 0.4),
            length: Math.random() * 80 + 40,
            speed: Math.random() * 6 + 4,
            angle: Math.PI / 6 + Math.random() * (Math.PI / 6),
            opacity: 1,
            opacitySpeed: Math.random() * 0.02 + 0.015
        });
    }

    // Update and render shooting stars
    shootingStars = shootingStars.filter(star => {
        star.opacity -= star.opacitySpeed;
        if (star.opacity <= 0) return false;

        const endX = star.x + Math.cos(star.angle) * star.length;
        const endY = star.y + Math.sin(star.angle) * star.length;

        // Draw path with a beautiful gold gradient tail
        const gradient = starfieldContext.createLinearGradient(star.x, star.y, endX, endY);
        gradient.addColorStop(0, `rgba(251, 191, 36, ${star.opacity})`);
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

        starfieldContext.strokeStyle = gradient;
        starfieldContext.lineWidth = 1.5;
        starfieldContext.beginPath();
        starfieldContext.moveTo(star.x, star.y);
        starfieldContext.lineTo(endX, endY);
        starfieldContext.stroke();

        // Move star
        star.x += Math.cos(star.angle) * star.speed;
        star.y += Math.sin(star.angle) * star.speed;

        return star.x < starfieldCanvas.width && star.y < starfieldCanvas.height;
    });

    // Render burst particles
    burstParticles = burstParticles.filter(p => {
        p.alpha -= p.decay;
        if (p.alpha <= 0) return false;

        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity; // Apply slight gravity downward

        starfieldContext.save();
        starfieldContext.globalAlpha = p.alpha;
        starfieldContext.fillStyle = p.color;
        
        // Draw glow
        starfieldContext.shadowBlur = 8;
        starfieldContext.shadowColor = p.color;

        starfieldContext.beginPath();
        starfieldContext.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        starfieldContext.fill();
        starfieldContext.restore();

        return true;
    });

    requestAnimationFrame(animateStarfield);
}

function triggerStarburst(x, y) {
    let colors = ["#8b5cf6", "#ec4899", "#06b6d4", "#ffffff"];
    if (document.body.classList.contains("theme-nebula")) {
        colors = ["#f59e0b", "#f97316", "#ef4444", "#ffffff"];
    } else if (document.body.classList.contains("theme-aurora")) {
        colors = ["#10b981", "#2dd4bf", "#34d399", "#ffffff"];
    } else if (document.body.classList.contains("theme-deepspace")) {
        colors = ["#cbd5e1", "#38bdf8", "#a78bfa", "#ffffff"];
    }

    burstParticles = [];
    for (let i = 0; i < 60; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 6 + 2;
        burstParticles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: Math.random() * 3 + 1.5,
            color: colors[Math.floor(Math.random() * colors.length)],
            alpha: 1.0,
            decay: Math.random() * 0.02 + 0.015,
            gravity: 0.05
        });
    }
}

// Form Initialization
function populateYearSelect() {
    const yearSelect = document.getElementById("dob-year");
    const currentYear = new Date().getFullYear();
    
    // Add years from current down to 1900
    for (let year = currentYear; year >= 1900; year--) {
        const option = document.createElement("option");
        option.value = year;
        option.textContent = year;
        yearSelect.appendChild(option);
    }
}

function setupDateFormListeners() {
    const yearSelect = document.getElementById("dob-year");
    const monthSelect = document.getElementById("dob-month");
    const daySelect = document.getElementById("dob-day");

    // Re-verify days whenever month or year changes
    const updateDays = () => {
        const selectedYear = parseInt(yearSelect.value);
        const selectedMonth = parseInt(monthSelect.value);
        
        if (isNaN(selectedMonth)) {
            daySelect.innerHTML = '<option value="" disabled selected>Day</option>';
            return;
        }

        // Calculate max days for the month
        let maxDays = MONTHS_INFO[selectedMonth].days;
        
        // Handle February in leap years
        if (selectedMonth === 1 && !isNaN(selectedYear)) {
            if (isLeapYear(selectedYear)) {
                maxDays = 29;
            }
        }

        const currentlySelectedDay = daySelect.value;
        daySelect.innerHTML = '<option value="" disabled selected>Day</option>';

        for (let day = 1; day <= maxDays; day++) {
            const option = document.createElement("option");
            option.value = day;
            option.textContent = day;
            daySelect.appendChild(option);
        }

        // Preserve selected day if valid, otherwise fallback
        if (currentlySelectedDay && parseInt(currentlySelectedDay) <= maxDays) {
            daySelect.value = currentlySelectedDay;
        }
    };

    yearSelect.addEventListener("change", updateDays);
    monthSelect.addEventListener("change", updateDays);
}

function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

// Toast notification trigger
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.remove("hidden");
    // Force a reflow to trigger transition
    toast.offsetHeight;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.classList.add("hidden"), 300);
    }, 3000);
}

// Action Trigger: Start calculations
function initChronology() {
    const year = parseInt(document.getElementById("dob-year").value);
    const month = parseInt(document.getElementById("dob-month").value);
    const day = parseInt(document.getElementById("dob-day").value);
    const timeVal = document.getElementById("dob-time").value || "00:00";
    
    if (isNaN(year) || isNaN(month) || isNaN(day)) {
        showToast("Please enter complete birth details!");
        return;
    }

    const [hours, minutes] = timeVal.split(":").map(Number);
    
    // Construct local Date of Birth
    birthDateTime = new Date(year, month, day, hours, minutes, 0, 0);
    isCountingUp = true;
    countUpStartTime = null;
    const now = new Date();

    if (birthDateTime > now) {
        showToast("Astral origin cannot be in the future!");
        return;
    }

    const btn = document.getElementById("btn-calculate");
    if (btn) {
        const rect = btn.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        triggerStarburst(x, y);
    }

    const setupPanel = document.getElementById("setup-panel");
    setupPanel.classList.add("fade-out");

    setTimeout(() => {
        setupPanel.classList.add("hidden");
        setupPanel.classList.remove("fade-out");
        
        const dashboard = document.getElementById("dashboard-panel");
        dashboard.classList.remove("hidden");

        // Static metadata updates (Zodiac, stone, flower, etc.)
        computeStaticMetadata(year, month, day);

        // Static lifecycle milestones
        updateLifeOdysseyStatic(birthDateTime, now);

        // Start running clock telemetry
        runLiveTelemetryLoop();
    }, 400);
}

function resetDashboard() {
    const dashboard = document.getElementById("dashboard-panel");
    dashboard.classList.add("fade-out");

    setTimeout(() => {
        // Cancel the animation frame loop
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
        }

        dashboard.classList.add("hidden");
        dashboard.classList.remove("fade-out");
        
        const setupPanel = document.getElementById("setup-panel");
        setupPanel.classList.remove("hidden");
    }, 400);
}

// Core Calculations & Telemetry loop
function runLiveTelemetryLoop() {
    let lastSecond = -1;

    const updateDashboard = () => {
        const now = new Date();
        
        // Exact calendar segments
        const age = calculateCalendarAge(birthDateTime, now);
        
        // Display values
        document.getElementById("val-years").textContent = String(age.years).padStart(2, "0");
        document.getElementById("val-months").textContent = String(age.months).padStart(2, "0");
        document.getElementById("val-days").textContent = String(age.days).padStart(2, "0");
        document.getElementById("val-hours").textContent = String(age.hours).padStart(2, "0");
        document.getElementById("val-minutes").textContent = String(age.minutes).padStart(2, "0");
        document.getElementById("val-seconds").textContent = String(age.seconds).padStart(2, "0");
        document.getElementById("val-ms").textContent = String(age.ms).padStart(3, "0");

        // Life accumulations (total numbers)
        const totalMs = now - birthDateTime;
        const totalSecs = Math.floor(totalMs / 1000);
        const totalMins = Math.floor(totalMs / (1000 * 60));
        const totalHours = Math.floor(totalMs / (1000 * 60 * 60));
        const totalDays = Math.floor(totalMs / (1000 * 60 * 60 * 24));
        const totalWeeks = (totalMs / (1000 * 60 * 60 * 24 * 7)).toFixed(1);
        
        // Months lived - count calendar month differences + remaining ratio
        const totalMonths = (age.years * 12 + age.months + (age.days / 30.43)).toFixed(1);

        if (isCountingUp) {
            if (!countUpStartTime) countUpStartTime = Date.now();
            const timePassed = Date.now() - countUpStartTime;
            const progress = Math.min(timePassed / 1200, 1);
            const ease = 1 - Math.pow(1 - progress, 3); // Cubic ease-out
            
            const currentMonths = (totalMonths * ease).toFixed(1);
            const currentWeeks = (totalWeeks * ease).toFixed(1);
            const currentDays = Math.floor(totalDays * ease);
            const currentHours = Math.floor(totalHours * ease);
            const currentMins = Math.floor(totalMins * ease);
            const currentSecs = Math.floor(totalSecs * ease);

            document.getElementById("stat-months").textContent = parseFloat(currentMonths).toLocaleString();
            document.getElementById("stat-weeks").textContent = parseFloat(currentWeeks).toLocaleString();
            document.getElementById("stat-days").textContent = currentDays.toLocaleString();
            document.getElementById("stat-hours").textContent = currentHours.toLocaleString();
            document.getElementById("stat-minutes").textContent = currentMins.toLocaleString();
            document.getElementById("stat-seconds").textContent = currentSecs.toLocaleString();

            if (progress >= 1) {
                isCountingUp = false;
            }
        } else {
            document.getElementById("stat-months").textContent = parseFloat(totalMonths).toLocaleString();
            document.getElementById("stat-weeks").textContent = parseFloat(totalWeeks).toLocaleString();
            document.getElementById("stat-days").textContent = totalDays.toLocaleString();
            document.getElementById("stat-hours").textContent = totalHours.toLocaleString();
            document.getElementById("stat-minutes").textContent = totalMins.toLocaleString();
            document.getElementById("stat-seconds").textContent = totalSecs.toLocaleString();
        }

        // Update exact decimal percentage lived (Fast update)
        updateLifeOdysseyDynamic(birthDateTime, now);

        // Update birthday countdown and circular progress (Slow update - once per second)
        const currentSecond = now.getSeconds();
        if (currentSecond !== lastSecond) {
            lastSecond = currentSecond;
            updateBirthdayProgress(birthDateTime, now);
        }

        // Loop next frame
        animationFrameId = requestAnimationFrame(updateDashboard);
    };

    updateDashboard();
}

// Calculate calendar-exact age breakdown
function calculateCalendarAge(birth, now) {
    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    let days = now.getDate() - birth.getDate();
    let hours = now.getHours() - birth.getHours();
    let minutes = now.getMinutes() - birth.getMinutes();
    let seconds = now.getSeconds() - birth.getSeconds();
    let ms = now.getMilliseconds() - birth.getMilliseconds();

    // Adjust negative milliseconds
    if (ms < 0) {
        ms += 1000;
        seconds--;
    }
    // Adjust negative seconds
    if (seconds < 0) {
        seconds += 60;
        minutes--;
    }
    // Adjust negative minutes
    if (minutes < 0) {
        minutes += 60;
        hours--;
    }
    // Adjust negative hours
    if (hours < 0) {
        hours += 24;
        days--;
    }
    // Adjust negative days (borrowing days from previous month)
    if (days < 0) {
        months--;
        // Get number of days in the previous month relative to 'now'
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
    }
    // Adjust negative months
    if (months < 0) {
        months += 12;
        years--;
    }

    return { years, months, days, hours, minutes, seconds, ms };
}

// Calculate static components: Day of week, Zodiac, Birthstone, Flower
function computeStaticMetadata(year, month, day) {
    // 1. Day of Week
    const weekday = birthDateTime.toLocaleDateString("en-US", { weekday: "long" });
    document.getElementById("astral-weekday").textContent = weekday;

    // 2. Western Zodiac
    const westernZodiac = getWesternZodiac(month, day);
    document.getElementById("astral-zodiac").textContent = `${westernZodiac.name} ${westernZodiac.emoji}`;

    // Inject Zodiac Emoji into constellation graphic
    document.getElementById("zodiac-emoji").textContent = westernZodiac.emoji;

    // 3. Lunar Chinese Zodiac
    const chineseZodiac = getChineseZodiac(year);
    document.getElementById("astral-chinese").textContent = `${chineseZodiac.name} ${chineseZodiac.emoji}`;

    // 4. Month Metadata (Stone & Flower)
    const metadata = BIRTH_METADATA[month];
    document.getElementById("astral-stone").textContent = metadata.stone;
    document.getElementById("astral-flower").textContent = metadata.flower;

    // 5. Zodiac Elements & Horoscopes
    const details = ZODIAC_DETAILS[westernZodiac.name] || { element: "Cosmos", badgeClass: "element-fire", emoji: "✨", horoscope: "Your temporal coordinate is highly unique. The alignments suggest an auspicious day ahead." };
    const badgeContainer = document.getElementById("astral-element-badge");
    if (badgeContainer) {
        badgeContainer.className = `element-badge ${details.badgeClass}`;
        badgeContainer.textContent = `${details.emoji} ${details.element}`;
    }
    const horoscopeText = document.getElementById("horoscope-reading-text");
    if (horoscopeText) {
        horoscopeText.textContent = details.horoscope;
    }
}

function getWesternZodiac(month, day) {
    // Zodiac list sorted chronologically
    for (let sign of ZODIAC_SIGNS) {
        const start = sign.start;
        const end = sign.end;
        
        // Handles Capricorn crossing Dec-Jan boundary
        if (start.month > end.month) {
            if ((month === start.month && day >= start.day) || (month === end.month && day <= end.day)) {
                return sign;
            }
        } else {
            if ((month === start.month && day >= start.day) || (month === end.month && day <= end.day) || (month > start.month && month < end.month)) {
                return sign;
            }
        }
    }
    return { name: "Mystery", emoji: "✨" };
}

function getChineseZodiac(year) {
    // 1900 was a year of the Rat
    const index = (year - 1900) % 12;
    // Handle negative years just in case
    const normalizedIndex = index < 0 ? index + 12 : index;
    return CHINESE_ZODIAC[normalizedIndex];
}

// Birthday countdown math
function updateBirthdayProgress(birth, now) {
    // Set up next birthday date
    let nextBday = new Date(now.getFullYear(), birth.getMonth(), birth.getDate(), birth.getHours(), birth.getMinutes(), 0, 0);
    
    // If birthday already happened this year, next birthday is next year
    if (nextBday < now) {
        nextBday.setFullYear(now.getFullYear() + 1);
    }

    const diff = nextBday - now;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    // Update Text display
    document.getElementById("days-remaining-num").textContent = days;
    document.getElementById("birthday-countdown-text").textContent = 
        `${String(hours).padStart(2, "0")}h ${String(mins).padStart(2, "0")}m ${String(secs).padStart(2, "0")}s`;

    // Compute circular progress bar
    // Calculate last birthday to find cycle duration
    const lastBday = new Date(nextBday.getTime());
    lastBday.setFullYear(nextBday.getFullYear() - 1);

    const totalDuration = nextBday - lastBday;
    const elapsed = now - lastBday;
    const percentage = Math.min(Math.max((elapsed / totalDuration) * 100, 0), 100);

    // Circumference = 2 * PI * r (for r=50, circumference = 314.159)
    const circle = document.getElementById("birthday-progress-bar");
    let radius = 50;
    if (circle) {
        if (circle.r && circle.r.baseVal) {
            radius = circle.r.baseVal.value;
        } else {
            radius = parseFloat(circle.getAttribute("r")) || 50;
        }
    }
    const circumference = 2 * Math.PI * radius;
    
    if (circle) {
        circle.style.strokeDasharray = `${circumference} ${circumference}`;
        const offset = circumference - (percentage / 100) * circumference;
        circle.style.strokeDashoffset = offset;
    }
}

// Odyssey Milestones & Lifespan percentage
function updateLifeOdysseyStatic(birth, now) {
    const ageInYears = now.getFullYear() - birth.getFullYear();

    // Select stage
    let currentStage = "Legacy";
    let activeIndex = 4; // default to legacy (81+)

    if (ageInYears <= 20) {
        currentStage = "Growth";
        activeIndex = 0;
    } else if (ageInYears <= 40) {
        currentStage = "Ambition";
        activeIndex = 1;
    } else if (ageInYears <= 60) {
        currentStage = "Mastery";
        activeIndex = 2;
    } else if (ageInYears <= 80) {
        currentStage = "Wisdom";
        activeIndex = 3;
    }

    document.getElementById("current-milestone-title").textContent = `Stage: ${currentStage}`;

    // Highlight timeline nodes
    const milestones = document.querySelectorAll(".life-milestones .milestone");
    milestones.forEach((el, index) => {
        el.classList.remove("active", "completed");
        if (index === activeIndex) {
            el.classList.add("active");
        } else if (index < activeIndex) {
            el.classList.add("completed");
        }
    });

    // Populate stage-specific wisdom advice
    const wisdomTitle = document.getElementById("wisdom-stage-title");
    const wisdomAdvice = document.getElementById("milestone-wisdom-advice");
    if (wisdomTitle) {
        wisdomTitle.textContent = `Stage: ${currentStage}`;
    }
    if (wisdomAdvice) {
        wisdomAdvice.textContent = MILESTONE_WISDOM[currentStage] || "Exploring your temporal path...";
    }
}

function updateLifeOdysseyDynamic(birth, now) {
    // Percentage lived (exact calculation based on average lifespan)
    const totalMs = now - birth;
    const lifespanMs = AVERAGE_LIFESPAN * 365.242199 * 24 * 60 * 60 * 1000;
    const percentage = Math.min((totalMs / lifespanMs) * 100, 100);
    
    document.getElementById("life-percentage-value").textContent = `${percentage.toFixed(7)}% Lived`;

    const fill = document.getElementById("life-progress-bar-fill");
    if (fill) {
        fill.style.width = `${percentage}%`;
    }
}

// Sharing functions
function shareChronology() {
    if (!birthDateTime) return;

    const now = new Date();
    const age = calculateCalendarAge(birthDateTime, now);
    const totalDays = Math.floor((now - birthDateTime) / (1000 * 60 * 60 * 24));
    const westernZodiac = getWesternZodiac(birthDateTime.getMonth(), birthDateTime.getDate());
    const weekday = birthDateTime.toLocaleDateString("en-US", { weekday: "long" });

    const shareText = 
`⌛ My Cosmic Age Metrics via Chronos:
- Exact Age: ${age.years} years, ${age.months} months, ${age.days} days
- Time lived: ${totalDays.toLocaleString()} days of existence
- Born on: a beautiful ${weekday}
- Astral Sign: ${westernZodiac.name} ${westernZodiac.emoji}

Calculate your precise age dashboard on Chronos!`;

    const copyToClipboard = () => {
        // Copy to clipboard
        navigator.clipboard.writeText(shareText)
            .then(() => {
                showToast("🚀 Lifespan telemetries copied to clipboard!");
            })
            .catch(err => {
                console.error("Could not copy stats: ", err);
                showToast("Failed to copy details automatically.");
            });
    };

    if (navigator.share) {
        navigator.share({
            title: "Chronos - Cosmic Age Metrics",
            text: shareText
        })
        .then(() => {
            showToast("🚀 Chronology shared successfully!");
        })
        .catch(err => {
            if (err.name !== "AbortError") {
                copyToClipboard();
            }
        });
    } else {
        copyToClipboard();
    }
}

function switchTab(tabId) {
    const tabTemporal = document.getElementById("tab-temporal");
    const tabCosmic = document.getElementById("tab-cosmic");
    const btnTemporal = document.getElementById("tab-btn-temporal");
    const btnCosmic = document.getElementById("tab-btn-cosmic");

    if (tabId === "temporal") {
        if (tabTemporal) tabTemporal.classList.add("active");
        if (tabCosmic) tabCosmic.classList.remove("active");
        if (btnTemporal) btnTemporal.classList.add("active");
        if (btnCosmic) btnCosmic.classList.remove("active");
    } else {
        if (tabTemporal) tabTemporal.classList.remove("active");
        if (tabCosmic) tabCosmic.classList.add("active");
        if (btnTemporal) btnTemporal.classList.remove("active");
        if (btnCosmic) btnCosmic.classList.add("active");
        
        // Trigger animations for horoscope meters
        animateHoroscopeMeters();
    }
}

function animateHoroscopeMeters() {
    if (!birthDateTime) return;
    
    const loveScore = getRepeatableScore(13);
    const careerScore = getRepeatableScore(47);
    const energyScore = getRepeatableScore(83);
    
    // Reset widths to 0 first to force re-animation
    const loveFill = document.getElementById("meter-love-fill");
    const careerFill = document.getElementById("meter-career-fill");
    const energyFill = document.getElementById("meter-energy-fill");
    
    if (loveFill) loveFill.style.width = "0%";
    if (careerFill) careerFill.style.width = "0%";
    if (energyFill) energyFill.style.width = "0%";
    
    setTimeout(() => {
        if (loveFill) loveFill.style.width = `${loveScore}%`;
        if (careerFill) careerFill.style.width = `${careerScore}%`;
        if (energyFill) energyFill.style.width = `${energyScore}%`;
        
        const loveVal = document.getElementById("meter-love-value");
        const careerVal = document.getElementById("meter-career-value");
        const energyVal = document.getElementById("meter-energy-value");
        
        if (loveVal) loveVal.textContent = `${loveScore}%`;
        if (careerVal) careerVal.textContent = `${careerScore}%`;
        if (energyVal) energyVal.textContent = `${energyScore}%`;
    }, 100);
}

function getRepeatableScore(salt) {
    if (!birthDateTime) return 50;
    const today = new Date();
    const val = birthDateTime.getDate() + birthDateTime.getMonth() + birthDateTime.getFullYear() + today.getDate() + today.getMonth() + today.getFullYear() + salt;
    // Repeatable pseudo-random score between 55 and 99
    return 55 + (val % 45);
}