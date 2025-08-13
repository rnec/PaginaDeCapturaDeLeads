document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('leadForm');
    const submitBtn = form.querySelector('.submit-btn');
    const btnText = submitBtn.querySelector('span');
    const btnLoader = submitBtn.querySelector('.btn-loader');
    
    // Máscara para WhatsApp
    const whatsappInput = document.getElementById('whatsapp');
    whatsappInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (value.length <= 2) {
                value = `(${value}`;
            } else if (value.length <= 6) {
                value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
            } else if (value.length <= 10) {
                value = `(${value.slice(0, 2)}) ${value.slice(2, 6)}-${value.slice(6)}`;
            } else {
                value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7, 11)}`;
            }
        }
        e.target.value = value;
    });
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Validação dos campos
        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const whatsapp = document.getElementById('whatsapp').value.trim();
        
        if (!nome || !email || !whatsapp) {
            showError('Por favor, preencha todos os campos.');
            return;
        }
        
        if (!isValidEmail(email)) {
            showError('Por favor, insira um e-mail válido.');
            return;
        }
        
        if (whatsapp.replace(/\D/g, '').length < 10) {
            showError('Por favor, insira um número de WhatsApp válido.');
            return;
        }
        
        // Mostrar loading
        setLoading(true);
        
        try {
            // Preparar dados para envio
            const leadData = {
                nome: nome,
                email: email,
                whatsapp: whatsapp,
                timestamp: new Date().toISOString(),
                source: 'https://hook.us2.make.com/wehw2pamu5k42fvhomjxt32k746iw52h'
            };
            
            console.log('Enviando dados:', leadData);
            
            // Enviar para o webhook
            const response = await fetch('https://hook.us2.make.com/wehw2pamu5k42fvhomjxt32k746iw52h', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                mode: 'cors',
                body: JSON.stringify(leadData)
            });
            
            console.log('Resposta do webhook:', response.status, response.statusText);
            
            if (response.ok) {
                // Sucesso
                console.log('Dados enviados com sucesso!');
                showSuccessModal();
                form.reset();
            } else {
                const errorText = await response.text();
                console.error('Erro HTTP:', response.status, errorText);
                throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
            }
            
        } catch (error) {
            console.error('Erro ao enviar dados:', error);
            showError(`Erro ao enviar dados: ${error.message}`);
        } finally {
            setLoading(false);
        }
    });
    
    function setLoading(loading) {
        if (loading) {
            btnText.style.display = 'none';
            btnLoader.style.display = 'flex';
            submitBtn.disabled = true;
        } else {
            btnText.style.display = 'inline';
            btnLoader.style.display = 'none';
            submitBtn.disabled = false;
        }
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function showError(message) {
        // Remover mensagens de erro anteriores
        const existingError = document.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // Criar nova mensagem de erro
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.cssText = `
            background: rgba(239, 68, 68, 0.1);
            border: 1px solid rgba(239, 68, 68, 0.3);
            color: #fca5a5;
            padding: 12px 16px;
            border-radius: 8px;
            margin-top: 15px;
            text-align: center;
            font-size: 0.9rem;
        `;
        errorDiv.textContent = message;
        
        form.appendChild(errorDiv);
        
        // Remover mensagem após 5 segundos
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.remove();
            }
        }, 5000);
    }
    
    function showSuccessModal() {
        const modal = document.getElementById('successModal');
        modal.style.display = 'block';
        
        // Abrir link de download em nova aba
        const downloadLink = 'https://drive.google.com/uc?export=download&id=1ZvKsqCHtwUqO_zhRyZkEzGbTSTG3-tXi';
        window.open(downloadLink, '_blank');
        
        // Fechar modal ao clicar fora dele
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    }
    
    window.closeModal = function() {
        const modal = document.getElementById('successModal');
        modal.style.display = 'none';
    };
    
    // Fechar modal com ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
    
    // Animações de entrada
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar elementos para animação
    const animatedElements = document.querySelectorAll('.brand-image, .form-container');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });
    
    // Adicionar efeito de hover nos campos
    const formInputs = document.querySelectorAll('.form-group input');
    formInputs.forEach(input => {
        input.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
        });
        
        input.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});