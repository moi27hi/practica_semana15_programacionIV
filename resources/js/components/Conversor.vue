<template>
    <div class="card">
        <div class="card-header">
            <span class="icon">🌡️</span>
            <h2>Conversor de Temperatura</h2>
        </div>

        <div class="field">
            <label>Temperatura</label>
            <input v-model="temperatura" type="number" placeholder="Escribe la temperatura">
        </div>

        <div class="selects-row">
            <div class="field">
                <label>Desde</label>
                <select v-model="unidadOrigen">
                    <option value="C">Celsius</option>
                    <option value="F">Fahrenheit</option>
                    <option value="K">Kelvin</option>
                </select>
            </div>

            <div class="arrow">→</div>

            <div class="field">
                <label>Hacia</label>
                <select v-model="unidadDestino">
                    <option value="C">Celsius</option>
                    <option value="F">Fahrenheit</option>
                    <option value="K">Kelvin</option>
                </select>
            </div>
        </div>

        <div class="resultado-box">
            <span class="resultado-label">Resultado</span>
            <span class="resultado-valor">{{ resultado }}</span>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const temperatura = ref(0);
const unidadOrigen = ref('C');
const unidadDestino = ref('F');

const resultado = computed(() => {
    const temp = parseFloat(temperatura.value);
    if (isNaN(temp)) return 'Ingresa un número válido';

    // Paso 1: convertir el valor de origen a Celsius
    let enCelsius;
    if (unidadOrigen.value === 'C') {
        enCelsius = temp;
    } else if (unidadOrigen.value === 'F') {
        enCelsius = (temp - 32) * 5 / 9;
    } else {
        enCelsius = temp - 273.15;
    }

    // Paso 2: convertir de Celsius al destino
    let convertido;
    if (unidadDestino.value === 'C') {
        convertido = enCelsius;
    } else if (unidadDestino.value === 'F') {
        convertido = (enCelsius * 9 / 5) + 32;
    } else {
        convertido = enCelsius + 273.15;
    }

    return convertido.toFixed(2) + ' °' + unidadDestino.value;
});
</script>

<style scoped>
* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    min-height: 100vh;
    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Segoe UI', Arial, sans-serif;
}

.card {
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(16px);
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 20px;
    padding: 36px 32px;
    width: 420px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
}

.card-header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 28px;
}

.icon {
    font-size: 32px;
}

h2 {
    font-size: 22px;
    font-weight: 700;
    color: #ffffff;
    letter-spacing: 0.5px;
}

.field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    flex: 1;
}

label {
    font-size: 12px;
    font-weight: 600;
    color: #a0aec0;
    text-transform: uppercase;
    letter-spacing: 1px;
}

input, select {
    width: 100%;
    padding: 12px 14px;
    font-size: 15px;
    color: #ffffff;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 10px;
    outline: none;
    transition: border-color 0.2s, background 0.2s;
    appearance: none;
    -webkit-appearance: none;
}

input:focus, select:focus {
    border-color: #e94560;
    background: rgba(233, 69, 96, 0.1);
}

input::placeholder {
    color: rgba(255, 255, 255, 0.3);
}

select option {
    background: #16213e;
    color: #ffffff;
}

.selects-row {
    display: flex;
    align-items: flex-end;
    gap: 10px;
    margin-bottom: 24px;
}

.field:not(:last-child) {
    margin-bottom: 16px;
}

.arrow {
    font-size: 22px;
    color: #e94560;
    padding-bottom: 12px;
    flex-shrink: 0;
}

.resultado-box {
    background: linear-gradient(135deg, #e94560, #c0392b);
    border-radius: 14px;
    padding: 20px 24px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    box-shadow: 0 8px 24px rgba(233, 69, 96, 0.35);
}

.resultado-label {
    font-size: 11px;
    font-weight: 700;
    color: rgba(255, 255, 255, 0.7);
    text-transform: uppercase;
    letter-spacing: 1.5px;
}

.resultado-valor {
    font-size: 28px;
    font-weight: 800;
    color: #ffffff;
    letter-spacing: 1px;
}
</style>
