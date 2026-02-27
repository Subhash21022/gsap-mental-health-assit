// ===== Mobile Navigation Toggle =====
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

// ===== Leaf to Flower Animation =====
const leafFlowerContainer = document.getElementById('leaf-flower-container');
if (leafFlowerContainer) {
  const leafSvg = leafFlowerContainer.querySelector('.leaf-svg');
  const flowerSvg = leafFlowerContainer.querySelector('.flower-svg');
  
  // Set initial states
  gsap.set(flowerSvg, { opacity: 0, scale: 0, rotation: -180 });
  gsap.set('.petal', { scale: 0, transformOrigin: 'center bottom' });
  gsap.set('.flower-center', { scale: 0 });
  gsap.set('.flower-stem', { scaleY: 0, transformOrigin: 'bottom' });
  
  leafFlowerContainer.addEventListener('mouseenter', () => {
    // Timeline for the transformation
    const tl = gsap.timeline();
    
    // Shrink and spin the leaf away
    tl.to(leafSvg, {
      duration: 0.4,
      scale: 0,
      rotation: 180,
      opacity: 0,
      ease: 'power2.in'
    })
    // Show the flower container
    .to(flowerSvg, {
      duration: 0.3,
      opacity: 1,
      scale: 1,
      rotation: 0,
      ease: 'back.out(1.7)'
    }, '-=0.1')
    // Grow the stem
    .to('.flower-stem', {
      duration: 0.3,
      scaleY: 1,
      ease: 'power2.out'
    }, '-=0.2')
    // Bloom the petals with stagger
    .to('.petal', {
      duration: 0.4,
      scale: 1,
      stagger: 0.08,
      ease: 'elastic.out(1, 0.5)'
    }, '-=0.1')
    // Pop the center
    .to('.flower-center', {
      duration: 0.3,
      scale: 1,
      ease: 'back.out(2)'
    }, '-=0.2');
  });
  
  leafFlowerContainer.addEventListener('mouseleave', () => {
    // Timeline for reversing
    const tl = gsap.timeline();
    
    // Shrink flower center
    tl.to('.flower-center', {
      duration: 0.2,
      scale: 0,
      ease: 'power2.in'
    })
    // Close petals
    .to('.petal', {
      duration: 0.3,
      scale: 0,
      stagger: 0.05,
      ease: 'power2.in'
    }, '-=0.1')
    // Shrink stem
    .to('.flower-stem', {
      duration: 0.2,
      scaleY: 0,
      ease: 'power2.in'
    }, '-=0.2')
    // Hide flower
    .to(flowerSvg, {
      duration: 0.3,
      scale: 0,
      rotation: -180,
      opacity: 0,
      ease: 'power2.in'
    }, '-=0.1')
    // Bring back the leaf
    .to(leafSvg, {
      duration: 0.4,
      scale: 1,
      rotation: 0,
      opacity: 1,
      ease: 'back.out(1.7)'
    }, '-=0.1');
  });
}

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuBtn.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
  });
}

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    mobileMenuBtn.textContent = '☰';
  });
});

// ===== GSAP Animations =====
document.addEventListener('DOMContentLoaded', () => {
  // Check if GSAP is available
  if (typeof gsap === 'undefined') {
    console.warn('GSAP not loaded');
    return;
  }

  // Home Page Animations
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    gsap.fromTo('.hero-badge', 
      { y: -30, opacity: 0 },
      { duration: 0.8, y: 0, opacity: 1, ease: 'power3.out' }
    );

    gsap.fromTo('.hero h1', 
      { y: 50, opacity: 0 },
      { duration: 1, y: 0, opacity: 1, ease: 'power3.out', delay: 0.2 }
    );

    gsap.fromTo('.hero-description', 
      { y: 30, opacity: 0 },
      { duration: 1, y: 0, opacity: 1, ease: 'power3.out', delay: 0.4 }
    );

    gsap.fromTo('.cta-button', 
      { scale: 0.8, opacity: 0 },
      { duration: 0.8, scale: 1, opacity: 1, ease: 'back.out(1.7)', delay: 0.6 }
    );

    // Intro section animation
    gsap.fromTo('.intro-content', 
      { x: 50, opacity: 0 },
      { duration: 1, x: 0, opacity: 1, ease: 'power3.out', delay: 0.5 }
    );

    gsap.fromTo('.stat-item', 
      { y: 30, opacity: 0 },
      { duration: 0.6, y: 0, opacity: 1, stagger: 0.15, ease: 'power3.out', delay: 0.8 }
    );
  }

  // Resources Page Animations
  const tipCards = document.querySelectorAll('.tip-card');
  if (tipCards.length > 0) {
    gsap.fromTo('.page-header', 
      { y: -30, opacity: 0 },
      { duration: 0.8, y: 0, opacity: 1, ease: 'power3.out' }
    );

    gsap.fromTo('.tip-card', 
      { y: 40, opacity: 0 },
      { duration: 0.6, y: 0, opacity: 1, stagger: 0.1, ease: 'power3.out', delay: 0.3 }
    );

    gsap.fromTo('.support-section', 
      { y: 50, opacity: 0 },
      { duration: 0.8, y: 0, opacity: 1, ease: 'power3.out', delay: 0.8 }
    );

    gsap.fromTo('.encouragement-banner', 
      { scale: 0.95, opacity: 0 },
      { duration: 0.8, scale: 1, opacity: 1, ease: 'power3.out', delay: 1 }
    );

    // Hover animations for cards
    tipCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        gsap.to(card.querySelector('.tip-icon'), {
          duration: 0.4,
          scale: 1.2,
          ease: 'back.out(1.7)'
        });
      });
      card.addEventListener('mouseleave', () => {
        gsap.to(card.querySelector('.tip-icon'), {
          duration: 0.3,
          scale: 1,
          ease: 'power2.out'
        });
      });
    });
  }

  // Check-In Page Animations
  const moodButtons = document.querySelectorAll('.mood-btn');
  if (moodButtons.length > 0) {
    gsap.fromTo('.page-header', 
      { y: -30, opacity: 0 },
      { duration: 0.8, y: 0, opacity: 1, ease: 'power3.out' }
    );

    gsap.fromTo('.mood-question', 
      { y: 30, opacity: 0 },
      { duration: 0.8, y: 0, opacity: 1, ease: 'power3.out', delay: 0.2 }
    );

    gsap.fromTo('.mood-btn', 
      { scale: 0, opacity: 0 },
      { duration: 0.5, scale: 1, opacity: 1, stagger: 0.1, ease: 'back.out(1.7)', delay: 0.4 }
    );

    gsap.fromTo('.encouragement-banner', 
      { y: 30, opacity: 0 },
      { duration: 0.8, y: 0, opacity: 1, ease: 'power3.out', delay: 0.8 }
    );
  }
});

