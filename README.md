# API Usage Dashboard

🤖 A dark-themed API usage tracking dashboard for the Clawdi Mansion. Visualize token usage and costs across all AI providers in real-time.

![Dashboard Preview](https://via.placeholder.com/800x400/0f0f1a/6366f1?text=API+Dashboard+Preview)

## Features

- 📊 **Real-time Charts**: Visualize usage with Chart.js
- 💰 **Cost Tracking**: Monitor spending across providers
- 🎯 **Provider Breakdown**: See which APIs you use most
- 📱 **Responsive Design**: Works on desktop and mobile
- 🌙 **Dark Mode**: Mansion aesthetic with deep blues and purples
- 🔄 **Live Updates**: Refresh button to simulate real-time data

## Quick Start

### Local Development

```bash
# Navigate to the dashboard
cd overnight-builds/2026-02-10/api-dashboard-v2

# Serve with any static server
python3 -m http.server 8080
# or
npx serve .
# or simply open index.html in your browser
```

Then visit `http://localhost:8080`

### GitHub Pages Deployment

1. Push this folder to a GitHub repository
2. Go to Settings → Pages
3. Select "Deploy from a branch"
4. Choose your branch and `/ (root)` or `/docs` folder
5. Your dashboard will be live at `https://yourusername.github.io/repo-name/`

## Data Sources

The dashboard currently uses `sample-data.json` for demonstration. To use real data:

1. Parse your `API_BUDGET.md` file
2. Export data from your logging system
3. Replace `sampleData` in `app.js` with your API endpoint or local JSON

### Data Format

```json
{
  "providers": [
    {
      "name": "Provider Name",
      "status": "active|paused|standby",
      "tokens": 2450000,
      "cost": 0.00,
      "model": "model-name",
      "free": true|false
    }
  ],
  "dailyTrend": {
    "labels": ["Mon", "Tue", ...],
    "tokens": [420000, 380000, ...],
    "costs": [0.45, 0.38, ...]
  }
}
```

## Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Grid, Flexbox
- **Vanilla JavaScript** - No frameworks
- **Chart.js** - Visualizations (via CDN)
- **GitHub Pages** - Free hosting

## Customization

### Colors
Edit CSS custom properties in `styles.css`:

```css
:root {
  --bg-primary: #0f0f1a;
  --accent-primary: #6366f1;
  --accent-secondary: #8b5cf6;
}
```

### Adding Providers
Add entries to `sample-data.json` or modify the `sampleData` object in `app.js`.

### Charts
Modify chart configurations in `app.js`:
- `initTrendChart()` - Daily usage line chart
- `initProviderChart()` - Provider breakdown pie chart
- `initTokensChart()` - Tokens by provider bar chart
- `initCostChart()` - Cost analysis chart

## Architecture

```
api-dashboard/
├── index.html          # Main dashboard structure
├── styles.css          # Dark theme styling
├── app.js              # Chart logic and data handling
├── sample-data.json    # Example API usage data
└── README.md           # This file
```

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## License

MIT - Built with ❤️ for the Clawdi Mansion

---

🏛️ Part of the Clawdi Mansion • Built for Carlo
