        // ===== PARTÍCULAS =====
        function createParticles() {
            const container = document.getElementById('particles');
            for (let i = 0; i < 30; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 5 + 's';
                particle.style.animationDuration = (Math.random() * 10 + 5) + 's';
                container.appendChild(particle);
            }
        }

        // ===== MENU MOBILE =====
        function toggleMobileMenu() {
            const btn = document.querySelector('.mobile-menu-btn');
            const menu = document.getElementById('mobileMenu');
            btn.classList.toggle('active');
            menu.classList.toggle('active');
        }

        function closeMobileMenu() {
            const btn = document.querySelector('.mobile-menu-btn');
            const menu = document.getElementById('mobileMenu');
            btn.classList.remove('active');
            menu.classList.remove('active');
        }

        // ===== TEMA =====
        function setTheme(theme) {
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem('theme', theme);
            
            document.querySelectorAll('.color-option').forEach(btn => {
                btn.classList.remove('active');
            });
            event.target.classList.add('active');
            
            showToast(`✨ Tema ${theme} ativado!`);
        }

        function randomTheme() {
            const themes = ['light', 'dark', 'ocean', 'forest', 'sunset'];
            const random = themes[Math.floor(Math.random() * themes.length)];
            document.documentElement.setAttribute('data-theme', random);
            localStorage.setItem('theme', random);
            showToast(`🎲 Tema aleatório: ${random}!`);
        }

        // ===== TOAST =====
        function showToast(message) {
            const toast = document.getElementById('toast');
            const toastMessage = document.getElementById('toastMessage');
            toastMessage.textContent = message;
            toast.style.display = 'flex';
            
            setTimeout(() => {
                toast.style.display = 'none';
            }, 3000);
        }

        // ===== DOWNLOAD CV =====
        // function downloadCV() {
        //     const link = document.createElement('a');
        //     link.href = '#'; // Coloca o link do teu CV
        //     link.download = 'Silverio_Oliveira_CV.pdf';
        //     link.click();
        //     showToast('📄 CV descarregado!');
        // }



        function downloadCV() {
            // Se o CV está na pasta "cv"
            const link = document.createElement('a');
            link.href = 'Oliveira.pdf'; // Caminho relativo
            link.download = 'Silverio_Oliveira_Oliveira.pdf';
            link.click();
            showToast('📄 CV descarregado!');
        }



        // ===== FORMULÁRIO =====
        // function sendMessage(event) {
        //     event.preventDefault();
            
        //     const btn = event.target.querySelector('button');
        //     const originalText = btn.innerHTML;
        //     btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            
        //     setTimeout(() => {
        //         btn.innerHTML = originalText;
        //         event.target.reset();
        //         showToast('📧 Mensagem enviada! Entrarei em contacto.');
        //     }, 2000);
        // }




        // FUNÇÃO MAIS SIMPLES POSSÍVEL
        // function sendMessage(event) {
        //     event.preventDefault();
            
        //     const form = event.target;
        //     const btn = form.querySelector('button');
        //     const originalText = btn.innerHTML;
            
        //     // Mostra "enviando"
        //     btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            
        //     // Pega os dados do formulário
        //     const formData = new FormData(form);
            
        //     // Envia para o Formspree (MUDA AQUI!)
        //     fetch('https://formspree.io/f/xdawanad', { // ← COLOCA O LINK QUE COPIASTE
        //         method: 'POST',
        //         body: formData,
        //         headers: {
        //             'Accept': 'application/json'
        //         }
        //     })
        //     .then(response => {
        //         if (response.ok) {
        //             // Deu certo
        //             btn.innerHTML = originalText;
        //             form.reset();
        //             alert('✅ Mensagem enviada! Obrigado pelo contacto.');
        //         } else {
        //             // Deu erro
        //             throw new Error('Erro');
        //         }
        //     })
        //     .catch(error => {
        //         // Erro
        //         btn.innerHTML = originalText;
        //         alert('❌ Erro ao enviar. Podes ligar: 845377138');
        //     });
        // }




        // ===== FUNÇÃO DE ENVIO SIMPLES =====
function sendMessage(event) {
    event.preventDefault();
    
    const form = event.target;
    const btn = form.querySelector('button');
    const originalText = btn.innerHTML;
    
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    
    const formData = new FormData(form);
    
    // 🔴🔴🔴 ALTERA AQUI 🔴🔴🔴
    // Coloca o link que copiaste do Formspree
    fetch('https://formspree.io/f/xdawanad', {
        method: 'POST',
        body: formData,
        headers: {
            'Accept': 'application/json'
        }
    })
    .then(response => {
        if (response.ok) {
            // Deu certo
            btn.innerHTML = originalText;
            form.reset();
            showToast('✅ Mensagem enviada! Obrigado pelo contacto.');
        } else {
            // Deu erro
            throw new Error('Erro no envio');
        }
    })
    .catch(error => {
        // Erro de rede
        console.error('Erro:', error);
        btn.innerHTML = originalText;
        showToast('❌ Erro. Podes ligar: 845377138');
    });
}




        // ===== SCROLL =====
        window.addEventListener('scroll', () => {
            const header = document.getElementById('header');
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // ===== SCROLL SUAVE =====
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                    closeMobileMenu();
                }
            });
        });

        // ===== INICIALIZAR =====
        document.addEventListener('DOMContentLoaded', () => {
            createParticles();
            
            // Tema salvo
            const savedTheme = localStorage.getItem('theme') || 'light';
            document.documentElement.setAttribute('data-theme', savedTheme);
        });

        // ===== FECHAR MENU AO CLICAR FORA =====
        document.addEventListener('click', function(event) {
            const menu = document.getElementById('mobileMenu');
            const btn = document.querySelector('.mobile-menu-btn');
            
            if (!menu.contains(event.target) && !btn.contains(event.target) && menu.classList.contains('active')) {
                closeMobileMenu();
            }
        });