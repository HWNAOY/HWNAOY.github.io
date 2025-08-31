// ML Engineer Portfolio JavaScript

/*
EmailJS Setup Instructions:
1. Go to https://www.emailjs.com/ and create a free account
2. Create an email service (Gmail, Outlook, etc.)
3. Create an email template with these variables:
   - {{from_name}} - sender's name
   - {{from_email}} - sender's email  
   - {{subject}} - email subject
   - {{message}} - email message
   - {{to_email}} - your email (harshgpt320@gmail.com)
4. Get your Public Key, Service ID, and Template ID
5. Replace YOUR_PUBLIC_KEY, YOUR_SERVICE_ID, and YOUR_TEMPLATE_ID in the code below
*/

// Project data for modal
const projectData = {
  1: {
    title: "E-commerce FAQ LLM Chatbot",
    description: "Advanced e-commerce FAQ chatbot using LangChain and FAISS to answer customer queries with high accuracy and contextual understanding.",
    technologies: ["LangChain", "FAISS", "Streamlit", "Vector Embeddings", "RAG", "Python", "NLP"],
    details: "Built a sophisticated Retrieval Augmented Generation (RAG) system that combines the power of large language models with vector search capabilities. The system uses FAISS for efficient similarity search over product documentation and customer query embeddings. Implemented using LangChain framework for seamless integration of multiple AI components.",
    achievements: [
      "Demonstrated 30% potential reduction in customer support workload",
      "Implemented efficient vector similarity search using FAISS",
      "Built intuitive Streamlit web interface for easy deployment",
      "Achieved high accuracy in query understanding and response generation"
    ],
    githubUrl: "https://github.com/HWNAOY/conversation-bot"
  },
  2: {
    title: "Music Recommendation System - Kaggle Competition",
    description: "Built a sophisticated recommendation model to predict song ratings based on user listening history and track metadata for a competitive Kaggle challenge.",
    technologies: ["Python", "Pandas", "Scikit-learn", "Recommendation Systems", "Feature Engineering", "Machine Learning"],
    details: "Developed a comprehensive recommendation system handling large-scale user interaction data. The project involved extensive data preprocessing, feature engineering, and model selection to optimize for rating prediction accuracy. Implemented collaborative filtering and content-based approaches with advanced ensemble techniques.",
    achievements: [
      "Ranked 8th out of 100 participants with MSE of 0.72769",
      "Processed 700k ratings from 14k distinct customers",
      "Analyzed metadata for 10k distinct songs",
      "Implemented advanced feature engineering techniques",
      "Optimized model performance through ensemble methods"
    ],
    githubUrl: "https://github.com/HWNAOY/PRML",
    kaggleUrl: "https://www.kaggle.com/c/prml-data-contest-jan-2021"
  }
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  console.log('Initializing portfolio website...');
  setupMobileNavigation();
  setupSmoothScrolling();
  setupScrollAnimations();
  setupNavbarScroll();
  setupCounterAnimations();
  setupSkillsAnimations();
  setupProjectModals();
  setupHeroAnimations();
  // setupContactForm();
  setupHeroButtons();
  document.body.classList.add('loaded');
  console.log('Portfolio website initialized successfully');
}

// Mobile Navigation
function setupMobileNavigation() {
  const mobileMenu = document.getElementById('mobile-menu');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!mobileMenu || !navMenu) return;

  mobileMenu.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    mobileMenu.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      mobileMenu.classList.remove('active');
      navMenu.classList.remove('active');

      const targetId = this.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        const offsetTop = targetElement.offsetTop - 70;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });

  document.addEventListener('click', function(e) {
    if (!mobileMenu.contains(e.target) && !navMenu.contains(e.target)) {
      mobileMenu.classList.remove('active');
      navMenu.classList.remove('active');
    }
  });
}

// Hero Buttons Setup
function setupHeroButtons() {
  const viewWorkBtns = document.querySelectorAll('a[href="#projects"]');
  const contactBtns = document.querySelectorAll('a[href="#contact"]');

  viewWorkBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      scrollToSection('projects');
    });
  });

  contactBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      scrollToSection('contact');
    });
  });
}

function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    const offsetTop = section.offsetTop - 70;
    window.scrollTo({
      top: offsetTop,
      behavior: 'smooth'
    });
  }
}

// Smooth Scrolling
function setupSmoothScrolling() {
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach(link => {
    if (!link.classList.contains('nav-link')) {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        scrollToSection(targetId);
      });
    }
  });
}

// Scroll Animations
function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  // Add fade-in class to various elements
  const animateElements = [
    '.about-content',
    '.timeline-item',
    '.project-card',
    '.skills-category',
    '.contact-content'
  ];

  animateElements.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      el.classList.add('fade-in');
      observer.observe(el);
    });
  });
}

// Navbar Scroll Effect
function setupNavbarScroll() {
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// Counter Animations - FIXED VERSION
function setupCounterAnimations() {
  const counters = document.querySelectorAll('.stat-number');
  const observerOptions = { threshold: 0.5 };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
        entry.target.classList.add('counted');
        animateCounter(entry.target);
      }
    });
  }, observerOptions);

  counters.forEach(counter => {
    counterObserver.observe(counter);
  });
}

