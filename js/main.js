document.addEventListener("DOMContentLoaded", () => {
    // Texto simulado de la terminal
    const terminalLines = [
        "> scanning target...",
        "> analyzing...",
        "> vulnerabilities found...",
        "> bypassing firewall...",
        "> initiating exploit...",
        "> root access granted."
    ];
    
    const terminalContainer = document.getElementById("terminal-text");
    
    if(terminalContainer) {
        let lineIndex = 0;
        
        function typeLine() {
            if (lineIndex < terminalLines.length) {
                const line = document.createElement("div");
                line.textContent = terminalLines[lineIndex];
                line.style.opacity = "0";
                terminalContainer.appendChild(line);
                
                // Efecto de aparición (Fade in)
                setTimeout(() => {
                    line.style.transition = "opacity 0.4s ease-in";
                    line.style.opacity = "1";
                }, 50);

                lineIndex++;
                setTimeout(typeLine, 800); // Milisegundos entre cada línea
            } else {
                // Agregar el guion bajo parpadeante al final
                const cursor = document.createElement("span");
                cursor.textContent = " _";
                cursor.style.animation = "blink 1s step-end infinite";
                terminalContainer.lastChild.appendChild(cursor);
                
                // CSS Dinámico para el parpadeo
                if (!document.getElementById("cursor-style")) {
                    const style = document.createElement('style');
                    style.id = "cursor-style";
                    style.innerHTML = `@keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }`;
                    document.head.appendChild(style);
                }
            }
        }
        
        // Empieza a escribir medio segundo después de cargar
        setTimeout(typeLine, 500);
    }
});