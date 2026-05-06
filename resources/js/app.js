import './bootstrap';
import { createApp } from 'vue';
import SaludoComponent from './components/SaludoComponent.vue';
import Conversor from './components/Conversor.vue';

if (document.getElementById('app')) {
    createApp(SaludoComponent).mount('#app');
}

if (document.getElementById('conversor')) {
    createApp(Conversor).mount('#conversor');
}