function animateCounter(element) {
  const target = parseInt(element.getAttribute('data-target'));
  const suffix = element.getAttribute('data-suffix') || '';

  let current = 0;
  const increment = target / 60; // 60 frames for smooth animation

  const timer = setInterval(() => {
    current += increment;

    if (current >= target) {
      current = target;
      clearInterval(timer);
    }

    element.textContent = Math.floor(current) + suffix;
  }, 16); // ~60fps
}

// Skills Progress Animation - FIXED VERSION
function setupSkillsAnimations() {
  const skillBars = document.querySelectorAll('.skill-progress');
  const observerOptions = { threshold: 0.5 };

  const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
        entry.target.classList.add('animated');
        const width = entry.target.getAttribute('data-width');

        setTimeout(() => {
          entry.target.style.width = width + '%';
        }, 200);
      }
    });
  }, observerOptions);

  skillBars.forEach(bar => {
    skillsObserver.observe(bar);
  });
}

// Project Modals - FIXED VERSION for your HTML structure
function setupProjectModals() {
  const projectCards = document.querySelectorAll('.project-card');
  const modal = document.getElementById('project-modal'); // matches your HTML id
  const closeBtn = document.getElementById('modal-close');

  console.log('Setting up project modals...');
  console.log('Found project cards:', projectCards.length);
  console.log('Found modal:', !!modal);

  if (!modal) {
    console.warn('Project modal not found with id "project-modal"');
    return;
  }

  // Setup click handlers for project cards and details buttons
  projectCards.forEach((card, index) => {
    console.log(`Setting up card ${index + 1}`);

    // Handle click on "View Details" button
    const detailsBtn = card.querySelector('.project-details-btn');
    if (detailsBtn) {
      detailsBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        console.log('Details button clicked for project', card.getAttribute('data-project'));
        const projectId = card.getAttribute('data-project');
        openProjectModal(projectId);
      });
    }

    // Handle click on entire card
    card.addEventListener('click', function(e) {
      // Don't trigger if clicking on a link
      if (e.target.tagName === 'A' || e.target.closest('a')) return;
      console.log('Card clicked for project', this.getAttribute('data-project'));
      const projectId = this.getAttribute('data-project');
      openProjectModal(projectId);
    });
  });

  // Close modal handlers
  if (closeBtn) {
    closeBtn.addEventListener('click', function() {
      console.log('Close button clicked');
      closeProjectModal();
    });
  }

  // Close on overlay click
  const overlay = modal.querySelector('.modal-overlay');
  if (overlay) {
    overlay.addEventListener('click', function() {
      console.log('Overlay clicked');
      closeProjectModal();
    });
  }

  // Close with Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      console.log('Escape key pressed');
      closeProjectModal();
    }
  });
}

function openProjectModal(projectId) {
  const modal = document.getElementById('project-modal');
  const project = projectData[projectId];

  console.log('Opening modal for project:', projectId);
  console.log('Project data:', project);

  if (!project || !modal) {
    console.warn('Modal or project data not found');
    return;
  }

  // Update modal content using the IDs that match your HTML
  const modalTitle = document.getElementById('modal-title');
  const modalDescription = document.getElementById('modal-description');
  const modalDetails = document.getElementById('modal-details');

  if (modalTitle) modalTitle.textContent = project.title;
  if (modalDescription) modalDescription.textContent = project.description;
  if (modalDetails) modalDetails.textContent = project.details;

  // Update technologies
  const techContainer = document.getElementById('modal-tech');
  if (techContainer) {
    techContainer.innerHTML = '';
    project.technologies.forEach(tech => {
      const span = document.createElement('span');
      span.className = 'tech-tag';
      span.textContent = tech;
      techContainer.appendChild(span);
    });
  }

  // Update achievements
  const achievementsContainer = document.getElementById('modal-achievements');
  if (achievementsContainer) {
    achievementsContainer.innerHTML = '<h4>Key Achievements:</h4><ul></ul>';
    const list = achievementsContainer.querySelector('ul');
    project.achievements.forEach(achievement => {
      const li = document.createElement('li');
      li.textContent = achievement;
      list.appendChild(li);
    });
  }

  // Update links
  const linksContainer = document.getElementById('modal-links');
  if (linksContainer) {
    let linksHTML = `
      <a href="${project.githubUrl}" class="btn btn--primary" target="_blank">
        <i class="fab fa-github"></i> View Code
      </a>
    `;

    if (project.kaggleUrl) {
      linksHTML += `
        <a href="${project.kaggleUrl}" class="btn btn--outline" target="_blank">
          <i class="fas fa-external-link-alt"></i> Kaggle Competition
        </a>
      `;
    }

    linksContainer.innerHTML = linksHTML;
  }

  // Show modal
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  console.log('Modal shown');
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
    console.log('Modal closed');
  }
}

