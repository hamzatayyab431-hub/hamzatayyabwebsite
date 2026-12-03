/* ----------------------------------------------------
   Creative Systems 3D Resume Controller Script
   Inspired by the creative interactions of andreasantonsson.dev
   Optimized with hardware-accelerated background video cross-fades
------------------------------------------------------- */

// Initialize Vercel Web Analytics
import { inject } from '@vercel/analytics';
inject();

document.addEventListener('DOMContentLoaded', () => {
  
  const loader = document.getElementById('cosmic-loader');
  if (loader) {
    let fallbackTimer;
    const dismissLoader = () => {
      window.clearTimeout(fallbackTimer);
      loader.classList.add('loaded');
    };

    fallbackTimer = window.setTimeout(dismissLoader, 2000);
    if (document.readyState === 'complete') {
      requestAnimationFrame(dismissLoader);
    } else {
      window.addEventListener('load', dismissLoader, { once: true });
    }
  }

  // 1. Initialize Words Pull-Up text splitting
  initializeWordsPullUp();
  
  // Variables & Selectors
  const sectionsContainer = document.querySelector('.sections-container');
  const sections = document.querySelectorAll('.resume-section');
  const navLinks = document.querySelectorAll('.nav-link');

  // --------------------------------------------------
  // 4. Background Video Manager
  // --------------------------------------------------
  function updateBackgroundVideo() {
    const videoOthers = document.getElementById('bg-video-others');
    if (!videoOthers) return;
    
    videoOthers.classList.add('active');
    if (videoOthers.paused) videoOthers.play().catch(() => {});
  }

  // --------------------------------------------------
  // --------------------------------------------------
  // 6. Snapping Section Active Reveals (Observer)
  // --------------------------------------------------
  const observerOptions = {
    root: sectionsContainer,
    rootMargin: '0px',
    threshold: 0.5
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        sections.forEach(sec => sec.classList.remove('active-reveal'));
        entry.target.classList.add('active-reveal');
        
        // Dynamically shift background video loop
        updateBackgroundVideo();
        
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
        
        if (id.startsWith('project-') || id === 'projects') {
          navLinks.forEach(link => {
            if (link.getAttribute('href') === '#projects') {
              link.classList.add('active');
            }
          });
        }
        
      }
    });
  }, observerOptions);

  sections.forEach(sec => observer.observe(sec));

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Mobile Hamburger Toggle
  const hamburger = document.getElementById('hud-hamburger');
  const hudNav = document.querySelector('.hud-nav');
  const headerContainer = document.querySelector('.hud-header-container');
  const spectrumContainer = document.querySelector('.hud-spectrum-container');

  if (hamburger && hudNav) {
    hamburger.addEventListener('click', () => {
      const isActive = hamburger.classList.toggle('active');
      hudNav.classList.toggle('active', isActive);
      document.body.classList.toggle('nav-open', isActive);
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        hudNav.classList.remove('active');
        document.body.classList.remove('nav-open');
      });
    });
  }

  // Accent Switcher relocator (relocate between desktop header and mobile menu drawer)
  function repositionSpectrum() {
    if (!spectrumContainer) return;
    if (window.innerWidth <= 1024) {
      if (hudNav && spectrumContainer.parentNode !== hudNav) {
        hudNav.appendChild(spectrumContainer);
      }
    } else {
      if (headerContainer && spectrumContainer.parentNode !== headerContainer) {
        headerContainer.insertBefore(spectrumContainer, hudNav);
      }
    }
  }

  window.addEventListener('resize', repositionSpectrum);
  repositionSpectrum();

  // --------------------------------------------------
  // 9. Color Spectrum Accent Selector
  // --------------------------------------------------
  const spectrumBubbles = document.querySelectorAll('.spectrum-bubble');
  spectrumBubbles.forEach(bubble => {
    bubble.addEventListener('click', () => {
      const theme = bubble.getAttribute('data-theme');
      
      spectrumBubbles.forEach(b => b.classList.remove('active'));
      bubble.classList.add('active');
      
      document.body.className = document.body.className.replace(/\btheme-\S+/g, '');
      if (theme !== 'gold') {
        document.body.classList.add(`theme-${theme}`);
      }
    });
  });

  // --------------------------------------------------
  // Skills Constellation SVG Network Graph Generator
  // --------------------------------------------------
  const svg = document.getElementById('skills-constellation');
  
  const skillNodes = [
    // Bottom Layer (Low-Level, y = 300 to 320)
    { id: 'asm', name: 'x86 Assembly', x: 60, y: 300, desc: '16-bit register controls, keyboard interrupts, and direct video BIOS mapping.' },
    { id: 'c', name: 'C Language', x: 160, y: 300, desc: 'Systems programming, pointers, and an understanding of memory and hardware.' },
    { id: 'os', name: 'Operating Systems', labelLines: ['Operating', 'Systems'], x: 270, y: 300, desc: 'Core concepts including memory management, process scheduling, and synchronization.' },
    { id: 'linux', name: 'Linux OS', x: 380, y: 300, desc: 'Linux environments and command-line tools used for software development.' },
    { id: 'git', name: 'Git & GitHub', labelLines: ['Git &', 'GitHub'], x: 450, y: 310, desc: 'Distributed version control and collaborative software development.' },
    
    // Middle Layer (Core Architecture, y = 180 to 200)
    { id: 'cpp', name: 'C++', x: 70, y: 190, desc: 'Object-oriented programming and desktop application development.' },
    { id: 'dsa', name: 'DSA', x: 170, y: 190, desc: 'Algorithmic complexity and foundational data structures.' },
    { id: 'python', name: 'Python', x: 270, y: 190, desc: 'Scripting, data preparation, and backend development.' },
    { id: 'ml', name: 'Machine Learning', labelLines: ['Machine', 'Learning'], x: 350, y: 190, desc: 'Machine-learning models and text classification explored in project work.' },
    { id: 'raylib', name: 'Raylib Engine', x: 450, y: 190, desc: 'A framework for prototyping 2D graphics and interactive applications.' },
    
    // Top Layer (Frameworks & Specializations, y = 60 to 80)
    { id: 'sfml', name: 'SFML Library', x: 50, y: 80, desc: 'A multimedia library used for the PakistanHub desktop application.' },
    { id: 'nodejs', name: 'Node.js', x: 145, y: 80, desc: 'JavaScript runtime used to build backend web services.' },
    { id: 'sql', name: 'SQL & DBMS', x: 245, y: 80, desc: 'Relational data, queries, and database fundamentals.' },
    { id: 'pytorch', name: 'PyTorch & NLP', labelLines: ['PyTorch &', 'NLP'], x: 345, y: 80, desc: 'Neural-network experiments and NLP work in the CrimeMind project.' },
    { id: 'web', name: 'Web Architecture', labelLines: ['Web', 'Architecture'], x: 450, y: 80, desc: 'Building web interfaces with HTML, CSS, and JavaScript.' }
  ];
  
  const skillLinks = [
    { source: 'c', target: 'cpp' },
    { source: 'c', target: 'asm' },
    { source: 'c', target: 'os' },
    { source: 'cpp', target: 'dsa' },
    { source: 'cpp', target: 'raylib' },
    { source: 'cpp', target: 'sfml' },
    { source: 'os', target: 'linux' },
    { source: 'linux', target: 'git' },
    { source: 'git', target: 'web' },
    { source: 'python', target: 'dsa' },
    { source: 'python', target: 'ml' },
    { source: 'nodejs', target: 'sql' },
    { source: 'nodejs', target: 'web' },
    { source: 'nodejs', target: 'git' },
    { source: 'python', target: 'pytorch' },
    { source: 'pytorch', target: 'ml' }
  ];
  
  if (svg) {
    const inspectName = document.getElementById('inspect-name');
    const inspectDescription = document.getElementById('inspect-desc');
    const summaryDefault = document.getElementById('skills-summary-default');
    const inspectorContent = document.getElementById('skills-inspector-content');

    // Render Links
    skillLinks.forEach((link, idx) => {
      const sNode = skillNodes.find(n => n.id === link.source);
      const tNode = skillNodes.find(n => n.id === link.target);
      if (sNode && tNode) {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', sNode.x);
        line.setAttribute('y1', sNode.y);
        line.setAttribute('x2', tNode.x);
        line.setAttribute('y2', tNode.y);
        line.setAttribute('class', 'constellation-link');
        line.setAttribute('id', `link-${link.source}-${link.target}`);
        svg.appendChild(line);
      }
    });
    
    const clearActivePathway = () => {
      svg.classList.remove('pathway-active');
      svg.querySelectorAll('.constellation-node.active-path').forEach(activeNode => {
        activeNode.classList.remove('active-path');
      });
      svg.querySelectorAll('.constellation-link.active').forEach(activeLink => {
        activeLink.classList.remove('active');
      });
    };

    const resetInspector = () => {
      if (summaryDefault) summaryDefault.style.display = 'block';
      if (inspectorContent) inspectorContent.style.display = 'none';
    };

    let activeNodeElement = null;
    const activateNode = (node, element) => {
      clearActivePathway();
      activeNodeElement = element;
      svg.classList.add('pathway-active');
      element.classList.add('active-path');

      skillLinks.forEach(link => {
        if (link.source === node.id || link.target === node.id) {
          const linkElement = document.getElementById(`link-${link.source}-${link.target}`);
          if (linkElement) linkElement.classList.add('active');

          const connectedId = link.source === node.id ? link.target : link.source;
          const connectedNode = document.getElementById(`node-${connectedId}`);
          if (connectedNode) connectedNode.classList.add('active-path');
        }
      });

      if (summaryDefault) summaryDefault.style.display = 'none';
      if (inspectorContent) inspectorContent.style.display = 'block';
      if (inspectName) inspectName.textContent = node.name;
      if (inspectDescription) inspectDescription.textContent = node.desc;
    };

    const deactivateNode = element => {
      if (activeNodeElement !== element) return;

      const focusedElement = svg.querySelector('.constellation-node:focus');
      if (focusedElement && focusedElement !== element) {
        const focusedNode = skillNodes.find(skill => `node-${skill.id}` === focusedElement.id);
        if (focusedNode) activateNode(focusedNode, focusedElement);
        return;
      }

      clearActivePathway();
      activeNodeElement = null;
      if (!focusedElement && !svg.matches(':hover')) resetInspector();
    };

    // Render Nodes
    skillNodes.forEach(node => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'constellation-node');
      g.setAttribute('id', `node-${node.id}`);
      g.setAttribute('role', 'button');
      g.setAttribute('tabindex', '0');
      g.setAttribute('focusable', 'true');
      g.setAttribute('aria-label', `${node.name}. ${node.desc}`);
      g.setAttribute('aria-controls', 'skills-inspector-content');
      
      const shadow = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      shadow.setAttribute('cx', node.x + 4);
      shadow.setAttribute('cy', node.y + 4);
      shadow.setAttribute('r', 8);
      shadow.setAttribute('class', 'node-shadow');
      g.appendChild(shadow);
      
      const core = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      core.setAttribute('cx', node.x);
      core.setAttribute('cy', node.y);
      core.setAttribute('r', 8);
      core.setAttribute('class', 'core');
      g.appendChild(core);
      
      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', node.x);
      const labelLines = node.labelLines || [node.name];
      const textY = node.y < 100
        ? node.y + 20
        : node.y - (labelLines.length > 1 ? 28 : 14);
      text.setAttribute('y', textY);
      text.setAttribute('text-anchor', 'middle');
      labelLines.forEach((line, index) => {
        const tspan = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
        tspan.setAttribute('x', node.x);
        if (index > 0) tspan.setAttribute('dy', '1.1em');
        tspan.textContent = line;
        text.appendChild(tspan);
      });
      g.appendChild(text);
      
      svg.appendChild(g);
      
      // Interactions
      g.addEventListener('mouseenter', () => {
        activateNode(node, g);
      });

      g.addEventListener('mouseleave', () => {
        if (document.activeElement !== g) deactivateNode(g);
      });

      g.addEventListener('focus', () => activateNode(node, g));
      g.addEventListener('click', () => {
        g.focus();
        activateNode(node, g);
      });
      g.addEventListener('blur', () => {
        if (!g.matches(':hover')) deactivateNode(g);
      });
      g.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          activateNode(node, g);
        }
      });
    });

    svg.addEventListener('mouseleave', () => {
      if (!svg.querySelector('.constellation-node:focus')) {
        clearActivePathway();
        activeNodeElement = null;
        resetInspector();
      }
    });
  }

  // 14. Turn Text Highlights into Quick Navigation Filters
  const filterTriggers = document.querySelectorAll('.filter-trigger');
  filterTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const targetId = trigger.getAttribute('data-target');
      const filterType = trigger.getAttribute('data-filter');
      const targetElement = document.getElementById(targetId);
      
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
        
        // Stagger highlight slightly to wait for scroll animation
        setTimeout(() => {
          if (filterType === 'systems') {
            const systemNodeIds = ['node-c', 'node-asm', 'node-os'];
            systemNodeIds.forEach(id => {
              const node = document.getElementById(id);
              if (node) {
                node.classList.add('pulse-highlight');
                setTimeout(() => node.classList.remove('pulse-highlight'), 3000);
              }
            });
          } else if (filterType === 'ml') {
            const cards = document.querySelectorAll('.project-deck-card');
            cards.forEach(card => {
              const title = card.querySelector('.card-title');
              if (title && title.textContent.includes('NLP')) {
                card.classList.add('pulse-highlight');
                setTimeout(() => card.classList.remove('pulse-highlight'), 3000);
              }
            });
          } else if (filterType === 'graphics') {
            const cards = document.querySelectorAll('.project-deck-card');
            cards.forEach(card => {
              const title = card.querySelector('.card-title');
              if (title && (title.textContent.includes('Retro') || title.textContent.includes('Shooter') || title.textContent.includes('PakistanHub'))) {
                card.classList.add('pulse-highlight');
                setTimeout(() => card.classList.remove('pulse-highlight'), 3000);
              }
            });
          }
        }, 650);
      }
    });
  });

  // --------------------------------------------------
  // 9. Contact Form Submission & Web3Forms AJAX
  // --------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  const contactSubmitBtn = document.getElementById('contact-submit-btn');
  const contactFeedback = document.getElementById('contact-feedback');

  if (contactForm && contactSubmitBtn && contactFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Check honeypot field
      const botcheck = contactForm.querySelector('input[name="botcheck"]');
      if (botcheck && botcheck.checked) {
        contactFeedback.textContent = 'Spam bot detected. Submission aborted.';
        contactFeedback.className = 'contact-feedback-box error-state';
        contactFeedback.classList.remove('hidden');
        return;
      }

      // Check form validity using native constraint API
      if (!contactForm.checkValidity()) {
        contactFeedback.textContent = 'Please correct the marked fields and try again.';
        contactFeedback.className = 'contact-feedback-box error-state';
        contactFeedback.classList.remove('hidden');

        // Trigger native browser styling updates
        contactForm.reportValidity();
        return;
      }

      // Start Sending State
      contactSubmitBtn.disabled = true;
      const submitTextSpan = contactSubmitBtn.querySelector('span');
      const originalBtnText = submitTextSpan ? submitTextSpan.textContent : 'SEND MESSAGE';
      if (submitTextSpan) {
        submitTextSpan.textContent = 'SENDING...';
      }

      contactFeedback.textContent = 'Sending your message...';
      contactFeedback.className = 'contact-feedback-box success-state';
      contactFeedback.classList.remove('hidden');

      const formData = new FormData(contactForm);
      const json = JSON.stringify(Object.fromEntries(formData));

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: json
      })
      .then(async (response) => {
        let result = await response.json();
        if (response.status === 200 && result.success) {
          // Success State
          contactFeedback.textContent = 'Message sent. Thank you for reaching out!';
          contactFeedback.className = 'contact-feedback-box success-state';
          
          // Clear all form fields
          contactForm.reset();
        } else {
          // API Failure State
          const errorMsg = result.message || 'API rejected submission.';
          contactFeedback.textContent = `Message could not be sent: ${errorMsg} (Status ${response.status})`;
          contactFeedback.className = 'contact-feedback-box error-state';
        }
      })
      .catch((error) => {
        // Network/DNS Error State
        contactFeedback.textContent = `Message could not be sent: ${error.message || 'Network error.'} Please check your connection.`;
        contactFeedback.className = 'contact-feedback-box error-state';
      })
      .finally(() => {
        // Reset button states
        contactSubmitBtn.disabled = false;
        if (submitTextSpan) {
          submitTextSpan.textContent = originalBtnText;
        }
      });
    });
  }

});

// --------------------------------------------------
// 8. Sliding Drawer Dialog Control Actions
// --------------------------------------------------
function openDetails(drawerId) {
  const drawer = document.getElementById(drawerId);
  if (drawer) {
    drawer.classList.add('open');
    document.body.classList.add('modal-open');
  }
}

function closeDetails() {
  const drawers = document.querySelectorAll('.detail-drawer');
  drawers.forEach(drawer => drawer.classList.remove('open'));
  document.body.classList.remove('modal-open');
}

// Expose functions to the window object so inline HTML onclick attributes can resolve them under type="module"
window.openDetails = openDetails;
window.closeDetails = closeDetails;

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeDetails();
  }
});

// Helper function to split display titles into individual animating words
function initializeWordsPullUp() {
  const displayTitles = document.querySelectorAll('.display-title');
  displayTitles.forEach(title => {
    const text = title.textContent.trim();
    const words = text.split(/\s+/);
    title.innerHTML = words.map((word, index) => {
      const delay = index * 0.08;
      return `<span class="pull-up-word-wrapper"><span class="pull-up-word" style="transition-delay: ${delay}s">${word}</span></span>`;
    }).join(' ');
  });
}
