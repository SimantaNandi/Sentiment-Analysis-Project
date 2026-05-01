const sentimentData = [
  {
    "narrative": "Laika",
    "subject": "Animal space mission narrative",
    "video": "What Happened to Laika in Space? The Space Dog",
    "creator": "Mr Scientific",
    "model": "TextBlob",
    "model_type": "Rule-based",
    "sentiment": "Neutral",
    "count": 16862,
    "percentage": 41.44
  },
  {
    "narrative": "Laika",
    "subject": "Animal space mission narrative",
    "video": "What Happened to Laika in Space? The Space Dog",
    "creator": "Mr Scientific",
    "model": "TextBlob",
    "model_type": "Rule-based",
    "sentiment": "Negative",
    "count": 16398,
    "percentage": 40.29
  },
  {
    "narrative": "Laika",
    "subject": "Animal space mission narrative",
    "video": "What Happened to Laika in Space? The Space Dog",
    "creator": "Mr Scientific",
    "model": "TextBlob",
    "model_type": "Rule-based",
    "sentiment": "Positive",
    "count": 7435,
    "percentage": 18.27
  },
  {
    "narrative": "Laika",
    "subject": "Animal space mission narrative",
    "video": "What Happened to Laika in Space? The Space Dog",
    "creator": "Mr Scientific",
    "model": "Twitter-RoBERTa",
    "model_type": "Transformer",
    "sentiment": "Negative",
    "count": 29066,
    "percentage": 71.5
  },
  {
    "narrative": "Laika",
    "subject": "Animal space mission narrative",
    "video": "What Happened to Laika in Space? The Space Dog",
    "creator": "Mr Scientific",
    "model": "Twitter-RoBERTa",
    "model_type": "Transformer",
    "sentiment": "Neutral",
    "count": 7956,
    "percentage": 19.57
  },
  {
    "narrative": "Laika",
    "subject": "Animal space mission narrative",
    "video": "What Happened to Laika in Space? The Space Dog",
    "creator": "Mr Scientific",
    "model": "Twitter-RoBERTa",
    "model_type": "Transformer",
    "sentiment": "Positive",
    "count": 3631,
    "percentage": 8.93
  },
  {
    "narrative": "Komarov",
    "subject": "Human space mission narrative",
    "video": "Story of Man Who Fell From Space!",
    "creator": "Mr Scientific",
    "model": "TextBlob",
    "model_type": "Rule-based",
    "sentiment": "Neutral",
    "count": 3910,
    "percentage": 53.51
  },
  {
    "narrative": "Komarov",
    "subject": "Human space mission narrative",
    "video": "Story of Man Who Fell From Space!",
    "creator": "Mr Scientific",
    "model": "TextBlob",
    "model_type": "Rule-based",
    "sentiment": "Negative",
    "count": 1749,
    "percentage": 23.94
  },
  {
    "narrative": "Komarov",
    "subject": "Human space mission narrative",
    "video": "Story of Man Who Fell From Space!",
    "creator": "Mr Scientific",
    "model": "TextBlob",
    "model_type": "Rule-based",
    "sentiment": "Positive",
    "count": 1648,
    "percentage": 22.55
  },
  {
    "narrative": "Komarov",
    "subject": "Human space mission narrative",
    "video": "Story of Man Who Fell From Space!",
    "creator": "Mr Scientific",
    "model": "Twitter-RoBERTa",
    "model_type": "Transformer",
    "sentiment": "Negative",
    "count": 3224,
    "percentage": 44.19
  },
  {
    "narrative": "Komarov",
    "subject": "Human space mission narrative",
    "video": "Story of Man Who Fell From Space!",
    "creator": "Mr Scientific",
    "model": "Twitter-RoBERTa",
    "model_type": "Transformer",
    "sentiment": "Neutral",
    "count": 2983,
    "percentage": 40.89
  },
  {
    "narrative": "Komarov",
    "subject": "Human space mission narrative",
    "video": "Story of Man Who Fell From Space!",
    "creator": "Mr Scientific",
    "model": "Twitter-RoBERTa",
    "model_type": "Transformer",
    "sentiment": "Positive",
    "count": 1088,
    "percentage": 14.91
  }
];