// Contact Form - FIXED VERSION with Email Sending
function setupContactForm() {
  const form = document.getElementById('contact-form');

  if (!form) {
    console.warn('Contact form not found');
    return;
  }

  console.log('Setting up contact form');

  // Initialize EmailJS (you'll need to replace these with your actual IDs)
  emailjs.init('YOUR_PUBLIC_KEY'); // Replace with your EmailJS public key

  let isSubmitting = false;

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    if (isSubmitting) return;

    console.log('Form submitted');

    // Get form elements
    const submitBtn = form.querySelector('button[type="submit"]');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    const successMsg = form.querySelector('.form-success');

    // Clear previous messages and errors
    if (successMsg) {
      successMsg.classList.add('hidden');
    }

    const errorMessages = form.querySelectorAll('.error-message');
    errorMessages.forEach(error => {
      error.textContent = '';
      error.style.display = 'none';
    });

    // Reset field borders
    const formFields = form.querySelectorAll('.form-control');
    formFields.forEach(field => {
      field.style.borderColor = '';
    });

    // Get and validate form data
    const formData = new FormData(form);
    const name = formData.get('name')?.trim();
    const email = formData.get('email')?.trim();
    const subject = formData.get('subject')?.trim();
    const message = formData.get('message')?.trim();

    // Validate
    let hasErrors = false;

    if (!name) {
      showFieldError('name', 'Name is required');
      hasErrors = true;
    }

    if (!email) {
      showFieldError('email', 'Email is required');
      hasErrors = true;
    } else if (!isValidEmail(email)) {
      showFieldError('email', 'Please enter a valid email address');
      hasErrors = true;
    }

    if (!subject) {
      showFieldError('subject', 'Subject is required');
      hasErrors = true;
    }

    if (!message) {
      showFieldError('message', 'Message is required');
      hasErrors = true;
    } else if (message.length < 10) {
      showFieldError('message', 'Message must be at least 10 characters long');
      hasErrors = true;
    }

    // If there are validation errors, don't proceed
    if (hasErrors) {
      console.log('Form validation failed');
      return;
    }

    // Show loading state only after validation passes
    isSubmitting = true;
    if (submitBtn && btnText && btnLoading) {
      submitBtn.disabled = true;
      btnText.style.display = 'none';
      btnLoading.classList.remove('hidden');
    }

    // Send email using EmailJS
    const templateParams = {
      from_name: name,
      from_email: email,
      subject: subject,
      message: message,
      to_email: 'harshgpt320@gmail.com' // Your email
    };

    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
      .then(function(response) {
        console.log('Email sent successfully:', response);

        // Reset button state
        if (submitBtn && btnText && btnLoading) {
          submitBtn.disabled = false;
          btnText.style.display = 'inline';
          btnLoading.classList.add('hidden');
        }

        // Show success message
        if (successMsg) {
          successMsg.classList.remove('hidden');
        }

        // Reset form
        form.reset();

        // Hide success message after 5 seconds
        setTimeout(() => {
          if (successMsg) {
            successMsg.classList.add('hidden');
          }
        }, 5000);

        isSubmitting = false;

      }, function(error) {
        console.error('Email sending failed:', error);

        // Reset button state
        if (submitBtn && btnText && btnLoading) {
          submitBtn.disabled = false;
          btnText.style.display = 'inline';
          btnLoading.classList.add('hidden');
        }

        // Show error message
        showFieldError('message', 'Failed to send message. Please try again or contact directly at harshgpt320@gmail.com');

        isSubmitting = false;
      });
  });
}

function showFieldError(fieldName, message) {
  const field = document.getElementById(fieldName);
  const errorDiv = field?.parentNode.querySelector('.error-message');

  if (field && errorDiv) {
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    field.style.borderColor = '#ef4444';
  }
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Performance optimization
function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  }
}

// Hero Animations
function setupHeroAnimations() {
  // Role rotation animation
  const roles = [
    "Machine Learning Engineer",
    "Data Scientist", 
    "AI/ML Developer",
    "MLOps Engineer",
    "Deep Learning Specialist"
  ];
  
  const roleElement = document.getElementById('role-text');
  if (roleElement) {
    let currentRoleIndex = 0;
    
    function changeRole() {
      roleElement.style.opacity = '0';
      
      setTimeout(() => {
        currentRoleIndex = (currentRoleIndex + 1) % roles.length;
        roleElement.textContent = roles[currentRoleIndex];
        roleElement.style.opacity = '1';
      }, 300);
    }
    
    // Change role every 3 seconds
    setInterval(changeRole, 3000);
  }
  
  // Parallax effect for floating elements
  const floatingElements = document.querySelectorAll('.floating-element');
  
  function handleParallax() {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    
    floatingElements.forEach((element, index) => {
      const speed = parseFloat(element.getAttribute('data-speed') || 0.5);
      const yPos = rate * speed;
      const rotation = scrolled * 0.1 * (index + 1);
      
      element.style.transform = `translate3d(0, ${yPos}px, 0) rotate(${rotation}deg)`;
    });
  }
  
  window.addEventListener('scroll', throttle(handleParallax, 10));
}

window.addEventListener('scroll', throttle(function() {
  // Any additional scroll functionality
}, 16));
