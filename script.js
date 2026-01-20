document.addEventListener('DOMContentLoaded', () => {
    
    const hamburger = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    
    const searchBtn = document.getElementById('searchBtn');
    const jobInput = document.getElementById('jobInput');
    const locationInput = document.getElementById('locationInput');

    searchBtn.addEventListener('click', () => {
        const jobVal = jobInput.value;
        const locVal = locationInput.value;
        
        if(!jobVal && !locVal) {
            alert('Please enter a job title or select a location!');
        } else {
            alert(`Searching for "${jobVal || 'Any Job'}" in "${locVal || 'Global'}"...`);
        }
    });

    const subscribeBtn = document.getElementById('subscribeBtn');
    const newsEmail = document.getElementById('newsEmail');

    subscribeBtn.addEventListener('click', () => {
        const email = newsEmail.value;
        if(email.includes('@') && email.includes('.')) {
            alert(`Thanks for subscribing with: ${email}`);
            newsEmail.value = ''; 
        } else {
            alert('Please enter a valid email address.');
        }
    });

    const applyBtns = document.querySelectorAll('.apply-btn');
    applyBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.company-card-box');
            const compName = card.querySelector('.comp-title').innerText;
            alert(`Application started for ${compName}`);
        });
    });


    const track = document.getElementById('sliderTrack');
    const dots = document.querySelectorAll('.dot');
    
    let currentIndex = 0;
    const slideInterval = 3000; 
    
    const slideItems = document.querySelectorAll('.slide-item');
    const totalItems = slideItems.length;

    function updateSlider() {
        const width = window.innerWidth;
        let itemsPerView = 3; 

        if (width <= 768) {
            itemsPerView = 1;
        } else if (width <= 992) {
            itemsPerView = 2;
        }

        const movePercentage = 100 / itemsPerView;

        const maxIndex = totalItems - itemsPerView;

        if (currentIndex > maxIndex) {
            currentIndex = 0; 
        }

        track.style.transform = `translateX(-${currentIndex * movePercentage}%)`;

        dots.forEach((dot, index) => {
            if(index === currentIndex % dots.length) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });

        currentIndex++;
    }

    let sliderTimer = setInterval(updateSlider, slideInterval);
    track.addEventListener('mouseenter', () => clearInterval(sliderTimer));
    track.addEventListener('mouseleave', () => sliderTimer = setInterval(updateSlider, slideInterval));

    window.addEventListener('resize', () => {
        track.style.transform = 'translateX(0)';
        currentIndex = 0;
    });

    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.onerror = function() {
            this.src = 'https://placehold.co/400?text=Image+Not+Found';
        };
    });
});

/* ---- Job-list-script ---- */

document.addEventListener('DOMContentLoaded', () => {
    

    const findJobBtn = document.getElementById('findJobBtn');
    const searchCategory = document.getElementById('searchCategory');
    const searchType = document.getElementById('searchType');

    if(findJobBtn) {
        findJobBtn.addEventListener('click', () => {
            const cat = searchCategory.options[searchCategory.selectedIndex].text;
            const type = searchType.options[searchType.selectedIndex].text;
            alert(`Searching for jobs in: ${cat} (${type})`);
        });
    }

    const pageButtons = document.querySelectorAll('.page-number');
    
    pageButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            pageButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            document.querySelector('.job-list-section').scrollIntoView({ behavior: 'smooth' });
        });
    });

    const subscribeBtn = document.getElementById('subscribeBtn');
    const newsEmail = document.getElementById('newsEmail');

    if(subscribeBtn) {
        subscribeBtn.addEventListener('click', () => {
            const email = newsEmail.value;
            if(email.includes('@')) {
                alert(`Subscribed successfully with: ${email}`);
                newsEmail.value = '';
            } else {
                alert('Please enter a valid email.');
            }
        });
    }
    
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.onerror = function() {
            this.src = 'https://placehold.co/400?text=Image+Not+Found';
        };
    });
});

/* ---- Contact-script ---- */

document.addEventListener('DOMContentLoaded', () => {
    

    const subscribeBtn = document.getElementById('subscribeBtn'); 
    const footerBtn = document.querySelector('.footer-arrow-btn');

    if(footerBtn) {
        footerBtn.addEventListener('click', () => {
            const input = document.getElementById('footerEmail');
            if(input.value) alert('Thanks for subscribing: ' + input.value);
        });
    }

    const sendMsgBtn = document.getElementById('sendMessageBtn');
    
    if(sendMsgBtn) {
        sendMsgBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            const first = document.getElementById('firstName').value;
            const last = document.getElementById('lastName').value;
            const email = document.getElementById('contactEmail').value;
            const msg = document.getElementById('contactMessage').value;

            if(!first || !last || !email || !msg) {
                alert('Please fill in all fields.');
                return;
            }

            if(!email.includes('@')) {
                alert('Please enter a valid email address.');
                return;
            }

            alert(`Message Sent!\n\nName: ${first} ${last}\nEmail: ${email}\nMessage: ${msg}`);
            
            document.getElementById('firstName').value = '';
            document.getElementById('lastName').value = '';
            document.getElementById('contactEmail').value = '';
            document.getElementById('contactMessage').value = '';
        });
    }

    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.onerror = function() {
            this.src = 'https://placehold.co/400?text=Image+Not+Found';
        };
    });
});

/* -- Apply -- */

document.addEventListener('DOMContentLoaded', () => {
    
    const fileInput = document.getElementById('resumeUpload');
    const fileNameDisplay = document.getElementById('fileName');

    if(fileInput) {
        fileInput.addEventListener('change', function() {
            if(this.files && this.files.length > 0) {
                fileNameDisplay.textContent = this.files[0].name;
                fileNameDisplay.style.color = 'white';
            } else {
                fileNameDisplay.textContent = 'No file chosen';
                fileNameDisplay.style.color = '#a0a0a0';
            }
        });
    }

    const appForm = document.getElementById('applicationForm');
    
    if(appForm) {
        appForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Your application has been submitted successfully!');
            this.reset();
            if(fileNameDisplay) {
                fileNameDisplay.textContent = 'No file chosen';
                fileNameDisplay.style.color = '#a0a0a0';
            }
        });
    }

    const footerBtn = document.querySelector('.footer-arrow-btn');
    if(footerBtn) {
        footerBtn.addEventListener('click', () => {
            const input = document.getElementById('footerEmail');
            if(input.value) alert('Thanks for subscribing: ' + input.value);
        });
    }

    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.onerror = function() {
            this.src = 'https://placehold.co/400?text=Image+Not+Found';
        };
    });
});
