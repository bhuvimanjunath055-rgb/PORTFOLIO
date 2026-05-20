/**
 * Bhuvaneshwari M - Premium Software Engineer Portfolio JS Engine
 * Handles smooth interactions, custom tilt physics, dynamic uploads, 
 * simulated agricultural rover telemetry, and form validations.
 */

document.addEventListener("DOMContentLoaded", () => {
    
    /* ==================================================
     * 1. PRELOADER & SETUP INITIALIZATION
     * ================================================== */
    const preloader = document.getElementById("preloader");
    
    window.addEventListener("load", () => {
        setTimeout(() => {
            if (preloader) {
                preloader.classList.add("fade-out");
            }
            // Trigger skill progress bars loading
            initSkillBars();
        }, 600);
    });

    // Fallback if load event takes too long
    setTimeout(() => {
        if (preloader && !preloader.classList.contains("fade-out")) {
            preloader.classList.add("fade-out");
            initSkillBars();
        }
    }, 2500);


    /* ==================================================
     * 2. CURSOR FOLLOW GLOW EFFECT (SMOOTH LAGGING)
     * ================================================== */
    const glow = document.getElementById("cursor-glow");
    const dot = document.getElementById("cursor-dot");
    
    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;
    let dotX = 0, dotY = 0;
    
    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function updateCursor() {
        // Lag coefficients for smooth visual ease
        const glowLag = 0.1;
        const dotLag = 0.25;
        
        glowX += (mouseX - glowX) * glowLag;
        glowY += (mouseY - glowY) * glowLag;
        
        dotX += (mouseX - dotX) * dotLag;
        dotY += (mouseY - dotY) * dotLag;
        
        if (glow) {
            glow.style.left = `${glowX}px`;
            glow.style.top = `${glowY}px`;
        }
        
        if (dot) {
            dot.style.left = `${dotX}px`;
            dot.style.top = `${dotY}px`;
        }
        
        requestAnimationFrame(updateCursor);
    }
    
    updateCursor();

    // Scale cursor dot on interactive elements
    const interactives = document.querySelectorAll("a, button, .social-icon, .image-frame-container, .card-upload-overlay");
    interactives.forEach(el => {
        el.addEventListener("mouseenter", () => {
            if (dot) {
                dot.style.transform = "translate(-50%, -50%) scale(2.2)";
                dot.style.backgroundColor = "rgba(156, 98, 236, 0.4)";
                dot.style.border = "1px solid var(--color-primary)";
            }
        });
        el.addEventListener("mouseleave", () => {
            if (dot) {
                dot.style.transform = "translate(-50%, -50%) scale(1)";
                dot.style.backgroundColor = "var(--color-primary)";
                dot.style.border = "none";
            }
        });
    });


    /* ==================================================
     * 3. NAVBAR STICKY & ACTIVE LINK SCROLL SPY
     * ================================================== */
    const navbar = document.getElementById("navbar");
    const navLinks = document.querySelectorAll(".nav-link");
    const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");
    const spySections = document.querySelectorAll(".scroll-spy-section");

    window.addEventListener("scroll", () => {
        // Sticky transition
        if (window.scrollY > 30) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
        
        // Scroll spy highlighting
        let currentSectionId = "home";
        
        spySections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute("id");
            }
        });

        // Set Active class helper
        function updateActiveLink(linksArray) {
            linksArray.forEach(link => {
                link.classList.remove("active");
                if (link.getAttribute("data-section") === currentSectionId) {
                    link.classList.add("active");
                }
            });
        }
        
        updateActiveLink(navLinks);
        updateActiveLink(mobileNavLinks);
    });


    /* ==================================================
     * 4. MOBILE DRAWER NAVIGATION
     * ================================================== */
    const menuToggle = document.getElementById("menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");
    const menuOpenIcon = document.querySelector(".menu-icon-open");
    const menuCloseIcon = document.querySelector(".menu-icon-close");

    function toggleMobileMenu() {
        const isOpen = mobileNav.classList.contains("open");
        if (isOpen) {
            mobileNav.classList.remove("open");
            menuOpenIcon.classList.remove("hidden");
            menuCloseIcon.classList.add("hidden");
        } else {
            mobileNav.classList.add("open");
            menuOpenIcon.classList.add("hidden");
            menuCloseIcon.classList.remove("hidden");
        }
    }

    if (menuToggle && mobileNav) {
        menuToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            toggleMobileMenu();
        });

        // Close menu on navigation link clicks
        const allMobileMenuLinks = mobileNav.querySelectorAll("a");
        allMobileMenuLinks.forEach(link => {
            link.addEventListener("click", () => {
                mobileNav.classList.remove("open");
                menuOpenIcon.classList.remove("hidden");
                menuCloseIcon.classList.add("hidden");
            });
        });

        // Close menu clicking outside drawer area
        document.addEventListener("click", (e) => {
            if (!mobileNav.contains(e.target) && !menuToggle.contains(e.target)) {
                mobileNav.classList.remove("open");
                menuOpenIcon.classList.remove("hidden");
                menuCloseIcon.classList.add("hidden");
            }
        });
    }


    /* ==================================================
     * 5. ANIMATED TYPING / TYPEWRITER EFFECT
     * ================================================== */
    const typewriterElement = document.getElementById("typewriter-text");
    
    if (typewriterElement) {
        const words = JSON.parse(typewriterElement.getAttribute("data-words"));
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;
        
        function type() {
            const currentWord = words[wordIndex];
            
            if (isDeleting) {
                typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 40; // delete faster
            } else {
                typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 120; // normal speed
            }
            
            // Finished typing word
            if (!isDeleting && charIndex === currentWord.length) {
                typeSpeed = 2000; // pause at peak
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 500; // delay before next word
            }
            
            setTimeout(type, typeSpeed);
        }
        
        setTimeout(type, 1000); // Initial delay
    }


    /* ==================================================
     * 6. PHYSICAL 3D CARD TILT INTERACTION
     * ================================================== */
    const tiltTargets = document.querySelectorAll(".tilt-target");
    
    tiltTargets.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x coordinate relative to element
            const y = e.clientY - rect.top;  // y coordinate relative to element
            
            // Calculate rotational math based on relative coordinates
            const midX = rect.width / 2;
            const midY = rect.height / 2;
            
            const rotateX = -((y - midY) / midY) * 6; // Max 6deg tilt limit
            const rotateY = ((x - midX) / midX) * 6;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        card.addEventListener("mouseleave", () => {
            card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
        });
    });


    /* ==================================================
     * 7. PERSISTENT IN-SESSION IMAGE UPLOADER HANDLERS
     * ================================================== */
    
    // -- Profile Image Upload --
    const profileContainer = document.getElementById("profile-container");
    const profileUpload = document.getElementById("profile-upload");
    const profileImg = document.getElementById("profile-img");
    const profilePlaceholder = document.getElementById("profile-avatar-placeholder");

    // Load persisted profile image from LocalStorage if active (with security catch)
    let savedAvatar = null;
    try {
        savedAvatar = localStorage.getItem("portfolio_avatar");
    } catch (err) {
        console.warn("LocalStorage access is restricted or unsupported in this environment:", err);
    }
    
    if (savedAvatar) {
        profileImg.src = savedAvatar;
        profileImg.classList.remove("placeholder-active");
        if (profilePlaceholder) {
            profilePlaceholder.classList.add("hidden");
        }
    }

    if (profileContainer && profileUpload) {
        profileContainer.addEventListener("click", () => {
            profileUpload.click();
        });

        profileUpload.addEventListener("change", (e) => {
            const file = e.target.files[0];
            if (file) {
                // UI feedback before compression completes
                profileImg.classList.remove("placeholder-active");
                if (profilePlaceholder) {
                    profilePlaceholder.classList.add("hidden");
                }
                
                // Compress and persist to session/local storage
                compressAndSaveImage(file, "portfolio_avatar", (compressedData) => {
                    profileImg.src = compressedData;
                });
            }
        });
        
        // Prevent upload trigger bubbles on internal overlays
        profileUpload.addEventListener("click", (e) => {
            e.stopPropagation();
        });
    }

    // -- Project Image Upload Loaders --
    const totalProjects = 4;
    for (let i = 1; i <= totalProjects; i++) {
        let savedProjectImg = null;
        try {
            savedProjectImg = localStorage.getItem(`portfolio_proj_${i}`);
        } catch (err) {
            console.warn(`Could not load portfolio_proj_${i} from localStorage:`, err);
        }
        const pImg = document.getElementById(`project-img-${i}`);
        const pPlaceholder = document.getElementById(`project-img-placeholder-${i}`);
        
        if (savedProjectImg && pImg) {
            pImg.src = savedProjectImg;
            pImg.classList.remove("placeholder-active");
            if (pPlaceholder) pPlaceholder.classList.add("hidden");
        }
    }


    /* ==================================================
     * 8. SKILLS SECTION: DYNAMIC PROGRESS POPULATOR
     * ================================================== */
    function initSkillBars() {
        const skillBars = document.querySelectorAll(".skill-progress-bar");
        
        // Setup intersection observer to animate bars when scrolled into view
        const barObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const finalWidth = bar.getAttribute("data-width");
                    bar.style.width = finalWidth;
                    // Stop watching once active
                    observer.unobserve(bar);
                }
            });
        }, { threshold: 0.15 });

        skillBars.forEach(bar => {
            barObserver.observe(bar);
        });
    }


    /* ==================================================
     * 9. CROP GUARD TELEMETRY BOARD SIMULATION INTERACTION
     * ================================================== */
    const roverScanBtn = document.getElementById("rover-scan-btn");
    const roverResetBtn = document.getElementById("rover-reset-btn");
    const consoleLogs = document.getElementById("console-logs");
    
    const telemetrySpeed = document.getElementById("telemetry-speed");
    const telemetryGrid = document.getElementById("telemetry-grid");
    const batteryValue = document.getElementById("battery-value");
    
    const scanningBeam = document.getElementById("scanning-beam");
    const targetMarker = document.getElementById("target-marker");
    const telemetryPulse = document.getElementById("telemetry-pulse");
    const telemetryStatusText = document.getElementById("telemetry-status-text");

    let isScanning = false;
    let telemetryInterval;
    let logCycle = 0;
    
    // Core telemetry lines to scroll
    const normalLogs = [
        "[INFO] Motor encoder sync checking: OK",
        "[INFO] LiDAR distance to nearest crops: 0.65m",
        "[INFO] Tracking waypoint index #142...",
        "[INFO] Scanning terrain friction index: 0.12",
        "[INFO] Soil moisture analysis grid B-13: 45%",
        "[OK] Optical cameras frame matching: 30fps",
        "[INFO] System temperature normal: 32°C",
        "[INFO] Crop leaf segmentation active...",
        "[OK] Core controller response: 4ms"
    ];

    function appendLogLine(text, styleClass = "") {
        if (!consoleLogs) return;
        const line = document.createElement("div");
        line.className = `log-line ${styleClass}`;
        line.textContent = text;
        consoleLogs.appendChild(line);
        
        // Smooth scroll to bottom
        consoleLogs.scrollTop = consoleLogs.scrollHeight;
        
        // Cap lines at 18
        if (consoleLogs.children.length > 18) {
            consoleLogs.removeChild(consoleLogs.firstChild);
        }
    }

    // Cruise mode ticking logs
    function startDefaultTelemetry() {
        clearInterval(telemetryInterval);
        
        telemetryInterval = setInterval(() => {
            // Slight battery drop simulation
            let battery = parseInt(batteryValue.textContent);
            if (battery > 5 && Math.random() > 0.85) {
                batteryValue.textContent = `${battery - 1}%`;
            }
            
            // Random grids
            if (Math.random() > 0.7) {
                const cols = ["A", "B", "C", "D"];
                const col = cols[Math.floor(Math.random() * cols.length)];
                const row = Math.floor(Math.random() * 20) + 1;
                if (telemetryGrid) telemetryGrid.textContent = `${col}-${row}`;
            }

            // Normal log outputs
            const randomLog = normalLogs[logCycle % normalLogs.length];
            appendLogLine(randomLog);
            logCycle++;
            
        }, 2200);
    }

    // Trigger Agricultural AI Scan sequence
    if (roverScanBtn) {
        roverScanBtn.addEventListener("click", () => {
            if (isScanning) return;
            isScanning = true;
            
            // Accelerate scan visually
            if (scanningBeam) {
                scanningBeam.style.animationDuration = "1s";
                scanningBeam.style.background = "linear-gradient(90deg, rgba(239, 68, 68, 0) 10%, rgba(239, 68, 68, 0.85) 50%, rgba(239, 68, 68, 0) 90%)";
                scanningBeam.style.boxShadow = "0 0 14px rgba(239, 68, 68, 0.6)";
            }
            
            if (telemetryPulse && telemetryStatusText) {
                telemetryPulse.className = "pulse-dot";
                telemetryPulse.style.backgroundColor = "var(--color-danger)";
                telemetryPulse.style.boxShadow = "0 0 10px var(--color-danger)";
                telemetryStatusText.textContent = "AI ANALYSIS BUSY";
                telemetryStatusText.style.color = "var(--color-danger)";
            }
            
            if (telemetrySpeed) telemetrySpeed.textContent = "0.0 m/s (HALTED)";
            if (telemetryGrid) telemetryGrid.textContent = "B-14";
            
            clearInterval(telemetryInterval);

            // Simulation sequence phases
            appendLogLine("[ALERT] Crop disease anomaly detection triggered!", "text-danger");
            
            setTimeout(() => {
                appendLogLine("[SYSTEM] Auto-aligning optical focus vectors to grid B-14...", "text-info");
                if (targetMarker) {
                    targetMarker.style.opacity = "1";
                    targetMarker.style.transform = "translate(-50%, -50%) scale(1.15)";
                    targetMarker.style.left = "48%";
                    targetMarker.style.top = "38%";
                }
            }, 800);

            setTimeout(() => {
                appendLogLine("[INFO] Initiating CNN Leaf disease segmenter...", "text-info");
            }, 1800);

            setTimeout(() => {
                appendLogLine("[WARNING] Anomaly match output: early blight spot identified!", "text-danger");
            }, 2800);

            setTimeout(() => {
                appendLogLine("[ALERT] AI Model output: Tomato Early Blight (Confidence 94%)", "text-danger");
                appendLogLine("[OK] Geo-spatial coordinates tagged: Lat 13.0827N, Lng 77.5872E", "text-success");
                appendLogLine("[ACTION] Organic sprayer payload queued for grid B-14.", "text-success");
            }, 3800);

        });
    }

    // Reset Crop guard grid
    if (roverResetBtn) {
        roverResetBtn.addEventListener("click", () => {
            isScanning = false;
            
            // Restore visual scans
            if (scanningBeam) {
                scanningBeam.style.animationDuration = "4s";
                scanningBeam.style.background = "linear-gradient(90deg, rgba(156, 98, 236, 0) 10%, rgba(156, 98, 236, 0.8) 50%, rgba(156, 98, 236, 0) 90%)";
                scanningBeam.style.boxShadow = "0 0 10px rgba(156, 98, 236, 0.5)";
            }
            
            if (telemetryPulse && telemetryStatusText) {
                telemetryPulse.className = "pulse-dot green";
                telemetryPulse.style.backgroundColor = "var(--color-success)";
                telemetryPulse.style.boxShadow = "0 0 8px var(--color-success)";
                telemetryStatusText.textContent = "ROVER ACTIVE";
                telemetryStatusText.style.color = "#c0caf5";
            }
            
            if (telemetrySpeed) telemetrySpeed.textContent = "1.2 m/s";
            
            if (targetMarker) {
                targetMarker.style.opacity = "0";
            }
            
            appendLogLine("[SYSTEM] CropGuard Grid anomaly scanner reset. Resuming cruise.", "text-success");
            startDefaultTelemetry();
        });
    }

    // Start ticker
    startDefaultTelemetry();


    /* ==================================================
     * 10. PREMIUM CONTACT FORM DYNAMIC ACTIONS
     * ================================================== */
    const contactForm = document.getElementById("contact-form");
    const contactFormContainer = document.getElementById("contact-form-container");
    const formSuccessState = document.getElementById("form-success-state");
    const successResetBtn = document.getElementById("form-success-reset-btn");
    const submittedName = document.getElementById("submitted-name");
    const formSubmitBtn = document.getElementById("form-submit-btn");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const nameInput = document.getElementById("form-name");
            const emailInput = document.getElementById("form-email");
            const msgInput = document.getElementById("form-message");
            
            const nameErr = document.getElementById("name-error");
            const emailErr = document.getElementById("email-error");
            const msgErr = document.getElementById("msg-error");

            let isValid = true;

            // Reset error states
            nameErr.classList.remove("visible");
            emailErr.classList.remove("visible");
            msgErr.classList.remove("visible");

            // Name check
            if (!nameInput.value.trim()) {
                nameErr.classList.add("visible");
                isValid = false;
            }

            // Email check
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
                emailErr.classList.add("visible");
                isValid = false;
            }

            // Message check
            if (!msgInput.value.trim()) {
                msgErr.classList.add("visible");
                isValid = false;
            }

            if (!isValid) return;

            // Animate submission
            const btnText = formSubmitBtn.querySelector(".btn-text");
            const btnIcon = formSubmitBtn.querySelector(".btn-icon");
            
            if (btnText && btnIcon) {
                btnText.textContent = "Sending Message...";
                formSubmitBtn.disabled = true;
                formSubmitBtn.style.opacity = "0.7";
            }

            // Simulate dispatch
            setTimeout(() => {
                // Populate name
                if (submittedName) {
                    submittedName.textContent = nameInput.value.trim();
                }

                // Hide form
                contactForm.classList.add("hidden");
                
                // Show success block after transition
                setTimeout(() => {
                    if (formSuccessState) {
                        formSuccessState.classList.remove("hidden");
                    }
                }, 400);
                
                // Clean up button state for subsequent trials
                if (btnText) {
                    btnText.textContent = "Send Message";
                    formSubmitBtn.disabled = false;
                    formSubmitBtn.style.opacity = "1";
                }
            }, 1800);

        });
    }

    // Success Form Restorer
    if (successResetBtn) {
        successResetBtn.addEventListener("click", () => {
            if (formSuccessState && contactForm) {
                formSuccessState.classList.add("hidden");
                
                setTimeout(() => {
                    contactForm.reset();
                    contactForm.classList.remove("hidden");
                }, 400);
            }
        });
    }


    /* ==================================================
     * 11. CV DYNAMIC PRINTABLE AREA / PRINT MODAL TOGGLES
     * ================================================== */
    const downloadResumeBtn = document.getElementById("download-resume-btn");
    const resumeModal = document.getElementById("resume-modal");
    const closeResumeModal = document.getElementById("close-resume-modal");

    if (downloadResumeBtn && resumeModal) {
        downloadResumeBtn.addEventListener("click", (e) => {
            e.preventDefault();
            resumeModal.classList.add("open");
        });
    }

    if (closeResumeModal && resumeModal) {
        closeResumeModal.addEventListener("click", () => {
            resumeModal.classList.remove("open");
        });
        
        // Hide on backdrop clicks
        resumeModal.addEventListener("click", (e) => {
            if (e.target === resumeModal) {
                resumeModal.classList.remove("open");
            }
        });
    }

});

