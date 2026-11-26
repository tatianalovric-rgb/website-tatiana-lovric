---
trigger: always_on
description: "Arquitectura Técnica, Infraestructura Web, Enlaces y Consentimiento Digital"
---

# Reglas de Arquitectura Técnica, Infraestructura y Consentimiento Digital

Este archivo fija las restricciones técnicas, directrices de rendimiento web y normativas de privacidad que gobiernan el código y despliegue del ecosistema Terranova.

---

## 1. Prohibición de Render Free Tier e Infraestructura Oficial

- **Cero Render Free Tier:** Las instancias gratuitas de Render incurren en retardos de arranque (*cold start*) superiores a 50 segundos, lo cual destruye la tasa de conversión B2B y degrada la experiencia de usuario.
- **Despliegue Primario en Vercel:**
  - Todos los enlaces a las soluciones y plataformas deben apuntar a entornos de alta disponibilidad alojados en Vercel:
    - Sitio Corporativo: `https://terranova-global-solutions.vercel.app`
    - Visado de Impacto Verde: `https://visado-impacto-verde.vercel.app`
    - Pasaporte de Sostenibilidad ESG: `https://pasaporte-sostenibilidad.vercel.app`

---

## 2. Enrutamiento Limpio (Prohibición de HashRouter)

- **URLs Canónicas Limpias:** Prohibido el uso de fragmentos `/#/` en URLs de destino comercial, enlaces en cabeceras, botones o campañas.
- **Formato Requerido:** Usar rutas estándar basadas en la API de History del navegador (ej. `/planes` en lugar de `/#/planes`).
- La configuración de `vercel.json` debe mantener reglas de rewrite para soportar rutas amigables en aplicaciones SPA sin romper peticiones directas.

---

## 3. Canal de Comunicación Corporativo Oficial

- **Correo Electrónico Único:** Todas las referencias, enlaces `mailto:`, formularios de contacto y metadatos de soporte deben emplear exclusivamente:
  - **`tatianalovric@terranovaglobalsolutions.com`**
- Se prohíbe terminantemente el uso de direcciones personales (ej. Gmail, Outlook) en el código y elementos de cara al público.
- **Canal Telefónico / WhatsApp:** Número oficial verificado: `+58 412 331 2425`.

---

## 4. Privacidad, Cookies y Analítica con Doble Opt-In

- **Consentimiento Previo Mandatorio:** No se permite la ejecución de scripts de Google Analytics, Meta Pixel o cualquier sistema de rastreo de terceros antes de que el usuario haya otorgado su consentimiento explícito a través del banner de cookies.
- **Mecanismo de Doble Opt-In en Formularios:**
  - Los formularios de cualificación deben incluir casillas obligatorias de aceptación de Términos y Política de Privacidad antes de permitir el envío de datos.
- **Rutas Legales Disponibles:**
  - `/legal/privacidad.html`
  - `/legal/terminos.html`
  - `/legal/cookies.html`

---

## 5. Fidelidad al Sistema de Diseño (`diseño.md`)

- **Paleta de Colores Oficial:**
  - Fondo: `#0A0D18` (Azul noche profundo corporativo)
  - Superficies de tarjetas y paneles: `#111728` con acabado glassmorphism y borde `rgba(255, 255, 255, 0.08)`
  - Acento Primario: Oro pulido (`#D4AF37` / `#F59E0B`)
  - Acento Tecnológico: Cian y esmeralda (`#00F2FE` / `#10B981`)
  - Tipografía: Blanco platino (`#F8FAFC`) y Gris frío (`#94A3B8`)
- **Adaptabilidad Móvil:** Apilamiento fluido en resoluciones $< 768\text{px}$, navegación accesible y prevención absoluta de scroll horizontal (`overflow-x: hidden`).
