# Emotions in Orbit: Comparative Sentiment Analysis Website

This is a static, GitHub Pages-ready website for a Digital Humanities sentiment analysis comparative study of YouTube comments on two Mr Scientific videos:

1. **What Happened to Laika in Space? The Space Dog**
2. **Story of Man Who Fell From Space!**

The website compares:

- **Rule-based sentiment analysis:** TextBlob
- **Transformer-based sentiment analysis:** Twitter-RoBERTa

## Files

```text
dh_sentiment_website/
├── index.html
├── style.css
├── script.js
├── data/
│   ├── sentiment_summary.csv
│   └── results.json
└── README.md
```

## How to view locally

Open `index.html` in a browser. Internet is required for the Plotly CDN charts.

## How to publish on GitHub Pages

1. Create a new GitHub repository.
2. Upload all files from this folder.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
5. Save and wait for GitHub to publish the website.

## Main finding shown in the website

The transformer model identifies a stronger negative sentiment pattern than the rule-based model, especially in the Laika dataset. This suggests that context-aware transformer models can capture subtle emotional intensity in YouTube comments more effectively than polarity-based rule systems.
