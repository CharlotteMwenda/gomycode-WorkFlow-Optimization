// script.js
document.addEventListener('DOMContentLoaded', () => {
  // Create toast container if not exists (already in HTML but ensure reference)
  let toastEl = document.getElementById('toast-message');
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.id = 'toast-message';
    toastEl.className = 'toast';
    document.body.appendChild(toastEl);
  }

  // function to show elegant toast notifications
  function showToast(message, type = 'info') {
    const toast = document.getElementById('toast-message');
    if (!toast) return;
    
    // clear any existing timer
    if (window.toastTimeout) clearTimeout(window.toastTimeout);
    
    // customize icon based on plan type
    let iconHtml = '';
    if (type === 'Basic') iconHtml = '<i class="fas fa-seedling" style="margin-right: 8px; color:#86efac;"></i>';
    else if (type === 'Advanced') iconHtml = '<i class="fas fa-chart-simple" style="margin-right: 8px; color:#c084fc;"></i>';
    else if (type === 'Premium') iconHtml = '<i class="fas fa-gem" style="margin-right: 8px; color:#fbbf24;"></i>';
    else iconHtml = '<i class="fas fa-rocket" style="margin-right: 8px;"></i>';
    
    toast.innerHTML = `${iconHtml}✨ ${message} ✨`;
    toast.classList.add('show');
    
    window.toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }
  
  // Get all trial buttons
  const trialBtns = document.querySelectorAll('.trial-btn');
  
  // Define specific feature messages per plan (show dynamic plan details)
  const planDetails = {
    Basic: {
      name: 'Basic Plan',
      features: '1 GB Storage, Basic Support, Core Features',
      trialMsg: 'You’ve started the Basic Plan trial! 🚀 Enjoy 1 GB storage & all core features. Upgrade anytime.'
    },
    Advanced: {
      name: 'Advanced Plan',
      features: '50 GB Storage, Priority Support 24/7, Advanced Analytics, API Access',
      trialMsg: '🔥 Advanced unlocked! 14-day trial includes 50 GB storage, priority support, API & analytics.'
    },
    Premium: {
      name: 'Premium Plan',
      features: '500 GB Storage, Dedicated Manager, AI Analytics, White-label & unlimited seats',
      trialMsg: '👑 Premium Experience activated! Get 500 GB, AI insights, white-label exports & dedicated manager.'
    }
  };
  
  // Handler for trial button click
  function handleTrialStart(planKey) {
    const plan = planDetails[planKey];
    if (!plan) return;
    
    // Simulate starting a trial (modern interaction)
    let message = '';
    if (planKey === 'Basic') {
      message = `🎉 ${plan.name} trial started! ${plan.features}. No credit card needed.`;
    } else if (planKey === 'Advanced') {
      message = `⚡ ${plan.name} trial active! ${plan.features}. Your 14-day trial has begun.`;
    } else {
      message = `💎 ${plan.name} trial unlocked! ${plan.features}. Welcome to premium experience.`;
    }
    
    // show toast with plan-specific styling
    showToast(message, planKey);
    
    // Optional: Add a subtle console log for dev / could also trigger confetti (optional modern flair)
    console.log(`[TRIAL] ${planKey} trial started at ${new Date().toLocaleTimeString()}`);
    
    // small ripple effect on clicked button (micro-interaction)
    const activeBtn = event.currentTarget;
    if (activeBtn) {
      activeBtn.style.transform = 'scale(0.97)';
      setTimeout(() => {
        if (activeBtn) activeBtn.style.transform = '';
      }, 150);
    }
    
    // Bonus: if Advanced or Premium, show extra micro interaction? just a fun vibe
    if (planKey === 'Premium') {
      // small crown flash on the card
      const premiumCard = document.querySelector('.plan-card.premium');
      if (premiumCard) {
        premiumCard.style.transition = 'all 0.1s ease';
        premiumCard.style.boxShadow = '0 0 0 2px #fbbf24, 0 10px 30px -5px rgba(251,191,36,0.4)';
        setTimeout(() => {
          if (premiumCard) premiumCard.style.boxShadow = '';
        }, 400);
      }
    }
    
    if (planKey === 'Advanced') {
      const advancedCard = document.querySelector('.plan-card.advanced');
      if (advancedCard) {
        advancedCard.style.borderColor = '#c084fc';
        setTimeout(() => {
          if (advancedCard) advancedCard.style.borderColor = '';
        }, 500);
      }
    }
  }
  
  // attach event listeners to each button
  trialBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const planAttr = btn.getAttribute('data-plan');
      if (planAttr && planDetails[planAttr]) {
        handleTrialStart(planAttr);
      } else {
        // fallback: detect from parent or plan name
        const parentCard = btn.closest('.plan-card');
        if (parentCard) {
          const planNameElem = parentCard.querySelector('.plan-name');
          if (planNameElem) {
            const rawName = planNameElem.innerText.toLowerCase();
            if (rawName.includes('basic')) handleTrialStart('Basic');
            else if (rawName.includes('advanced')) handleTrialStart('Advanced');
            else if (rawName.includes('premium')) handleTrialStart('Premium');
            else showToast('✨ Trial demo — upgrade to unlock full features!', 'info');
          } else {
            showToast('✨ Explore the plan — start your journey today', 'info');
          }
        } else {
          showToast('✨ Click to begin your free trial experience', 'info');
        }
      }
    });
  });
  
  // add hover parallax effect for cards? small modern touch (smooth shadow)
  const cards = document.querySelectorAll('.plan-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 25;
      const rotateY = (centerX - x) / 25;
      card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      card.style.transition = 'transform 0.3s ease';
      setTimeout(() => {
        if (card) card.style.transition = '';
      }, 300);
    });
  });
  
  // Optional: dynamic background for premium/advanced highlight 
  // extra polish: initial load with soft entrance animation
  const style = document.createElement('style');
  style.textContent = `
    .plan-card {
      animation: cardFloatIn 0.5s ease backwards;
    }
    .plan-card:nth-child(1) { animation-delay: 0.05s; }
    .plan-card:nth-child(2) { animation-delay: 0.15s; }
    .plan-card:nth-child(3) { animation-delay: 0.25s; }
    @keyframes cardFloatIn {
      0% { opacity: 0; transform: translateY(20px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    .trial-btn:active {
      transform: scale(0.96);
      transition: transform 0.05s;
    }
  `;
  document.head.appendChild(style);
  
  // show a small welcome toast after load (optional, but friendly)
  setTimeout(() => {
    // small welcoming hint but not intrusive
    const welcomeToast = document.getElementById('toast-message');
    if (welcomeToast && !welcomeToast.classList.contains('show')) {
      // only if it's not already showing
      // show welcome toast with subtle message
      showToast('Pick your plan & start building 🚀', 'info');
    }
  }, 800);
});