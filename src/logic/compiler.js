/**
 * Email Template Compiler (Outlook-safe HTML)
 */

export function generateEmailHTML(state) {
  return `
<!DOCTYPE html>
<html xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
  <style type="text/css">
    body { margin: 0; padding: 0; min-width: 100%; width: 100% !important; height: 100% !important;}
    table { border-collapse: collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; }
    td { font-family: Arial, sans-serif; }
    img { border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
    .white-link a { color: #ffffff !important; text-decoration: none !important; }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f4; -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f4f4;font-family: Arial, sans-serif;">
    <tr>
      <td align="center" style="padding: 20px 0;">
        <!--[if (gte mso 9)|(IE)]>
        <table align="center" border="0" cellspacing="0" cellpadding="0" width="600">
        <tr>
        <td align="center" valign="top" width="600">
        <![endif]-->
        <table width="600" cellpadding="0" cellspacing="0" border="0" style="background-color:#ffffff; width:600px; max-width:600px;">
          
          <!-- HEADER -->
          <tr>
            <td style="padding:0;">
              <img src="https://i.ibb.co/p65M4LdG/header-boletin.png" alt="Boletín Legal" width="600" style="display:block; border:0; width:100%; max-width:600px; height:auto;">
            </td>
          </tr>

          <!-- TITLE & SALUDO -->
          <tr>
            <td style="padding:40px 30px 20px 30px;">
              <h1 style="margin:0 0 20px 0; font-family:Arial, sans-serif; color:#333333; font-size:28px; line-height:34px; font-weight:bold;">
                ${state.tituloBoletin}
              </h1>
              <p style="margin:0 0 20px 0; font-family:Arial, sans-serif; color:#555555; font-size:16px; line-height:24px;">
                ${state.saludo.replace(/\n/g, '<br>')}
              </p>
              <img src="https://i.ibb.co/Q3FW3FrX/Logo-del-diario-oficial-El-Peruano.png" alt="Logo del diario oficial El Peruano" width="540" style="display:block; border:0; width:100%; max-width:100%; height:auto; margin-top:20px;">
            </td>
          </tr>

          <!-- CONTENT BLOCKS -->
          ${renderBloques(state.bloques)}

          <!-- FOOTER -->
          <tr>
            <td style="background-color:#333333; padding:40px 30px; text-align:center; color:#ffffff;">
              <p style="margin:0 0 15px 0; font-family:Arial, sans-serif; color:#ffffff; font-size:14px; line-height:20px;">
                <a href="mailto:legal@quwasi.com" style="color:#ffffff !important; text-decoration:none;">legal@quwasi.com</a> 
                <span style="color:#666666;">|</span> 
                <a href="tel:+51943440165" style="color:#ffffff !important; text-decoration:none;">+51 943 440 165</a>
              </p>
              <p style="margin:0 0 20px 0; font-family:Arial, sans-serif; color:#ffffff; font-size:14px;">
                <a href="https://www.quwasi.com" target="_blank" style="color:#ffffff !important; text-decoration:none; font-weight:bold;">www.quwasi.com</a>
              </p>
              <p style="margin:0; font-family:Arial, sans-serif; color:#999999; font-size:12px;">
                &copy; 2026 QWASI. Todos los derechos reservados.
              </p>
            </td>
          </tr>

        </table>
        <!--[if (gte mso 9)|(IE)]>
        </td>
        </tr>
        </table>
        <![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

function renderBloques(bloques) {
  if (!bloques || bloques.length === 0) return '';

  const sortedBloques = [...bloques].sort((a, b) => {
    const order = { "SEGURIDAD Y SALUD EN EL TRABAJO": 1, "MEDIO AMBIENTE": 2 };
    return (order[a.areaNormativa] || 99) - (order[b.areaNormativa] || 99);
  });

  return sortedBloques.map((b, index) => `
    <tr>
      <td style="padding:30px; border-top:1px solid #eeeeee;">
        <table width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td style="padding-bottom:10px;">
              <span style="display:inline-block; background-color:#E8F5E9; color:#1B5E20; font-family:Arial, sans-serif; font-size:12px; font-weight:bold; padding:4px 8px; border-radius:4px; text-transform:uppercase;">
                ${b.areaNormativa || 'General'}
              </span>
              <span style="margin-left:5px; color:#888888; font-family:Arial, sans-serif; font-size:12px; text-transform:uppercase;">
                | ${b.tipoDisposicion || 'Disposición'}
              </span>
            </td>
          </tr>
          <tr>
            <td style="padding-bottom:15px;">
              <h2 style="margin:0; font-family:Arial, sans-serif; color:#1B5E20; font-size:20px; line-height:26px; font-weight:bold;">
                ${b.tituloTema}
              </h2>
            </td>
          </tr>
          <tr>
            <td style="padding-bottom:25px;">
              <p style="margin:0; font-family:Arial, sans-serif; color:#333333; font-size:15px; line-height:22px;">
                ${b.descripcion.replace(/\n/g, '<br>')}
              </p>
            </td>
          </tr>
          <tr>
            <td align="left">
              <table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse;">
                <tr>
                  <td style="background-color: #1B5E20; border-radius: 4px; padding: 10px 20px; text-align: center;">
                    <a href="${b.url}" target="_blank" rel="noopener noreferrer" style="color: #ffffff; font-family: Arial, sans-serif; text-decoration: none; font-size: 14px; display: inline-block; font-weight: bold; -webkit-text-size-adjust:none;">
                      ${b.textoBoton}
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  `).join("");
}
