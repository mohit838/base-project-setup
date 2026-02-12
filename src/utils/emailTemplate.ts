export const getEmailTemplate = (content: string, buttonLabel?: string, buttonLink?: string) => {
  const buttonHtml =
    buttonLabel && buttonLink
      ? `<div style="margin-top: 30px;">
        <a href="${buttonLink}" style="background-color: #4f46e5; color: #ffffff; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600; font-size: 16px;">${buttonLabel}</a>
       </div>`
      : "";

  return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; background-color: #f4f7fa; }
        .container { max-width: 600px; margin: 40px auto; background: #ffffff; padding: 40px; border-radius: 12px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05); }
        .header { text-align: center; margin-bottom: 40px; }
        .header h1 { color: #4f46e5; margin: 0; font-size: 28px; }
        .content { font-size: 16px; color: #4b5563; }
        .footer { text-align: center; margin-top: 40px; font-size: 12px; color: #9ca3af; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Inventory System</h1>
        </div>
        <div class="content">
            ${content}
            ${buttonHtml}
        </div>
        <div class="footer">
            <p>&copy; ${new Date().getFullYear()} Inventory Backend API. All rights reserved.</p>
        </div>
    </div>
</body>
</html>
  `.trim();
};