const sentiments = ["Negative", "Neutral", "Positive"];
const sentimentColors = {
  Negative: "#ff6b8a",
  Neutral: "#8ea0ff",
  Positive: "#55e7b5"
};

let chartMode = "bar";

const narrativeSelect = document.getElementById("narrativeSelect");
const modelSelect = document.getElementById("modelSelect");
const switchChart = document.getElementById("switchChart");
const selectedSummary = document.getElementById("selectedSummary");
const barTitle = document.getElementById("barTitle");
const tableSearch = document.getElementById("tableSearch");
const themeToggle = document.getElementById("themeToggle");

function fmt(num) {
  return Number(num).toLocaleString("en-IN");
}

function getRows(narrative, model) {
  return sentiments.map(sentiment => sentimentData.find(row =>
    row.narrative === narrative && row.model === model && row.sentiment === sentiment
  )).filter(Boolean);
}

function plotLayout(extra = {}) {
  const isLight = document.body.classList.contains("light");
  return {
    paper_bgcolor: "rgba(0,0,0,0)",
    plot_bgcolor: "rgba(0,0,0,0)",
    font: { color: isLight ? "#121831" : "#f7f3ff", family: "Inter, sans-serif" },
    margin: { l: 56, r: 28, t: 35, b: 70 },
    xaxis: { gridcolor: isLight ? "rgba(32,41,88,.10)" : "rgba(255,255,255,.08)" },
    yaxis: { gridcolor: isLight ? "rgba(32,41,88,.10)" : "rgba(255,255,255,.08)" },
    hoverlabel: { bgcolor: isLight ? "#ffffff" : "#111831", bordercolor: "rgba(255,255,255,.2)" },
    ...extra
  };
}

function renderSingleChart() {
  const narrative = narrativeSelect.value;
  const model = modelSelect.value;
  const rows = getRows(narrative, model);
  const video = rows[0]?.video || "";
  const modelType = rows[0]?.model_type || "";
  const dominant = [...rows].sort((a, b) => b.percentage - a.percentage)[0];
  const total = rows.reduce((sum, row) => sum + row.count, 0);

  barTitle.textContent = `${narrative} · ${model} sentiment distribution`;

  selectedSummary.innerHTML = `
    <div class="summary-chip"><span>Video</span><strong style="font-size:1rem">${video}</strong></div>
    <div class="summary-chip"><span>Model type</span><strong>${modelType}</strong></div>
    <div class="summary-chip"><span>Classified comments</span><strong>${fmt(total)}</strong></div>
    <div class="summary-chip"><span>Dominant sentiment</span><strong>${dominant.sentiment} · ${dominant.percentage.toFixed(2)}%</strong></div>
  `;

  if (chartMode === "bar") {
    const trace = {
      type: "bar",
      x: rows.map(row => row.sentiment),
      y: rows.map(row => row.count),
      text: rows.map(row => `${row.percentage.toFixed(2)}%`),
      textposition: "outside",
      marker: {
        color: rows.map(row => sentimentColors[row.sentiment]),
        line: { color: "rgba(255,255,255,.45)", width: 1 }
      },
      customdata: rows.map(row => row.percentage),
      hovertemplate: "<b>%{x}</b><br>Count: %{y:,}<br>Share: %{customdata:.2f}%<extra></extra>"
    };

    Plotly.newPlot("singleChart", [trace], plotLayout({
      yaxis: { title: "Comment count", gridcolor: document.body.classList.contains("light") ? "rgba(32,41,88,.10)" : "rgba(255,255,255,.08)" },
      xaxis: { title: "", gridcolor: "rgba(0,0,0,0)" }
    }), { responsive: true, displaylogo: false });
  } else {
    const trace = {
      type: "pie",
      labels: rows.map(row => row.sentiment),
      values: rows.map(row => row.count),
      hole: 0.58,
      marker: { colors: rows.map(row => sentimentColors[row.sentiment]) },
      textinfo: "label+percent",
      hovertemplate: "<b>%{label}</b><br>Count: %{value:,}<br>Share: %{percent}<extra></extra>"
    };
    Plotly.newPlot("singleChart", [trace], plotLayout({
      showlegend: true,
      legend: { orientation: "h", y: -0.08, x: .5, xanchor: "center" }
    }), { responsive: true, displaylogo: false });
  }
}

