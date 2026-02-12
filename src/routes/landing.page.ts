import type { Request, Response } from "express";

// SSR landing page for placeholder
export function renderLandingPage(_req: Request, res: Response) {
  res.type("html").send(`<!doctype html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Inventory Backend API</title>
    <style>
        :root {
            --primary: #4f46e5;
            --bg: #0f172a;
            --text: #f8fafc;
            --muted: #94a3b8;
        }
        body {
            font-family: 'Inter', system-ui, -apple-system, sans-serif;
            background-color: var(--bg);
            color: var(--text);
            display: flex;
            align-items: center;
            justify-content: center;
            height: 100vh;
            margin: 0;
            text-align: center;
        }
        .container {
            max-width: 600px;
            padding: 2rem;
        }
        h1 { font-size: 2.5rem; margin-bottom: 1rem; color: var(--primary); }
        p { color: var(--muted); line-height: 1.6; margin-bottom: 2rem; }
        .badge {
            background: rgba(79, 70, 229, 0.1);
            color: var(--primary);
            padding: 0.5rem 1rem;
            border-radius: 9999px;
            font-size: 0.875rem;
            font-weight: 600;
        }
        .links { display: flex; gap: 1rem; justify-content: center; }
        .links a {
            color: var(--text);
            text-decoration: none;
            padding: 0.75rem 1.5rem;
            border-radius: 0.5rem;
            background: #1e293b;
            transition: background 0.2s;
        }
        .links a:hover { background: #334155; }
    </style>
</head>
<body>
    <div class="container">
        <div style="margin-bottom: 1.5rem;">
            <span class="badge">API is Running</span>
        </div>
        <h1>Inventory System</h1>
        <p>A high-performance, professional backend service for managing inventory, tracking stock, and streamlining logistics operations.</p>
        <div class="links">
            <a href="/api/docs">Documentation</a>
            <a href="/health">Health Status</a>
        </div>
    </div>
</body>
</html>`);
}