// ===== Mood Check-In Functionality =====
document.addEventListener('DOMContentLoaded', () => {
  const moodData = {
    great: {
      emoji: '🌟',
      title: "That's wonderful!",
      message: "It's great that you're feeling good today! Keep nurturing the positive energy. Consider sharing your good vibes with someone who might need a boost.",
      tips: [
        "Savor this feeling – take a mental note of what's going well",
        "Spread positivity – compliment someone or send a kind message",
        "Use this energy for something you've been putting off",
        "Practice gratitude by noting what made today great"
      ]
    },
    okay: {
      emoji: '🌤️',
      title: "That's perfectly fine!",
      message: "Neutral days are normal and valid. Not every day needs to be amazing. Sometimes just getting through the day is enough – and that's okay.",
      tips: [
        "Take things one step at a time today",
        "Do something small that brings you comfort",
        "Reach out to a friend for a quick chat",
        "Be gentle with yourself – neutral is okay"
      ]
    },
    sad: {
      emoji: '💙',
      title: "I hear you, and it's okay to feel this way.",
      message: "Sadness is a natural emotion. It's important to acknowledge how you feel without judgment. Remember, this feeling is temporary, and reaching out for support is a sign of strength.",
      tips: [
        "Allow yourself to feel – don't suppress your emotions",
        "Talk to someone you trust about how you're feeling",
        "Do something comforting – cozy blanket, warm drink, favorite show",
        "Remember: asking for help is brave, not weak"
      ]
    },
    anxious: {
      emoji: '🌊',
      title: "Breathe. You're going to be okay.",
      message: "Anxiety can feel overwhelming, but you've gotten through difficult moments before. Try to ground yourself in the present moment. You are stronger than your worries.",
      tips: [
        "Try the 5-4-3-2-1 grounding technique (5 things you see, 4 you hear...)",
        "Take slow, deep breaths – inhale for 4, hold for 4, exhale for 4",
        "Write down your worries to get them out of your head",
        "Limit caffeine and take a break from screens if possible"
      ]
    }
  };

  // Handle mood button clicks
  const moodBtns = document.querySelectorAll('.mood-btn');
  const responseContainer = document.getElementById('moodResponse');
  
  if (moodBtns.length > 0 && responseContainer) {
    moodBtns.forEach(button => {
      button.addEventListener('click', () => {
        const mood = button.dataset.mood;
        const data = moodData[mood];
        
        // Remove selected class from all buttons
        moodBtns.forEach(btn => btn.classList.remove('selected'));
        
        // Add selected class to clicked button
        button.classList.add('selected');
        
        // Animate the button
        if (typeof gsap !== 'undefined') {
          gsap.fromTo(button, 
            { scale: 1 },
            { 
              scale: 1.15, 
              duration: 0.2, 
              ease: 'power2.out',
              yoyo: true,
              repeat: 1
            }
          );
        }
        
        // Generate response HTML
        const tipsHTML = data.tips.map(tip => `<li>${tip}</li>`).join('');
        
        responseContainer.innerHTML = `
          <div class="response-emoji">${data.emoji}</div>
          <h3>${data.title}</h3>
          <p>${data.message}</p>
          <div class="mood-tips">
            <h4>What might help:</h4>
            <ul>${tipsHTML}</ul>
          </div>
        `;
        
        // Show and animate response
        responseContainer.classList.add('visible');
        
        if (typeof gsap !== 'undefined') {
          gsap.fromTo(responseContainer, 
            { y: 20, opacity: 0 },
            { duration: 0.5, y: 0, opacity: 1, ease: 'power3.out' }
          );
          
          gsap.fromTo('.response-emoji', 
            { scale: 0 },
            { duration: 0.6, scale: 1, ease: 'back.out(1.7)', delay: 0.2 }
          );
          
          gsap.fromTo('.mood-tips li', 
            { x: -20, opacity: 0 },
            { duration: 0.4, x: 0, opacity: 1, stagger: 0.1, ease: 'power2.out', delay: 0.4 }
          );
        }
        
        // Scroll to response on mobile
        if (window.innerWidth < 768) {
          setTimeout(() => {
            responseContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 300);
        }
      });
    });
  }
});

// ===== Smooth scroll for any internal links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ===== Add subtle parallax effect to floating elements =====
document.addEventListener('mousemove', (e) => {
  const floating = document.querySelector('.floating');
  if (floating && window.innerWidth > 768) {
    const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
    const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
    floating.style.transform = `translate(${moveX}px, ${moveY}px)`;
  }
});