function renderGroupedChart() {
  const x = [...new Set(sentimentData.map(row => `${row.narrative} · ${row.model}`))];
  const traces = sentiments.map(sentiment => ({
    type: "bar",
    name: sentiment,
    x,
    y: x.map(label => {
      const [narrative, model] = label.split(" · ");
      return sentimentData.find(row => row.narrative === narrative && row.model === model && row.sentiment === sentiment)?.percentage || 0;
    }),
    marker: { color: sentimentColors[sentiment] },
    hovertemplate: `<b>${sentiment}</b><br>%{x}<br>Share: %{y:.2f}%<extra></extra>`
  }));

  Plotly.newPlot("groupedChart", traces, plotLayout({
    barmode: "group",
    yaxis: { title: "Percentage of comments", ticksuffix: "%", gridcolor: document.body.classList.contains("light") ? "rgba(32,41,88,.10)" : "rgba(255,255,255,.08)" },
    xaxis: { tickangle: -20, gridcolor: "rgba(0,0,0,0)" },
    legend: { orientation: "h", y: 1.12, x: 0 }
  }), { responsive: true, displaylogo: false });
}

function renderHeatmap() {
  const y = ["Laika", "Komarov"];
  const x = ["TextBlob", "Twitter-RoBERTa"];
  const z = y.map(narrative => x.map(model =>
    sentimentData.find(row => row.narrative === narrative && row.model === model && row.sentiment === "Negative")?.percentage || 0
  ));

  const trace = {
    type: "heatmap",
    x,
    y,
    z,
    colorscale: [
      [0, "#17213d"],
      [0.45, "#8ea0ff"],
      [0.7, "#d7a1ff"],
      [1, "#ff6b8a"]
    ],
    text: z.map(row => row.map(v => `${v.toFixed(2)}%`)),
    texttemplate: "%{text}",
    hovertemplate: "<b>%{y}</b><br>%{x} negative sentiment: %{z:.2f}%<extra></extra>",
    colorbar: { title: "Negative %" }
  };

  Plotly.newPlot("heatmapChart", [trace], plotLayout({
    margin: { l: 75, r: 15, t: 35, b: 55 },
    xaxis: { gridcolor: "rgba(0,0,0,0)" },
    yaxis: { gridcolor: "rgba(0,0,0,0)" }
  }), { responsive: true, displaylogo: false });
}

function renderTable() {
  const q = (tableSearch?.value || "").toLowerCase().trim();
  const tbody = document.getElementById("resultsBody");
  const filtered = sentimentData.filter(row => {
    const hay = `${row.narrative} ${row.model} ${row.model_type} ${row.sentiment} ${row.video}`.toLowerCase();
    return hay.includes(q);
  });

  tbody.innerHTML = filtered.map(row => `
    <tr>
      <td>${row.narrative}</td>
      <td>${row.model}</td>
      <td>${row.model_type}</td>
      <td><span class="sentiment-pill sentiment-${row.sentiment.toLowerCase()}">${row.sentiment}</span></td>
      <td>${fmt(row.count)}</td>
      <td>${row.percentage.toFixed(2)}%</td>
    </tr>
  `).join("");
}

function rerenderAll() {
  renderSingleChart();
  renderGroupedChart();
  renderHeatmap();
  renderTable();
}

narrativeSelect.addEventListener("change", renderSingleChart);
modelSelect.addEventListener("change", renderSingleChart);
switchChart.addEventListener("click", () => {
  chartMode = chartMode === "bar" ? "donut" : "bar";
  switchChart.textContent = chartMode === "bar" ? "Show donut" : "Show bar";
  renderSingleChart();
});
tableSearch.addEventListener("input", renderTable);

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  localStorage.setItem("dh-theme", document.body.classList.contains("light") ? "light" : "dark");
  rerenderAll();
});

if (localStorage.getItem("dh-theme") === "light") {
  document.body.classList.add("light");
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

window.addEventListener("resize", () => {
  ["singleChart", "groupedChart", "heatmapChart"].forEach(id => {
    const node = document.getElementById(id);
    if (node) Plotly.Plots.resize(node);
  });
});

rerenderAll();
