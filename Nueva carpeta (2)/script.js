document.addEventListener('DOMContentLoaded', () => {
    
    // --- ELEMENTOS GLOBALMENTE REQUERIDOS EN EL DOM ---
    const overlay = document.getElementById('preloader-overlay');
    const loaderContainer = document.getElementById('loader-container');
    const carContainer = document.getElementById('car-animation-container');
    const errorContainer = document.getElementById('error-diagnose-container');
    const percentageText = document.getElementById('loading-percentage');
    const aiText = document.getElementById('ai-diagnose-text');
    const btnRetry = document.getElementById('btn-retry');

    let count = 0;
    let loadingCounter = null;
    let isSystemHalted = false;

    // --- LÓGICA 1: MOTOR DE DIAGNÓSTICO INTELIGENTE ---
    const AIDiagnoseEngine = {
        runAnalysis: async function() {
            let logs = [];
            
            if (!navigator.onLine) {
                logs.push("DETECTADO: Pérdida total de enlace de red (Offline).");
                logs.push("CAUSA: Cable de red desconectado o Wi-Fi sin acceso.");
                logs.push("ACCIÓN: Esperando reconexión automática del módem...");
                this.renderText(logs.join("\n"));
                return "offline";
            }

            if (navigator.getBattery) {
                try {
                    const battery = await navigator.getBattery();
                    if (battery.charging === false && battery.level < 0.15) {
                        logs.push("ADVERTENCIA: Nivel de energía críticamente bajo (" + Math.round(battery.level * 100) + "%).");
                        logs.push("SÍNTOMA: El dispositivo podría congelar los hilos de renderizado.");
                    }
                } catch(e) {}
            }

            if (count > 0 && count < 100) {
                logs.push("ERROR INTERNO: Retraso inusual en la carga de recursos.");
                logs.push("CAUSA: Latencia alta o bloqueo en la descarga de scripts.");
                logs.push("ACCIÓN: Se recomienda forzar la recarga de caché.");
            } else {
                logs.push("FALLO INDETERMINADO: Interrupción en la inicialización de módulos.");
                logs.push("ACCIÓN: Presiona 'Cargar de nuevo' para reiniciar los sockets.");
            }

            this.renderText(logs.join("\n"));
            return "unknown_error";
        },
        
        renderText: function(text) {
            if (aiText) aiText.innerText = text;
        }
    };

    // --- LÓGICA 2: MANEJO DEL PRELOADER Y ANIMACIÓN DEL CARRO ---
    function startLoadingSequence() {
        if (!overlay || !loaderContainer) return;
        
        errorContainer.classList.add('hidden');
        loaderContainer.style.display = 'block';
        loaderContainer.style.opacity = '1';
        isSystemHalted = false;

        if (!navigator.onLine) {
            triggerSystemHalt();
            return;
        }

        loadingCounter = setInterval(() => {
            if (isSystemHalted) return;

            count += Math.floor(Math.random() * 4) + 1;
            
            if (count >= 100) {
                count = 100;
                clearInterval(loadingCounter);
                
                loaderContainer.style.opacity = '0';
                setTimeout(() => {
                    loaderContainer.style.display = 'none';
                    if (carContainer) carContainer.classList.remove('hidden');
                    
                    setTimeout(() => {
                        overlay.classList.add('fade-out');
                    }, 2500);
                }, 400);
            }
            
            if (percentageText) percentageText.innerText = `${count}%`;
        }, 40);
    }

    function triggerSystemHalt() {
        isSystemHalted = true;
        clearInterval(loadingCounter);
        
        if (loaderContainer) loaderContainer.style.opacity = '0';
        setTimeout(() => {
            if (loaderContainer) loaderContainer.style.display = 'none';
            if (carContainer) carContainer.classList.add('hidden');
            if (errorContainer) {
                errorContainer.classList.remove('hidden');
                AIDiagnoseEngine.runAnalysis();
            }
        }, 400);
    }

    // Escuchadores de red en tiempo real
    window.addEventListener('online', () => {
        if (isSystemHalted) {
            if (aiText) aiText.innerText = "🔄 RED DETECTADA DE NUEVO.\nReiniciando secuencias de carga automáticamente...";
            setTimeout(() => {
                startLoadingSequence();
            }, 1500);
        }
    });

    window.addEventListener('offline', () => {
        if (overlay && !overlay.classList.contains('fade-out')) {
            triggerSystemHalt();
        }
    });

    // Timeout de contingencia (8 segundos)
    setTimeout(() => {
        if (count < 100 && !isSystemHalted) {
            triggerSystemHalt();
        }
    }, 8000);

    if (btnRetry) {
        btnRetry.addEventListener('click', () => {
            if (navigator.onLine) {
                startLoadingSequence();
            } else {
                AIDiagnoseEngine.runAnalysis();
                if (aiText) aiText.innerText += "\n\n⚠️ Imposible reintentar: Sigues sin conexión a internet.";
            }
        });
    }

    // Bloque Try-Catch de seguridad absoluta para la secuencia de carga
    try {
        startLoadingSequence();
    } catch (err) {
        console.error("Error en preloader, desactivando pantalla negra de emergencia:", err);
        if (overlay) overlay.classList.add('fade-out');
    }


    // --- LÓGICA 3: PESTAÑAS DE LA GALERÍA (TABS) ---
    try {
        const tabButtons = document.querySelectorAll('.tab-btn');
        const galleryGrids = document.querySelectorAll('.gallery-grid');

        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                tabButtons.forEach(btn => btn.classList.remove('active'));
                galleryGrids.forEach(grid => grid.classList.remove('active'));

                button.classList.add('active');
                const targetId = button.getAttribute('data-target');
                const targetGrid = document.getElementById(targetId);
                if (targetGrid) targetGrid.classList.add('active');
            });
        });
    } catch (err) { console.error("Error en Galería Tabs:", err); }


    // --- LÓGICA 4: SELECCIÓN DE ENLACES ACTIVOS POR SCROLL ---
    try {
        const sections = document.querySelectorAll('section, header');
        const navLinks = document.querySelectorAll('.nav-links a');

        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (window.pageYOffset >= (sectionTop - 150)) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(a => {
                a.classList.remove('active');
                if (current && a.getAttribute('href').includes(current)) {
                    a.classList.add('active');
                }
            });
        });
    } catch (err) { console.error("Error en Scroll spy:", err); }


    // --- LÓGICA 5: FORMULARIO DIRECTO A LA APP NATIVA DE WHATSAPP ---
    try {
        const form = document.getElementById('whatsappForm');
        if (form) {
            form.addEventListener('submit', (event) => {
                event.preventDefault();

                // Tu número configurado con código de país (52 para México)
                const tuNumeroTelefono = "525533428051"; 

                // Extracción exacta de los campos del formulario
                const nombre = document.getElementById('nombre').value.trim();
                const email = document.getElementById('email').value.trim();
                const telefono = document.getElementById('telefono').value.trim();
                const motivo = document.getElementById('motivo').value;
                const mensaje = document.getElementById('mensaje').value.trim();

                // Formato brutal y limpio para la notificación de WhatsApp
                const mensajeWhatsApp = 
`⚡ *NUEVO CONTACTO DESDE LA WEB* ⚡

👤 *Nombre:* ${nombre}
📧 *Correo:* ${email}
📱 *Teléfono:* ${telefono}
💼 *Motivo:* ${motivo}

📝 *Mensaje:*
${mensaje}`;

                const mensajeCodificado = encodeURIComponent(mensajeWhatsApp);
                
                // Abre directamente la aplicación nativa en el dispositivo sin pasar por la web de espera
                window.location.href = `whatsapp://send?phone=${tuNumeroTelefono}&text=${mensajeCodificado}`;
            });
        }
    } catch (err) { console.error("Error en Formulario de WhatsApp:", err); }


    // --- LÓGICA 6: CHATBOT CON CLASIFICADOR DE EXPRESIONES (IA LOCAL) ---
    try {
        const chatWidget = document.getElementById('ai-chat-widget');
        const chatTrigger = document.getElementById('chat-trigger-btn');
        const closeChat = document.getElementById('close-chat-btn');
        const chatForm = document.getElementById('chat-input-area');
        const chatInput = document.getElementById('chat-message-input');
        const chatBody = document.getElementById('chat-body');

        if (chatTrigger && chatWidget && closeChat && chatForm) {
            chatTrigger.addEventListener('click', () => {
                chatWidget.classList.remove('chat-collapsed');
                chatTrigger.classList.add('chat-trigger-hide');
            });

            closeChat.addEventListener('click', () => {
                chatWidget.classList.add('chat-collapsed');
                chatTrigger.classList.remove('chat-trigger-hide');
            });

            chatForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const userText = chatInput.value.trim();
                if (!userText) return;

                appendMessage(userText, 'user-message');
                chatInput.value = '';

                const typingIndicator = appendTypingIndicator();
                chatBody.scrollTop = chatBody.scrollHeight;

                setTimeout(() => {
                    typingIndicator.remove();
                    const responseText = processAIResponse(userText);
                    appendMessage(responseText, 'bot-message');
                    chatBody.scrollTop = chatBody.scrollHeight;
                }, 1200);
            });
        }

        function appendMessage(text, className) {
            if (!chatBody) return;
            const msgDiv = document.createElement('div');
            msgDiv.className = `message ${className}`;
            msgDiv.innerText = text;
            chatBody.appendChild(msgDiv);
        }

        function appendTypingIndicator() {
            const indicatorDiv = document.createElement('div');
            indicatorDiv.className = 'message bot-message typing-dots';
            indicatorDiv.innerHTML = '<span></span><span></span><span></span>';
            if (chatBody) chatBody.appendChild(indicatorDiv);
            return indicatorDiv;
        }

        function processAIResponse(input) {
            const text = input.toLowerCase();

            const patronesBromas = /(jaja|jaje|jiji|xd|chiste|broma|cuéntame uno|eres real|skibidi|bot|tonto|pendejo|wey|apurate|estupido|guapo|casate)/i;
            if (patronesBromas.test(text)) {
                const respuestasBromas = [
                    "¡Jaja, muy buena! Pero mi sistema corre con la precisión de un motor V8 bien sincronizado. Las bromas no queman grasa en el gym ni compilan código limpio, ¡así que a darle duro!",
                    "Detectando alta frecuencia de humor en tu mensaje... 🤖 Archivo cargado correctamente. Me caes bien, pero si necesitas reparar un coche o maquetar un frontend en serio, soy tu IA.",
                    "Menos 'XD' y más repeticiones al fallo en el gimnasio. La disciplina no es un chiste, amigo. ¿En qué te puedo ayudar formalmente hoy?",
                    "Mi algoritmo detecta que vienes con ganas de pasar el rato. ¡Eso es excelente! Pero recuerda: optimizar un código o ajustar una transmisión requiere enfoque de cirujano. ¿Hablamos de negocios?"
                ];
                return respuestasBromas[Math.floor(Math.random() * respuestasBromas.length)];
            }

            const patronesMecanica = /(motor|carro|auto|freno|mecanico|taller|falla|ruido|aceite|bujia|reparacion)/i;
            if (patronesMecanica.test(text)) {
                return "🔧 Diagnóstico Automotriz Activado: Para fallos de motor, frenos o afinaciones de alta precisión, estás en el lugar correcto. Puedes usar el formulario de contacto de la web para enviarme los detalles directo a mi WhatsApp y agendar tu revisión.";
            }

            const patronesCodigo = /(web|pagina|codigo|html|css|javascript|desarrollador|programar|sitio|frontend)/i;
            if (patronesCodigo.test(text)) {
                return "💻 Módulo Developer Inicializado: Diseño y programo arquitecturas web a medida, optimizadas para móviles y con layouts modernos de alto impacto (como este sitio). Escríbeme detallando tu idea en la sección de Contacto para cotizar tu proyecto.";
            }

        

            const patronesSaludos = /(hola|buenas|buenos dias|buenas tardes|saludos|hey|hello)/i;
            if (patronesSaludos.test(text)) {
                return "¡Hola! Qué gusto saludarte. ¿En qué módulo nos enfocamos hoy? ¿🔧 Mecánica, 💻 Programación?";
            }

            return "Entendido. Procesando tu solicitud... Para darte una respuesta milimétrica y precisa sobre ese tema, te sugiero llenar el formulario de contacto de la página. Me llegará una notificación estructurada a mi WhatsApp y te atenderé de inmediato.";
        }
    } catch (err) { console.error("Error en Chatbot Inteligente:", err); }

});