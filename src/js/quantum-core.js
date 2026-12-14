/* ========================================
   QUANTUM CORE — CONFIGURAÇÃO THREE.JS
======================================== */

// Importa a biblioteca Three.js.
import * as THREE from "three";

// Seleciona o Canvas do HTML.
const canvas = document.querySelector("#quantum-canvas");

// Verifica se o Canvas existe.
if (!canvas) {
    console.error("Canvas do Quantum Core não encontrado.");
} else {
    console.log("Quantum Core: Canvas encontrado!");
}
