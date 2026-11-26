/**
 * API Serverless Function: /api/contact
 * Terranova Global Solutions - Web SDR 24/7 Lead Persistence & Compliance Audit Log
 * 
 * Recibe solicitudes de pre-evaluación del formulario corporativo, genera un registro
 * inmutable de trazabilidad de consentimiento legal (consent_log) bajo RGPD / Ley 1581,
 * envía notificación al correo corporativo y registra el evento en Vercel Logs.
 */

module.exports = async function handler(req, res) {
  // Configuración de cabeceras CORS y Content-Type
  res.setHeader('Content-Type', 'application/json');

  // Solo permitir método POST
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({
      success: false,
      error: 'Method Not Allowed. Solo se permite el método POST.'
    });
  }

  try {
    const {
      name,
      email,
      company,
      country,
      industry,
      urgency,
      message,
      termsAccepted,
      privacyAccepted
    } = req.body || {};

    // Validación estricta de campos obligatorios
    if (!name || !email || !company || !message) {
      return res.status(400).json({
        success: false,
        error: 'Faltan campos obligatorios requeridos (nombre, email, empresa, mensaje).'
      });
    }

    // Validación obligatoria de consentimiento legal (doble opt-in)
    if (!termsAccepted || !privacyAccepted) {
      return res.status(400).json({
        success: false,
        error: 'Debe aceptar los Términos de Uso y la Política de Privacidad para proceder.'
      });
    }

    // Validación básica de formato de correo electrónico
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        error: 'El correo electrónico corporativo suministrado no es válido.'
      });
    }

    // Obtener IP del cliente y User-Agent para trazabilidad legal
    const forwarded = req.headers['x-forwarded-for'];
    const clientIp = forwarded ? forwarded.split(',')[0].trim() : (req.socket?.remoteAddress || 'unknown');
    const userAgent = req.headers['user-agent'] || 'unknown';

    // Generar objeto oficial de trazabilidad legal
    const consent_log = {
      timestamp: new Date().toISOString(),
      ip: clientIp,
      userAgent: userAgent,
      terms_accepted: true,
      privacy_accepted: true,
      policy_version: '2026-v1'
    };

    const leadData = {
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      company: String(company).trim(),
      country: country ? String(country).trim() : 'No especificado',
      industry: industry ? String(industry).trim() : 'No especificado',
      urgency: urgency ? String(urgency).trim() : 'No especificado',
      message: String(message).trim()
    };

    // Registro estructurado en consola (Vercel Runtime Logs) para respaldo de auditoría
    console.log(JSON.stringify({
      event: 'LEAD_CAPTURED',
      status: 'VERIFIED_CONSENT',
      consent_log,
      lead: leadData
    }));

    // Notificación por correo corporativo (Resend o Web3Forms si están configurados)
    const corporateEmail = 'tatianalovric@terranovaglobalsolutions.com';
    let emailNotified = false;

    if (process.env.RESEND_API_KEY) {
      try {
        const emailResponse = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            from: process.env.RESEND_FROM || 'Terranova SDR <onboarding@resend.dev>',
            to: corporateEmail,
            reply_to: leadData.email,
            subject: `[Nuevo Lead SDR] ${leadData.company} - ${leadData.urgency}`,
            html: `
              <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1e293b; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; padding: 24px;">
                <div style="border-bottom: 2px solid #D4AF37; padding-bottom: 12px; margin-bottom: 20px;">
                  <h2 style="color: #0F172A; margin: 0;">Terranova Global Solutions</h2>
                  <p style="color: #64748b; font-size: 14px; margin: 4px 0 0 0;">Nueva Solicitud de Pre-evaluación de Cumplimiento (Web SDR)</p>
                </div>
                
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                  <tr><td style="padding: 8px 0; font-weight: bold; width: 140px;">Nombre:</td><td>${leadData.name}</td></tr>
                  <tr><td style="padding: 8px 0; font-weight: bold;">Email:</td><td><a href="mailto:${leadData.email}">${leadData.email}</a></td></tr>
                  <tr><td style="padding: 8px 0; font-weight: bold;">Empresa:</td><td>${leadData.company}</td></tr>
                  <tr><td style="padding: 8px 0; font-weight: bold;">País:</td><td>${leadData.country}</td></tr>
                  <tr><td style="padding: 8px 0; font-weight: bold;">Sector:</td><td>${leadData.industry}</td></tr>
                  <tr><td style="padding: 8px 0; font-weight: bold;">Urgencia:</td><td>${leadData.urgency}</td></tr>
                </table>

                <div style="background: #f8fafc; border-left: 4px solid #D4AF37; padding: 14px; margin-bottom: 20px; border-radius: 4px;">
                  <strong style="display: block; margin-bottom: 6px;">Detalle del Requerimiento:</strong>
                  <p style="margin: 0; white-space: pre-wrap;">${leadData.message}</p>
                </div>

                <div style="background: #f1f5f9; padding: 12px; border-radius: 6px; font-size: 12px; color: #475569;">
                  <strong>Registro de Consentimiento Legal (Consent Log):</strong><br>
                  • Timestamp: ${consent_log.timestamp}<br>
                  • IP: ${consent_log.ip}<br>
                  • User-Agent: ${consent_log.userAgent}<br>
                  • Términos y Privacidad: Aceptados (Doble Opt-In)<br>
                  • Versión de Política: ${consent_log.policy_version}
                </div>
              </div>
            `
          })
        });

        if (emailResponse.ok) {
          emailNotified = true;
          console.log('[Email] Notificación enviada con éxito vía Resend');
        } else {
          const errText = await emailResponse.text();
          console.warn('[Email] Resend devolvió status no-ok:', emailResponse.status, errText);
        }
      } catch (emailErr) {
        console.error('[Email] Fallo en conexión con Resend:', emailErr.message);
      }
    } else {
      // Notificación activa vía Web3Forms (prioridad variable de entorno, fallback clave configurada)
      const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY || '71a54043-ffb1-4822-bd9b-2b428f4d48d4';
      try {
        const w3fResponse = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            access_key: web3FormsKey,
            to: 'tatianalovric@terranovaglobalsolutions.com',
            cc: 'tatianalovric@gmail.com',
            from_name: 'Terranova Web SDR',
            subject: `[Nuevo Lead SDR] ${leadData.company} - ${leadData.urgency}`,
            name: leadData.name,
            email: leadData.email,
            company: leadData.company,
            country: leadData.country,
            industry: leadData.industry,
            urgency: leadData.urgency,
            message: leadData.message,
            consent_log: JSON.stringify(consent_log, null, 2)
          })
        });

        if (w3fResponse.ok) {
          const w3fData = await w3fResponse.json().catch(() => ({}));
          emailNotified = true;
          console.log('[Email] Notificación enviada con éxito vía Web3Forms:', w3fData);
        } else {
          const errText = await w3fResponse.text();
          console.warn('[Email] Web3Forms devolvió status no-ok:', w3fResponse.status, errText);
        }
      } catch (w3fErr) {
        console.error('[Email] Fallo en conexión con Web3Forms:', w3fErr.message);
      }
    }

    // Responder con éxito al cliente
    return res.status(200).json({
      success: true,
      message: 'Lead registrado exitosamente con trazabilidad de cumplimiento.',
      timestamp: consent_log.timestamp,
      emailNotified
    });

  } catch (error) {
    console.error('[API Contact Error]', error);
    return res.status(500).json({
      success: false,
      error: 'Error interno en el servidor al procesar la solicitud.'
    });
  }
};
