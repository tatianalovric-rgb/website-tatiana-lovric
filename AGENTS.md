# AGENTS.md: Gobernanza y Sistema Operativo de Agentes - Terranova Global Solutions

Este documento define la constitución del repositorio, las políticas de ingeniería de software, las directrices comerciales y los mandatos innegociables de cumplimiento normativo para cualquier agente de inteligencia artificial o desarrollador que opere en este proyecto.

---

## 1. Modelo de Negocio e Identidad Corporativa

- **Firma:** Terranova Global Solutions.
- **Propuesta de Valor:** Consultoría boutique internacional en derecho ambiental corporativo, blindaje contractual transfronterizo, adecuación preventiva de sistemas de gestión y gobernanza ESG.
- **Liderazgo Ejecutivo:** **Tatiana Lovric** (Socia Directora / Lead Counsel).
  - Abogada (UCV).
  - Auditora Senior Líder ISO 14001:2026 / HSEQ (+18 años de experiencia en minería, forestal, manufactura e hidrocarburos).
  - Certified Contract Management Professional (CCMP) y Certified Environmental Specialist (CES).
- **Plataformas Tecnológicas del Ecosistema:**
  1. **Visado de Impacto Verde:** Herramienta técnica de pre-evaluación y preparación de expedientes ambientales (`https://visado-impacto-verde.vercel.app`).
  2. **Pasaporte de Sostenibilidad ESG:** Plataforma para el diagnóstico, medición y reporte de indicadores ESG normalizados (`https://pasaporte-sostenibilidad.vercel.app/planes`).

---

## 2. Propósito y Misión de la Web Principal: Web SDR Digital 24/7

El sitio corporativo no es un folleto estático; funciona como un **Representante de Desarrollo de Ventas (SDR) Digital 24/7**.
- **Objetivo Principal:** Captar, filtrar y cualificar leads corporativos de alto valor (directores de operaciones, gerentes de sustentabilidad, directores legales y CEOs) sin requerir fricción humana inicial.
- **Meta de Desempeño:** Mantener una calificación mínima de **$\ge 90/115$ puntos** bajo la rúbrica oficial de auditoría Web SDR (detallada en `.agents/skills/sdr-evaluator/SKILL.md`).
- **Arquitectura de Conversión:**
  - Hero Section con comprensión inmediata en menos de 5 segundos.
  - Formulario de cualificación progresiva con campos de dimensionamiento empresarial (tamaño de empresa, sector regulado, requerimiento específico).
  - Un solo llamado a la acción primario dominante: *"Solicitar Pre-evaluación de Cumplimiento ➔"*.

---

## 3. Reglas Innegociables ESG y Cumplimiento Legal

1. **Cero Promesas de "Certificación Propia":**
   - Terranova Global Solutions y sus plataformas prestan servicios de asesoría, preparación técnica, auditoría interna y diagnóstico de brechas.
   - **Prohibición estricta:** Jamás redactar o insinuar que Terranova "emite", "otorga" o "vende" certificaciones ISO directas.
   - **Terminología autorizada:** "Pre-evaluación", "diagnóstico de adecuación", "auditoría de brechas", "preparación para auditorías externas de certificación".
2. **Prevención Estricta de Greenwashing:**
   - Cumplimiento incondicional de la **Directiva EmpCo de la UE 2024/825** y el régimen de protección al consumidor de la **Superintendencia de Industria y Comercio (SIC - Ley 1480)**.
   - Cero afirmaciones ambientales vagas, genéricas o sin sustento documental ("100% verde", "eco-friendly", "cero huella" sin metodología verificada).
3. **Estándar Ambiental ISO 14001:2026:**
   - Toda mención a la norma de gestión ambiental debe hacer referencia a **ISO 14001:2026** (incorporando la Cláusula 6.3 de planificación de cambios y resiliencia climática).
4. **Purga Definitiva de ISO 22000 / ISO 22001:**
   - Queda terminantemente prohibido reintroducir referencias a ISO 22000 o ISO 22001 (normas de inocuidad alimentaria no aplicables al portafolio activo de Terranova).
5. **Marcos de Reporte y Divulgación Habilitados:**
   - Al tratar temas de sustentabilidad, se debe utilizar exclusivamente:
     - **VSME** (Voluntary Standard for SMEs - EFRAG).
     - **GRI** (Global Reporting Initiative).
     - **NIIF S1 / S2** (Normas Internacionales de Información Financiera sobre Sostenibilidad / ISSB).

---

## 4. Reglas Técnicas y de Infraestructura

1. **Cero Render Free Tier:**
   - Prohibido el uso de instancias gratuitas de Render para plataformas de producción debido a los tiempos de arranque en frío (*spin-down* de más de 50 segundos).
   - Todos los despliegues oficiales y enlaces de producción deben apuntar a infraestructura de alto rendimiento (ej. **Vercel**).
2. **Rutas Canónicas Limpias (Sin HashRouter):**
   - Queda prohibido el uso de fragmentos `/#/` en URLs de destino comercial o de marketing.
   - Usar rutas limpias (ej. `/planes` en lugar de `/#/planes`).
3. **Canal de Contacto Corporativo Unificado:**
   - Dirección oficial y obligatoria de correo electrónico: **`tatianalovric@terranovaglobalsolutions.com`**.
   - Queda prohibido el uso de cuentas genéricas de Gmail o dominios no verificados en componentes públicos.
4. **Privacidad, Protección de Datos y Consentimiento Previo:**
   - Cumplimiento de estándares RGPD / Ley 1581.
   - Ninguna cookie o script de seguimiento/analítica puede cargarse sin el consentimiento expreso previo del usuario (*double opt-in* / banner de cookies activo).

---

## 5. Estructura de Customizaciones de Agentes (`.agents/`)

- `.agents/rules/sdr-copy-seo.md`: Directrices de copywriting, longitud de titulares, lista negra de palabras y SEO semántico.
- `.agents/rules/esg-compliance.md`: Protocolos regulatorios para claims de sustentabilidad e ISO 14001:2026.
- `.agents/rules/tech-stack.md`: Restricciones de despliegue, URLs limpias, estilos visuales y privacidad.
- `.agents/skills/sdr-evaluator/SKILL.md`: Procedimiento de auditoría y rúbrica de 115 puntos para evaluación continua.
