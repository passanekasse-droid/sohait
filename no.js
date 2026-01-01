 // Création des étoiles scintillantes
    for (let i = 0; i < 50; i++) {
      const star = document.createElement('div');
      star.classList.add('star');
      star.style.left = Math.random() * 100 + 'vw';
      star.style.top = Math.random() * 100 + 'vh';
      star.style.animationDelay = Math.random() * 2 + 's';
      star.style.animationDuration = (Math.random() * 2 + 1) + 's';
      document.body.appendChild(star);
    }

    // Création de particules flottantes
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      particle.style.left = Math.random() * 100 + 'vw';
      particle.style.animationDelay = Math.random() * 15 + 's';
      particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
      document.body.appendChild(particle);
    }

    // Création des confettis améliorés
    const colors = ['#ffd700', '#ff8c00', '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ff9ff3'];

    for (let i = 0; i < 150; i++) {
      const confetti = document.createElement('div');
      confetti.classList.add('confetti');
      
      confetti.style.left = Math.random() * 100 + 'vw';
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.animationDuration = (Math.random() * 4 + 3) + 's';
      confetti.style.animationDelay = Math.random() * 5 + 's';
      
      const size = Math.random() * 10 + 8;
      confetti.style.width = size + 'px';
      confetti.style.height = size + 'px';
      
      if (Math.random() > 0.7) {
        confetti.style.borderRadius = '50%';
      } else if (Math.random() > 0.5) {
        confetti.style.borderRadius = '0';
      } else {
        confetti.style.clipPath = 'polygon(50% 0%, 0% 100%, 100% 100%)';
      }
      
      confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
      document.body.appendChild(confetti);
    }

    // Effet de feu d'artifice au clic avec son
    document.getElementById('fireworksBtn').addEventListener('click', function() {
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = '';
      }, 200);
      
      // Création d'explosions de confettis
      for (let i = 0; i < 40; i++) {
        setTimeout(() => {
          createFireworkBurst();
        }, i * 80);
      }
    });

    function createFireworkBurst() {
      const centerX = Math.random() * 80 + 10;
      const centerY = Math.random() * 60 + 20;
      
      for (let i = 0; i < 25; i++) {
        const particle = document.createElement('div');
        particle.classList.add('confetti');
        
        particle.style.left = centerX + 'vw';
        particle.style.top = centerY + 'vh';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 35 + 25;
        
        const keyframes = [
          { 
            transform: `translate(0, 0) scale(1) rotate(0deg)`, 
            opacity: 1 
          },
          { 
            transform: `translate(${Math.cos(angle) * distance}vh, ${Math.sin(angle) * distance}vh) scale(0.3) rotate(${Math.random() * 720}deg)`, 
            opacity: 0 
          }
        ];
        
        particle.animate(keyframes, {
          duration: 1400,
          iterations: 1,
          fill: 'forwards',
          easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        const size = Math.random() * 12 + 6;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        if (Math.random() > 0.5) {
          particle.style.borderRadius = '50%';
        }
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
          if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
          }
        }, 1400);
      }
    }

    // Effet de parallaxe au mouvement de la souris
    document.addEventListener('mousemove', (e) => {
      const card = document.querySelector('.card');
      const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
      const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
      card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    });

    document.querySelector('.card').addEventListener('mouseleave', function() {
      this.style.transform = 'rotateY(0deg) rotateX(0deg)';
      this.style.transition = 'transform 0.5s ease';
    });

    document.querySelector('.card').addEventListener('mouseenter', function() {
      this.style.transition = 'none';
    });

    // Animation des badges au clic
    document.querySelectorAll('.wish').forEach(wish => {
      wish.addEventListener('click', function() {
        const icon = this.querySelector('i');
        icon.style.animation = 'none';
        setTimeout(() => {
          icon.style.animation = 'float 0.5s ease-in-out';
        }, 10);
      });
    });