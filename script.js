/* ==========================================================================
   INTERACTION ENGINE — BIRTHDAY SURPRISE (MANITA ❤️ BIPU)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // --- Global State & Configuration ---
  const CONFIG = {
    // July 30, 2026
    targetBirthday: new Date('July 30, 2026 00:00:00').getTime(),
    letterText: `My Dearest Babe,\n\nHappy Birthday! ❤️\n\nToday is all about you—the most beautiful, smart, and amazing girl in the universe. I want to celebrate another year of your cute laugh, your pouts, your heartmelting smile, and the warmth you bring into my life.\n\nThank you for being my constant support, my goofy partner in crime, and my home. I am the luckiest guy to hold your hand and share this journey with you.\n\nI promise to love you, support you, tease you, and stand by you through every high and low. May all your dreams come true today, and may we write many more beautiful chapters together.\n\nScroll down to explore the little things I put together for you.\n\nHappy July 30! 🎉`
  };

  let activePhase = 1; // Tracks current stage of Phase 2
  let petalEngine = null;
  let confettiEngine = null;

  // --- Element Selectors ---
  const els = {
    // Loading Screen
    loadingScreen: document.getElementById('loading-screen'),
    btnOpenGift: document.getElementById('btn-open-gift'),
    
    // Core Overlays
    fairyLights: document.getElementById('fairy-lights'),
    birthdayBanner: document.getElementById('birthday-banner'),
    lightsOverlay: document.getElementById('lights-overlay'),
    particlesCanvas: document.getElementById('particles-canvas'),
    
    // Hero & Timer
    heroSection: document.getElementById('hero-section'),
    days: document.getElementById('days'),
    hours: document.getElementById('hours'),
    minutes: document.getElementById('minutes'),
    seconds: document.getElementById('seconds'),
    decorFrameL: document.getElementById('decor-frame-l'),
    decorFrameR: document.getElementById('decor-frame-r'),
    heroScrollHint: document.getElementById('hero-scroll-hint'),
    
    // Control Buttons
    btnLights: document.getElementById('btn-lights'),
    btnMusic: document.getElementById('btn-music'),
    btnDecorate: document.getElementById('btn-decorate'),
    btnBalloons: document.getElementById('btn-balloons'),
    btnCake: document.getElementById('btn-cake'),
    btnCandle: document.getElementById('btn-candle'),
    btnLetter: document.getElementById('btn-letter'),
    
    // Cake Modal
    cakeModal: document.getElementById('cake-modal'),
    cakeFlame: document.getElementById('candle-flame'),
    cakePrompt: document.getElementById('cake-prompt-text'),
    btnCakeLight: document.getElementById('btn-cake-light'),
    btnCakeBlow: document.getElementById('btn-cake-blow'),
    btnCakeClose: document.getElementById('btn-cake-close'),
    
    // Letter Modal
    letterModal: document.getElementById('letter-modal'),
    envelope: document.getElementById('letter-envelope'),
    envelopeFlap: document.getElementById('envelope-flap'),
    letterSheet: document.getElementById('letter-sheet'),
    typewriterText: document.getElementById('typewriter-text'),
    letterSignature: document.getElementById('letter-signature'),
    btnCloseLetter: document.getElementById('btn-close-letter'),
    
    // Scroll Content
    mainContent: document.getElementById('main-content'),
    
    // Lightbox
    lightboxModal: document.getElementById('lightbox-modal'),
    lightboxImg: document.getElementById('lightbox-img'),
    lightboxCaption: document.getElementById('lightbox-caption'),
    lightboxClose: document.querySelector('.lightbox-close'),
    lightboxPrev: document.querySelector('.lightbox-prev'),
    lightboxNext: document.querySelector('.lightbox-next'),
    
    // Finale
    finaleGift: document.getElementById('finale-gift'),
    finalEnvelopePanel: document.getElementById('final-envelope-panel'),
    finalEnvelope: document.getElementById('final-envelope'),
    finalLetterModal: document.getElementById('final-letter-modal'),
    btnCloseFinalLetter: document.getElementById('btn-close-final-letter'),
    confettiCanvas: document.getElementById('confetti-canvas'),
    
    // Audio Player
    bgAudio: document.getElementById('bg-audio'),
    
    // Easter Egg
    easterEggBtn: document.getElementById('easter-egg-btn'),
    easterEggToast: document.getElementById('easter-egg-toast'),
    
    // Scroll to Top
    scrollTopBtn: document.getElementById('scroll-to-top')
  };


  // ==========================================================================
  // PHASE 0: LOADING & TRANSITION
  // ==========================================================================
  
  els.btnOpenGift.addEventListener('click', () => {
    // Fade out loading screen
    els.loadingScreen.style.opacity = '0';
    setTimeout(() => {
      els.loadingScreen.classList.add('hidden-element');
      els.heroSection.classList.remove('hidden-element');
      
      // Initialize Countdown
      startCountdown();
      
      // Initialize Rose Petals & Hearts Canvas
      petalEngine = new PetalEngine(els.particlesCanvas);
      petalEngine.start();
    }, 1000);
  });


  // ==========================================================================
  // LOCAL AUDIO INTEGRATION AND FALLBACK
  // ==========================================================================
  
  if (els.bgAudio) {
    const audioSources = Array.from(els.bgAudio.getElementsByTagName('source')).map(s => s.src);
    let currentSourceIndex = 0;
    
    function playTrack(index) {
      currentSourceIndex = index;
      els.bgAudio.src = audioSources[currentSourceIndex];
      els.bgAudio.load();
      els.bgAudio.play().catch(err => {
        console.warn(`Failed to play track ${currentSourceIndex + 1}:`, err);
      });
    }

    // Play the next track when the current one ends (sequential play)
    els.bgAudio.addEventListener('ended', () => {
      let nextIndex = (currentSourceIndex + 1) % audioSources.length;
      console.log(`Track ended. Transitioning to next track: ${audioSources[nextIndex]}`);
      playTrack(nextIndex);
    });
    
    // Fallback to the next track if a track encounters a loading error (e.g. file missing)
    els.bgAudio.addEventListener('error', function(e) {
      console.warn(`Error loading track ${currentSourceIndex + 1}:`, audioSources[currentSourceIndex]);
      let nextIndex = (currentSourceIndex + 1) % audioSources.length;
      
      if (nextIndex !== 0) {
        console.warn(`Attempting fallback to next track: ${audioSources[nextIndex]}`);
        playTrack(nextIndex);
      }
    }, true);
  }


  // ==========================================================================
  // COUNTDOWN TIMER
  // ==========================================================================

  function startCountdown() {
    function updateTimer() {
      const now = new Date().getTime();
      let delta = CONFIG.targetBirthday - now;
      
      // If date is passed (e.g. after July 30, 2026), keep timer showing zeros or cute text
      if (delta < 0) {
        els.days.innerText = "00";
        els.hours.innerText = "00";
        els.minutes.innerText = "00";
        els.seconds.innerText = "00";
        return;
      }
      
      const d = Math.floor(delta / (1000 * 60 * 60 * 24));
      const h = Math.floor((delta % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((delta % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((delta % (1000 * 60)) / 1000);
      
      els.days.innerText = d.toString().padStart(2, '0');
      els.hours.innerText = h.toString().padStart(2, '0');
      els.minutes.innerText = m.toString().padStart(2, '0');
      els.seconds.innerText = s.toString().padStart(2, '0');
    }
    
    updateTimer();
    setInterval(updateTimer, 1000);
  }


  // ==========================================================================
  // PHASE 2: INTERACTIVE SEQUENCE CONTROLS
  // ==========================================================================

  // Step 1: Turn On Lights
  els.btnLights.addEventListener('click', () => {
    if (activePhase !== 1) return;
    
    document.body.classList.add('lights-on');
    els.lightsOverlay.classList.remove('hidden-element');
    els.fairyLights.classList.remove('hidden-element');
    
    // Add warm radial glow overlay
    setTimeout(() => {
      els.lightsOverlay.style.opacity = '1';
      els.fairyLights.style.opacity = '1';
    }, 50);
    
    completeStep(els.btnLights, els.btnMusic);
    activePhase = 2;
  });

  // Step 2: Play Music
  els.btnMusic.addEventListener('click', () => {
    if (activePhase !== 2) return;
    
    if (els.bgAudio) {
      els.bgAudio.play().catch(error => {
        console.warn("Local audio playback failed or was blocked by browser:", error);
      });
    }
    
    completeStep(els.btnMusic, els.btnDecorate);
    activePhase = 3;
  });

  // Step 3: Decorate
  els.btnDecorate.addEventListener('click', () => {
    if (activePhase !== 3) return;
    
    els.birthdayBanner.classList.remove('hidden-element');
    els.decorFrameL.classList.remove('hidden-element');
    els.decorFrameR.classList.remove('hidden-element');
    
    setTimeout(() => {
      els.birthdayBanner.style.opacity = '1';
      els.decorFrameL.style.opacity = '1';
      els.decorFrameR.style.opacity = '1';
    }, 50);
    
    completeStep(els.btnDecorate, els.btnBalloons);
    activePhase = 4;
  });

  // Step 4: Balloons Fly
  els.btnBalloons.addEventListener('click', () => {
    if (activePhase !== 4) return;
    
    spawnBalloons(22);
    
    completeStep(els.btnBalloons, els.btnCake);
    activePhase = 5;
  });

  // Step 5: Here's a Cake
  els.btnCake.addEventListener('click', () => {
    if (activePhase !== 5) return;
    
    // Display Cake Modal
    els.cakeModal.classList.remove('hidden-element');
    els.btnCakeLight.classList.remove('hidden-element');
    els.btnCakeBlow.classList.add('hidden-element');
    els.btnCakeClose.classList.add('hidden-element');
    els.cakeFlame.classList.add('hidden-element');
    els.cakePrompt.innerText = "Click below to light up the candle!";
    
    completeStep(els.btnCake, els.btnCandle);
    activePhase = 6;
  });

  // Step 6: Light Candle
  els.btnCandle.addEventListener('click', () => {
    if (activePhase !== 6) return;
    
    // Open cake modal automatically if closed
    els.cakeModal.classList.remove('hidden-element');
    
    // Trigger flame lighting
    lightCandle();
  });

  // Inner cake button actions
  els.btnCakeLight.addEventListener('click', () => {
    lightCandle();
  });

  function lightCandle() {
    els.cakeFlame.classList.remove('hidden-element');
    els.btnCakeLight.classList.add('hidden-element');
    els.btnCakeBlow.classList.remove('hidden-element');
    els.cakePrompt.innerText = "Candle is lit! Now blow it out to make a wish!";
    
    // Sync main controller button state
    els.btnCandle.classList.remove('active-btn');
    els.btnCandle.classList.add('completed-btn');
    els.btnCandle.innerText = "🕯️ Candle Lit";
  }

  els.btnCakeBlow.addEventListener('click', () => {
    // Blow out candle action
    els.cakeFlame.classList.add('hidden-element');
    els.btnCakeBlow.classList.add('hidden-element');
    els.btnCakeClose.classList.remove('hidden-element');
    els.cakePrompt.innerHTML = "<span class='highlight-text bold'>Wish Made! ❤️</span><br>May all your dreams blossom, Babe!";
    
    // Trigger little heart particle burst in modal
    triggerHeartExplosionInCake();
    
    // Unlock step 7
    els.btnLetter.removeAttribute('disabled');
    els.btnLetter.classList.remove('disabled-btn');
    els.btnLetter.classList.add('active-btn');
  });

  els.btnCakeClose.addEventListener('click', () => {
    els.cakeModal.classList.add('hidden-element');
    activePhase = 7;
  });

  // Step 7: A Letter For You
  els.btnLetter.addEventListener('click', () => {
    if (activePhase !== 7) return;
    
    els.letterModal.classList.remove('hidden-element');
  });

  // Envelope Open click
  els.envelope.addEventListener('click', () => {
    els.envelope.classList.add('envelope-open');
    
    setTimeout(() => {
      els.envelope.classList.add('hidden-element');
      els.letterSheet.classList.remove('hidden-element');
      
      // Trigger Typewriter Letter animation
      runTypewriter();
    }, 1200);
  });

  els.btnCloseLetter.addEventListener('click', () => {
    els.letterModal.classList.add('hidden-element');
    finishPhaseTwo();
  });

  function completeStep(btnCurrent, btnNext) {
    btnCurrent.classList.remove('active-btn');
    btnCurrent.classList.add('completed-btn');
    // Tick icon replacement
    btnCurrent.innerText = "✓ " + btnCurrent.innerText.substring(2);
    btnCurrent.blur();
    
    btnNext.removeAttribute('disabled');
    btnNext.classList.remove('disabled-btn');
    btnNext.classList.add('active-btn');
  }

  function finishPhaseTwo() {
    els.btnLetter.classList.remove('active-btn');
    els.btnLetter.classList.add('completed-btn');
    els.btnLetter.innerText = "✓ Letter Read";
    
    // Reveal all scroll container content
    els.mainContent.classList.remove('hidden-element');
    els.heroScrollHint.classList.remove('hidden-element');
    
    // Shrink interactive panel or shift styling slightly to encourage scrolling
    document.getElementById('phase-controller-panel').style.opacity = '0.9';
  }


  // ==========================================================================
  // TYPEWRITER LETTER CONTROLLER
  // ==========================================================================

  function runTypewriter() {
    let index = 0;
    const text = CONFIG.letterText;
    els.typewriterText.innerHTML = "";
    els.letterSignature.classList.add('hidden-element');
    
    function writeChar() {
      if (index < text.length) {
        const char = text.charAt(index);
        
        if (char === '\n') {
          els.typewriterText.innerHTML += "<br>";
        } else {
          els.typewriterText.innerHTML += char;
        }
        
        index++;
        
        // Dynamic speed adjustments for punctuation
        let delay = 35;
        if (char === '.' || char === '!' || char === '?') delay = 400;
        if (char === ',') delay = 150;
        
        setTimeout(writeChar, delay);
      } else {
        // Finished typing
        els.letterSignature.classList.remove('hidden-element');
      }
    }
    
    setTimeout(writeChar, 500);
  }


  // ==========================================================================
  // BALLOONS SPAWNER
  // ==========================================================================

  function spawnBalloons(count) {
    const balloonTexts = [
      "HAPPY", "BIRTHDAY", "MANITA", "BABE", "❤️", "MY LOVE", "YOU ARE BEAUTIFUL", 
      "SWEETHEART", "IPPY", "BIPU ❤️ MANITA", "2026", "CELEBRATE", "MY WORLD", "SMILE"
    ];
    
    const colors = [
      'rgba(232, 67, 147, 0.85)',  // Primary Rose Pink
      'rgba(253, 158, 99, 0.85)',   // Secondary Warm Peach
      'rgba(253, 203, 110, 0.85)',  // Accent Gold
      'rgba(255, 118, 117, 0.85)',  // Soft Red
      'rgba(250, 177, 160, 0.85)',  // Light Coral
      'rgba(255, 234, 167, 0.85)'   // Soft Yellow
    ];

    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const balloon = document.createElement('div');
        balloon.className = 'spawned-balloon';
        
        // Random style attributes
        const sizeWidth = Math.floor(Math.random() * 25) + 60; // 60px to 85px
        const sizeHeight = sizeWidth * 1.25;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const leftPosition = Math.random() * 90 + 5; // 5% to 95%
        const animationDuration = Math.random() * 6 + 7; // 7s to 13s
        const rotation = Math.random() * 20 - 10; // -10deg to 10deg
        const text = balloonTexts[i % balloonTexts.length];
        
        balloon.style.position = 'fixed';
        balloon.style.bottom = '-150px';
        balloon.style.left = `${leftPosition}%`;
        balloon.style.width = `${sizeWidth}px`;
        balloon.style.height = `${sizeHeight}px`;
        balloon.style.background = color;
        balloon.style.borderRadius = '50% 50% 50% 50% / 40% 40% 60% 60%';
        balloon.style.boxShadow = 'inset -8px -8px 0 rgba(0,0,0,0.07), 0 10px 20px rgba(0,0,0,0.1)';
        balloon.style.zIndex = '98';
        balloon.style.transform = `rotate(${rotation}deg)`;
        
        // Text inside balloon
        balloon.innerHTML = `<span class="balloon-content" style="
          color: white; 
          font-family: 'Outfit', sans-serif;
          font-weight: 700;
          font-size: ${sizeWidth * 0.17}px;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 80%;
          text-align: center;
          text-shadow: 1px 1px 2px rgba(0,0,0,0.2);
          padding: 5px;
        ">${text}</span>`;
        
        // String attachment
        const balloonString = document.createElement('div');
        balloonString.style.width = '2px';
        balloonString.style.height = `${sizeHeight * 1.2}px`;
        balloonString.style.background = 'rgba(0,0,0,0.15)';
        balloonString.style.position = 'absolute';
        balloonString.style.bottom = `-${sizeHeight * 1.2}px`;
        balloonString.style.left = '50%';
        balloonString.style.transform = 'translateX(-50%)';
        balloon.appendChild(balloonString);

        document.body.appendChild(balloon);

        // Animate up
        balloon.animate([
          { bottom: '-150px', transform: `translate(0, 0) rotate(${rotation}deg)` },
          { bottom: '110vh', transform: `translate(${Math.random() * 100 - 50}px, 0) rotate(${rotation * 1.5}deg)` }
        ], {
          duration: animationDuration * 1000,
          easing: 'linear'
        });

        // Clean up DOM
        setTimeout(() => {
          balloon.remove();
        }, animationDuration * 1000);

      }, i * 350);
    }
  }


  // ==========================================================================
  // PARTICLES SYSTEM (ROSE PETALS & HEARTS ON HERO CANVAS)
  // ==========================================================================

  class PetalEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.particles = [];
      this.active = false;
      
      this.resize();
      window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    }
    
    spawnParticle(initAtBottom = false) {
      const types = ['petal', 'heart'];
      const type = Math.random() < 0.75 ? 'petal' : 'heart';
      
      return {
        type: type,
        x: Math.random() * this.canvas.width,
        y: initAtBottom ? this.canvas.height + 20 : -20,
        size: Math.random() * 12 + 6,
        speedY: type === 'heart' ? -(Math.random() * 1.2 + 0.8) : (Math.random() * 1.5 + 1), // Hearts float UP, petals fall DOWN
        speedX: Math.random() * 1 - 0.5,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() * 0.02 - 0.01),
        opacity: Math.random() * 0.5 + 0.4,
        colorAngle: Math.random() * 20 - 10 // Shift pinks slightly
      };
    }
    
    start() {
      this.active = true;
      // Pre-fill screen
      for (let i = 0; i < 50; i++) {
        const p = this.spawnParticle();
        p.y = Math.random() * this.canvas.height;
        this.particles.push(p);
      }
      this.animate();
    }
    
    animate() {
      if (!this.active) return;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      
      // Control count: max 80 elements
      if (this.particles.length < 80 && Math.random() < 0.08) {
        // Spawns from top for petals, from bottom for hearts
        const isHeart = Math.random() < 0.25;
        this.particles.push(this.spawnParticle(isHeart));
      }
      
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.y / 30) * 0.3; // Gentle sway
        p.rotation += p.rotationSpeed;
        
        // Canvas Drawing
        this.ctx.save();
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate(p.rotation);
        this.ctx.globalAlpha = p.opacity;
        
        if (p.type === 'petal') {
          // Soft pink blush curved rose petal
          this.ctx.fillStyle = `hsl(335, 80%, ${70 + p.colorAngle}%)`;
          this.ctx.beginPath();
          this.ctx.ellipse(0, 0, p.size * 1.2, p.size * 0.7, 0, 0, Math.PI * 2);
          this.ctx.fill();
        } else {
          // Romantic red/pink heart
          this.ctx.fillStyle = 'rgba(232, 67, 147, 0.85)';
          this.ctx.beginPath();
          // Heart shape path
          this.ctx.moveTo(0, -p.size / 4);
          this.ctx.bezierCurveTo(-p.size/2, -p.size, -p.size, -p.size/2, -p.size, 0);
          this.ctx.bezierCurveTo(-p.size, p.size/2, -p.size/2, p.size, 0, p.size * 1.2);
          this.ctx.bezierCurveTo(p.size/2, p.size, p.size, p.size/2, p.size, 0);
          this.ctx.bezierCurveTo(p.size, -p.size/2, p.size/2, -p.size, 0, -p.size/4);
          this.ctx.fill();
        }
        
        this.ctx.restore();
        
        // Out of boundary detection
        if (p.speedY > 0 && p.y > this.canvas.height + 20) {
          this.particles.splice(i, 1);
        } else if (p.speedY < 0 && p.y < -20) {
          this.particles.splice(i, 1);
        } else if (p.x < -20 || p.x > this.canvas.width + 20) {
          this.particles.splice(i, 1);
        }
      }
      
      requestAnimationFrame(() => this.animate());
    }
  }


  // ==========================================================================
  // SCROLL REVEAL (INTERSECTION OBSERVER)
  // ==========================================================================

  const observerOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-active');
        // Once revealed, no need to track again
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Watch timeline, reasons cards, checklist, Polaroid cards, gallery grid, and finale
  document.querySelectorAll('.reveal-on-scroll').forEach(el => {
    observer.observe(el);
  });


  // ==========================================================================
  // FLIP CARDS SYSTEM (10 REASONS)
  // ==========================================================================

  document.querySelectorAll('.reason-card').forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('card-flipped');
    });
  });


  // ==========================================================================
  // HEART BURST ON CHECKBOX CLICK (FUTURE PROMISES)
  // ==========================================================================

  const checkboxes = document.querySelectorAll('.promise-checkbox');
  checkboxes.forEach(chk => {
    chk.addEventListener('change', (e) => {
      if (chk.checked) {
        const rect = chk.getBoundingClientRect();
        // Calculate coordinate relative to viewport and run burst
        triggerHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
      }
    });
  });

  function triggerHeartBurst(x, y) {
    const burstCount = 8;
    for (let i = 0; i < burstCount; i++) {
      const heart = document.createElement('div');
      heart.innerText = '❤️';
      heart.style.position = 'fixed';
      heart.style.left = `${x}px`;
      heart.style.top = `${y}px`;
      heart.style.fontSize = `${Math.random() * 12 + 10}px`;
      heart.style.pointerEvents = 'none';
      heart.style.zIndex = '999';
      
      document.body.appendChild(heart);
      
      const angle = (i / burstCount) * Math.PI * 2 + (Math.random() * 0.4 - 0.2);
      const velocity = Math.random() * 60 + 40;
      const targetX = Math.cos(angle) * velocity;
      const targetY = Math.sin(angle) * velocity - Math.random() * 40; // upward bias
      
      heart.animate([
        { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
        { transform: `translate(calc(-50% + ${targetX}px), calc(-50% + ${targetY}px)) scale(0.2)`, opacity: 0 }
      ], {
        duration: 800,
        easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)'
      });
      
      setTimeout(() => heart.remove(), 800);
    }
  }

  function triggerHeartExplosionInCake() {
    const modal = document.querySelector('.cake-modal-content');
    const rect = modal.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + 180; // cake flame height estimation
    
    for (let i = 0; i < 30; i++) {
      setTimeout(() => {
        triggerHeartBurst(x + (Math.random() * 40 - 20), y + (Math.random() * 40 - 20));
      }, Math.random() * 200);
    }
  }


  // ==========================================================================
  // GALLERY LIGHTBOX SYSTEM
  // ==========================================================================

  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  let activeLightboxIndex = 0;

  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      activeLightboxIndex = index;
      openLightbox();
    });
  });

  function openLightbox() {
    const item = galleryItems[activeLightboxIndex];
    const imgSrc = item.querySelector('img').src;
    const caption = item.getAttribute('data-caption');
    
    els.lightboxImg.src = imgSrc;
    els.lightboxCaption.innerText = caption;
    
    els.lightboxModal.classList.remove('hidden-element');
    document.body.style.overflow = 'hidden'; // Stop background scrolling
  }

  function closeLightbox() {
    els.lightboxModal.classList.add('hidden-element');
    document.body.style.overflow = 'auto'; // Reactivate scrolling
  }

  function showNextImage() {
    activeLightboxIndex = (activeLightboxIndex + 1) % galleryItems.length;
    openLightbox();
  }

  function showPrevImage() {
    activeLightboxIndex = (activeLightboxIndex - 1 + galleryItems.length) % galleryItems.length;
    openLightbox();
  }

  els.lightboxClose.addEventListener('click', closeLightbox);
  els.lightboxNext.addEventListener('click', showNextImage);
  els.lightboxPrev.addEventListener('click', showPrevImage);
  
  // Close when clicking outside of image content
  els.lightboxModal.addEventListener('click', (e) => {
    if (e.target === els.lightboxModal || e.target.classList.contains('lightbox-content-wrapper')) {
      closeLightbox();
    }
  });

  // Keyboard navigation inside lightbox
  document.addEventListener('keydown', (e) => {
    if (els.lightboxModal.classList.contains('hidden-element')) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNextImage();
    if (e.key === 'ArrowLeft') showPrevImage();
  });


  // ==========================================================================
  // PHASE 4: FINALE GIFT & CONFETTI SYSTEM
  // ==========================================================================

  // Present Box Click
  els.finaleGift.addEventListener('click', () => {
    els.finaleGift.classList.add('gift-box-open');
    
    // Rotate and throw lid animation
    const lid = els.finaleGift.querySelector('.gift-box-lid');
    lid.style.transform = 'translateY(-120px) rotate(-15deg) scale(0.8)';
    lid.style.opacity = '0';
    
    setTimeout(() => {
      // Hide gift, show Mini envelope panel
      document.getElementById('finale-gift-wrapper').classList.add('hidden-element');
      els.finalEnvelopePanel.classList.remove('hidden-element');
    }, 900);
  });

  // Final Envelope Click
  els.finalEnvelope.addEventListener('click', () => {
    els.finalEnvelope.classList.add('envelope-open');
    
    const flap = els.finalEnvelope.querySelector('.envelope-flap');
    const paper = els.finalEnvelope.querySelector('.envelope-paper');
    
    flap.style.transform = 'rotateX(180deg)';
    flap.style.zIndex = '1';
    
    setTimeout(() => {
      paper.style.transform = 'translateY(-60px)';
      paper.style.zIndex = '5';
    }, 300);

    setTimeout(() => {
      // Open Final Overlay
      els.finalLetterModal.classList.remove('hidden-element');
      
      // Trigger Confetti Explosion
      confettiEngine = new ConfettiEngine(els.confettiCanvas);
      confettiEngine.start();
    }, 1200);
  });

  els.btnCloseFinalLetter.addEventListener('click', () => {
    els.finalLetterModal.classList.add('hidden-element');
    if (confettiEngine) confettiEngine.stop();
  });


  // ==========================================================================
  // CANVAS CONFETTI PHYSICS SYSTEM (FINALE EXPLOSION)
  // ==========================================================================

  class ConfettiEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.particles = [];
      this.active = false;
      this.colors = ['#E84393', '#FD9E63', '#FDCB6E', '#2ECC71', '#9B59B6', '#3498DB'];
      
      this.resize();
      window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    }
    
    start() {
      this.active = true;
      this.particles = [];
      
      // Initial burst of 140 particles from center-bottom
      const startX = this.canvas.width / 2;
      const startY = this.canvas.height * 0.75;
      
      for (let i = 0; i < 150; i++) {
        const angle = Math.random() * Math.PI + Math.PI; // upward arc
        const velocity = Math.random() * 12 + 6;
        
        this.particles.push({
          x: startX,
          y: startY,
          size: Math.random() * 8 + 6,
          vx: Math.cos(angle) * velocity + (Math.random() * 2 - 1),
          vy: Math.sin(angle) * velocity - (Math.random() * 5 + 3),
          rotation: Math.random() * Math.PI,
          rotationSpeed: Math.random() * 0.2 - 0.1,
          color: this.colors[Math.floor(Math.random() * this.colors.length)],
          opacity: 1,
          shape: Math.random() < 0.6 ? 'circle' : 'rect'
        });
      }
      
      this.animate();
    }
    
    stop() {
      this.active = false;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
    
    animate() {
      if (!this.active) return;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      
      let aliveCount = 0;
      
      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        
        // Gravity & drag physics
        p.vy += 0.25; // gravity
        p.vx *= 0.98; // wind resistance
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        
        // slow fade out as they drop past middle of screen
        if (p.vy > 2) {
          p.opacity -= 0.008;
        }
        
        if (p.opacity > 0 && p.y < this.canvas.height) {
          aliveCount++;
          
          this.ctx.save();
          this.ctx.translate(p.x, p.y);
          this.ctx.rotate(p.rotation);
          this.ctx.globalAlpha = p.opacity;
          this.ctx.fillStyle = p.color;
          
          if (p.shape === 'circle') {
            this.ctx.beginPath();
            this.ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
            this.ctx.fill();
          } else {
            this.ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
          }
          
          this.ctx.restore();
        }
      }
      
      // Stop looping when all particles fall out of screen or faded
      if (aliveCount > 0) {
        requestAnimationFrame(() => this.animate());
      }
    }
  }


  // ==========================================================================
  // EASTER EGG FLOATING BUTTON (CLICK IF YOU MISS ME)
  // ==========================================================================

  let toastTimeout = null;
  els.easterEggBtn.addEventListener('click', () => {
    // Show toast message
    els.easterEggToast.classList.remove('hidden-element');
    
    // Tiny bounce effect on egg button
    els.easterEggBtn.style.transform = 'scale(0.85)';
    setTimeout(() => {
      els.easterEggBtn.style.transform = 'scale(1)';
    }, 100);
    
    // Automatically trigger heart explosion burst around button!
    const rect = els.easterEggBtn.getBoundingClientRect();
    triggerHeartBurst(rect.left + rect.width/2, rect.top + rect.height/2);

    if (toastTimeout) clearTimeout(toastTimeout);
    
    // Hide toast after 4 seconds
    toastTimeout = setTimeout(() => {
      els.easterEggToast.classList.add('hidden-element');
    }, 4000);
  });

  // ==========================================================================
  // SCROLL TO TOP FLOATING BUTTON
  // ==========================================================================

  if (els.scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        els.scrollTopBtn.classList.add('visible');
      } else {
        els.scrollTopBtn.classList.remove('visible');
      }
    });

    els.scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

});
