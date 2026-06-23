const paletteContainer = document.getElementById('palette-container');
const generateBtn = document.getElementById('generate-btn');
const appContainer = document.querySelector('.app-container');
const harmonySelect = document.getElementById('harmony-select');
const countButtons = document.querySelectorAll('.count-btn'); // NUEVO

// Cambiamos 'const' por 'let' porque este número ahora va a cambiar dinámicamente
let colorsCount = 4; 

// Función auxiliar para convertir HSL a HEX
function hslToHex(h, s, l) {
    l /= 100;
    const a = s * Math.min(l, 1 - l) / 100;
    const f = n => {
        const k = (n + h / 30) % 12;
        const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
        return Math.round(255 * color).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
}

// Genera una paleta basada en la armonía y cantidad seleccionadas
function generatePalette() {
    paletteContainer.innerHTML = '';
    const colors = [];
    const harmony = harmonySelect.value;

    const baseHue = Math.floor(Math.random() * 360);
    const saturation = 85; 
    const lightness = 60;

    // Usamos 'colorsCount' dinámico en el ciclo
    for (let i = 0; i < colorsCount; i++) {
        let currentHue = baseHue;
        let currentLightness = lightness;

        if (harmony === 'analogous') {
            currentHue = (baseHue + (i * 30)) % 360;
        } 
        else if (harmony === 'complementary') {
            // Divide la paleta a la mitad para los colores opuestos
            const half = Math.ceil(colorsCount / 2);
            if (i >= half) {
                currentHue = (baseHue + 180) % 360;
            }
            currentLightness = i % 2 === 0 ? lightness : lightness - 15;
        } 
        else if (harmony === 'monochromatic') {
            currentLightness = 30 + (i * (60 / colorsCount)); // Ajuste matemático para que distribuya bien la luz
        }
        else if (harmony === 'random') {
            currentHue = Math.floor(Math.random() * 360);
        }

        const hexColor = hslToHex(currentHue, saturation, currentLightness);
        colors.push(hexColor);

        const swatch = document.createElement('div');
        swatch.classList.add('color-swatch');
        swatch.innerHTML = `
            <div class="color-box" style="background-color: ${hexColor}"></div>
            <span class="color-label">${hexColor}</span>
        `;

        swatch.addEventListener('click', () => copyToClipboard(hexColor, swatch));
        paletteContainer.appendChild(swatch);
    }

    appContainer.style.background = `linear-gradient(135deg, ${colors[0]} 0%, ${colors[colors.length - 1]} 100%)`;
}

// Función de copiado
function copyToClipboard(text, element) {
    navigator.clipboard.writeText(text).then(() => {
        const label = element.querySelector('.color-label');
        const originalText = label.innerText;
        label.innerText = '¡Copiado!';
        label.style.color = '#00b074';
        
        setTimeout(() => {
            label.innerText = originalText;
            label.style.color = '';
        }, 1000);
    });
}

// NUEVO: Lógica para manejar el cambio de cantidad de colores
countButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // 1. Quitamos la clase 'active' de todos los botones
        countButtons.forEach(btn => btn.classList.remove('active'));
        
        // 2. Le agregamos la clase 'active' al botón que presionamos
        e.target.classList.add('active');
        
        // 3. Actualizamos el valor de la variable leyendo el atributo 'data-count' del HTML
        colorsCount = parseInt(e.target.getAttribute('data-count'));
        
        // 4. Regeneramos la paleta automáticamente con el nuevo tamaño
        generatePalette();
    });
});

// EVENTOS EXISTENTES
generateBtn.addEventListener('click', generatePalette);
harmonySelect.addEventListener('change', generatePalette);

document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        generatePalette();
    }
});

// Inicializar el botón "4" como activo por defecto visualmente al arrancar
document.querySelector('[data-count="4"]').classList.add('active');
generatePalette();