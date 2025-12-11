// Menú responsive
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });
    
    // Cerrar menú al hacer clic en un enlace
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
    
    // Smooth scroll para enlaces de navegación
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Simulador educativo
    const buscarOpcionesBtn = document.getElementById('buscarOpciones');
    const resultadoSimulador = document.getElementById('resultadoSimulador');
    
    if (buscarOpcionesBtn) {
        buscarOpcionesBtn.addEventListener('click', function() {
            const situacionEconomica = document.getElementById('situacionEconomica').value;
            const areaInteres = document.getElementById('areaInteres').value;
            const tiempoDisponible = document.getElementById('tiempoDisponible').value;
            
            if (!situacionEconomica || !areaInteres || !tiempoDisponible) {
                resultadoSimulador.innerHTML = '<p class="error"><i class="fas fa-exclamation-triangle"></i> Por favor, completa todas las preguntas para obtener recomendaciones.</p>';
                return;
            }
            
            // Base de datos simulada de opciones educativas
            const opcionesEducativas = {
                "tecnologia": {
                    "baja": {
                        "corto": {
                            titulo: "Generation Colombia - Desarrollo Web",
                            descripcion: "Programa gratuito de 4 meses que te prepara para trabajar como desarrollador web. Incluye habilidades técnicas y socioemocionales.",
                            requisitos: "Mayor de 18 años, dedicación de tiempo completo, motivación para aprender.",
                            enlace: "https://colombia.generation.org"
                        },
                        "medio": {
                            titulo: "Tecnólogo en Análisis y Desarrollo de Sistemas de Información - SENA",
                            descripcion: "Programa técnico gratuito de 2 años con alta empleabilidad. Modalidad virtual o presencial.",
                            requisitos: "Bachiller, prueba de ingreso SENA.",
                            enlace: "https://www.sena.edu.co"
                        },
                        "largo": {
                            titulo: "Ingeniería de Sistemas - Universidad Nacional (pública)",
                            descripcion: "Carrera profesional de 5 años. Requiere buen puntaje en pruebas Saber 11 y dedicación de tiempo completo.",
                            requisitos: "Puntaje alto en Saber 11, dedicación exclusiva.",
                            enlace: "https://www.unal.edu.co"
                        }
                    },
                    "media": {
                        "corto": {
                            titulo: "Bootcamp de Programación - Make It Real",
                            descripcion: "Programa intensivo de 3 meses para convertirte en desarrollador full-stack.",
                            requisitos: "Conocimientos básicos de programación, compromiso de tiempo completo.",
                            enlace: "https://makeitreal.camp"
                        },
                        "medio": {
                            titulo: "Tecnología en Desarrollo de Software - Politécnico Grancolombiano",
                            descripcion: "Programa de 2 años con posibilidad de financiación y horarios flexibles.",
                            requisitos: "Bachiller, prueba de ingreso.",
                            enlace: "https://www.poli.edu.co"
                        }
                    }
                },
                "administracion": {
                    "baja": {
                        "corto": {
                            titulo: "Generation Colombia - Soporte IT",
                            descripcion: "Programa gratuito de 3 meses para trabajar en soporte técnico y servicio al cliente IT.",
                            requisitos: "Mayor de 18 años, habilidades básicas de computación.",
                            enlace: "https://colombia.generation.org"
                        },
                        "medio": {
                            titulo: "Técnico en Asistencia Administrativa - SENA",
                            descripcion: "Programa gratuito de 18 meses con alta demanda laboral en todas las industrias.",
                            requisitos: "Bachiller, prueba de ingreso SENA.",
                            enlace: "https://www.sena.edu.co"
                        }
                    }
                }
            };
            
            // Seleccionar recomendación basada en respuestas
            let recomendacion = null;
            
            if (opcionesEducativas[areaInteres] && 
                opcionesEducativas[areaInteres][situacionEconomica] && 
                opcionesEducativas[areaInteres][situacionEconomica][tiempoDisponible]) {
                recomendacion = opcionesEducativas[areaInteres][situacionEconomica][tiempoDisponible];
            } else {
                // Recomendación genérica si no hay coincidencia exacta
                recomendacion = {
                    titulo: "Generation Colombia - Varios programas",
                    descripcion: "Generation ofrece múltiples programas gratuitos en diferentes áreas. Te recomendamos explorar sus opciones según tu perfil.",
                    requisitos: "Mayor de 18 años, motivación para aprender y cambiar tu futuro.",
                    enlace: "https://colombia.generation.org"
                };
            }
            
            resultadoSimulador.innerHTML = `
                <h4><i class="fas fa-graduation-cap"></i> Recomendación para ti:</h4>
                <div class="recomendacion-detalle">
                    <h5>${recomendacion.titulo}</h5>
                    <p><strong>Descripción:</strong> ${recomendacion.descripcion}</p>
                    <p><strong>Requisitos principales:</strong> ${recomendacion.requisitos}</p>
                    <p><strong>Perfecto para ti porque:</strong> Se ajusta a tu situación económica (${situacionEconomica === 'baja' ? 'bajos recursos' : 'recursos limitados'}), tu interés en ${areaInteres === 'tecnologia' ? 'tecnología' : 'administración'} y el tiempo disponible (${tiempoDisponible === 'corto' ? 'programa corto' : tiempoDisponible === 'medio' ? '1-2 años' : '4-5 años'}).</p>
                    <a href="${recomendacion.enlace}" target="_blank" class="btn-secondary">
                        <i class="fas fa-external-link-alt"></i> Ver más información
                    </a>
                </div>
                <div class="recomendacion-extra">
                    <p><i class="fas fa-lightbulb"></i> <strong>Consejo:</strong> También te recomendamos explorar:</p>
                    <ul>
                        <li>Programas del SENA en tu área de interés</li>
                        <li>Becas de Generación E del gobierno colombiano</li>
                        <li>Cursos gratuitos en plataformas como Coursera y edX</li>
                    </ul>
                </div>
            `;
            
            // Añadir estilos para los resultados
            const style = document.createElement('style');
            style.textContent = `
                .recomendacion-detalle {
                    background-color: #f8f9fa;
                    padding: 20px;
                    border-radius: 10px;
                    margin: 20px 0;
                    border-left: 4px solid #2a9d8f;
                }
                .recomendacion-detalle h5 {
                    color: #1a365d;
                    font-size: 1.3rem;
                    margin-bottom: 15px;
                }
                .recomendacion-detalle p {
                    margin-bottom: 10px;
                }
                .recomendacion-extra {
                    background-color: #e7f5ff;
                    padding: 15px;
                    border-radius: 10px;
                    margin-top: 20px;
                }
                .recomendacion-extra ul {
                    margin-top: 10px;
                    padding-left: 20px;
                }
                .recomendacion-extra li {
                    margin-bottom: 8px;
                }
                .error {
                    color: #dc3545;
                    padding: 15px;
                    background-color: #f8d7da;
                    border-radius: 5px;
                }
            `;
            document.head.appendChild(style);
        });
    }
    
    // Formulario de registro
    const registroForm = document.getElementById('registroForm');
    const mensajeExito = document.getElementById('mensajeExito');
    
    if (registroForm) {
        registroForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nombre = document.getElementById('nombre').value;
            const localidad = document.getElementById('localidad').value;
            const situacionActual = document.getElementById('situacionActual').value;
            
            // Simulación de envío
            setTimeout(() => {
                mensajeExito.innerHTML = `
                    <p><i class="fas fa-check-circle"></i> ¡Gracias ${nombre}!</p>
                    <p>Hemos registrado tu interés desde ${localidad}. Reconocemos que tu situación (${situacionActual}) es común entre muchos jóvenes de Bogotá.</p>
                    <p>En las próximas 24 horas recibirás en tu correo:</p>
                    <ul>
                        <li>Información sobre Generation Colombia y cómo aplicar</li>
                        <li>Opciones de estudio según tu perfil</li>
                        <li>Recursos de preparación para pruebas y entrevistas</li>
                    </ul>
                    <p><strong>No estás solo/a en este camino. ¡Vamos a encontrar tu oportunidad!</strong></p>
                `;
                mensajeExito.style.display = 'block';
                
                // Limpiar formulario
                registroForm.reset();
                
                // Desplazar hacia el mensaje de éxito
                mensajeExito.scrollIntoView({ behavior: 'smooth' });
                
                // Ocultar mensaje después de 8 segundos
                setTimeout(() => {
                    mensajeExito.style.display = 'none';
                }, 8000);
            }, 1500);
        });
    }
    
    // Efecto de aparición al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observar elementos para animación
    document.querySelectorAll('.problema-content, .solucion-content, .motivacion-content, .generation-content, .recurso-card, .simulador-educativo').forEach(el => {
        observer.observe(el);
    });
    
    // Añadir estilos para animaciones
    const animationStyles = document.createElement('style');
    animationStyles.textContent = `
        .problema-content, .solucion-content, .motivacion-content, .generation-content, .recurso-card, .simulador-educativo {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.8s ease, transform 0.8s ease;
        }
        
        .problema-content.visible, .solucion-content.visible, .motivacion-content.visible, .generation-content.visible, .recurso-card.visible, .simulador-educativo.visible {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(animationStyles);
});