/* ==================================================
 * 12. PROJECT CARD SPECIFIC UPLOAD HELPERS
 * ================================================== */
function triggerProjectUpload(projId) {
    const input = document.getElementById(`project-upload-${projId}`);
    if (input) {
        input.click();
    }
}

function handleProjectUpload(event, projId) {
    const file = event.target.files[0];
    if (file) {
        const imgEl = document.getElementById(`project-img-${projId}`);
        const placeholderEl = document.getElementById(`project-img-placeholder-${projId}`);
        
        if (placeholderEl) {
            placeholderEl.classList.add("hidden");
        }
        if (imgEl) {
            imgEl.classList.remove("placeholder-active");
        }
        
        // Compress and persist locally
        compressAndSaveImage(file, `portfolio_proj_${projId}`, (compressedData) => {
            if (imgEl) {
                imgEl.src = compressedData;
            }
        });
    }
}

/**
 * Utility to compress and resize images before storing in LocalStorage.
 * Prevents QuotaExceededError by scaling images to a maximum dimension
 * and compressing them as low-footprint JPEG data.
 */
function compressAndSaveImage(file, storageKey, callback) {
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            const MAX_WIDTH = 600; // Optimal width for responsive showcase images
            const MAX_HEIGHT = 600;
            let width = img.width;
            let height = img.height;

            if (width > height) {
                if (width > MAX_WIDTH) {
                    height *= MAX_WIDTH / width;
                    width = MAX_WIDTH;
                }
            } else {
                if (height > MAX_HEIGHT) {
                    width *= MAX_HEIGHT / height;
                    height = MAX_HEIGHT;
                }
            }

            const canvas = document.createElement("canvas");
            canvas.width = width;
            canvas.height = height;
            
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, width, height);

            // Compress to JPEG with 0.6 quality (looks crisp, extremely small footprint)
            const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.6);

            try {
                localStorage.setItem(storageKey, compressedDataUrl);
            } catch (err) {
                console.error(`LocalStorage quota exceeded for key "${storageKey}":`, err);
                // Graceful fallback if storage is completely full or disabled
            }

            if (callback) {
                callback(compressedDataUrl);
            }
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}
