document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("pipelineBarChart");
  if (!canvas) return;

  const topLabelsPlugin = {
    id: "topLabelsPlugin",
    afterDraw(chart) {
      const { ctx, chartArea, scales } = chart;
      const xScale = scales.x;

      const topLabels = [
        { text: "Lead Discovery", value: 0.6 },
        { text: "DC selected", value: 1.6 },
        { text: "Tox and GMP", value: 2.6 },
        { text: "IND approval", value: 3.6 },
        { text: "FIH", value: 4.6 },
      ];

      ctx.save();
      ctx.fillStyle = "#111";
      ctx.font = "700 15px Arial";
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";

      topLabels.forEach((label) => {
        const x = xScale.getPixelForValue(label.value);
        ctx.fillText(label.text, x, chartArea.top - 18);
      });

      ctx.restore();
    },
  };

  const arrowBarsPlugin = {
    id: "arrowBarsPlugin",
    afterDatasetsDraw(chart) {
      const { ctx } = chart;
      const meta = chart.getDatasetMeta(0);
      const dataset = chart.data.datasets[0];

      ctx.save();

      meta.data.forEach((bar, i) => {
        const props = bar.getProps(["x", "y", "base", "height"], true);

        const left = props.base;
        const right = props.x;
        const centerY = props.y;
        const height = props.height;
        const top = centerY - height / 2;
        const bottom = centerY + height / 2;

        const tip = Math.min(22, Math.max(12, (right - left) * 0.18));

        ctx.fillStyle = dataset.backgroundColor[i];

        ctx.beginPath();
        ctx.moveTo(left, top);
        ctx.lineTo(right - tip, top);
        ctx.lineTo(right, centerY);
        ctx.lineTo(right - tip, bottom);
        ctx.lineTo(left, bottom);
        ctx.closePath();
        ctx.fill();
      });

      ctx.restore();
    },
  };

  new Chart(canvas, {
    type: "bar",
    data: {
      labels: [
        ["MUC-1", "(STn epitope)"],
        ["MUC-1", "(undisclosed)"],
        ["MUC-4", "(undisclosed)"],
        ["H3K27M epitope", "in midline glioma"],
        ["GPCR in solid tumors", "(undisclosed)"],
        ["Fentanyl /", "Carfentanil"],
      ],
      datasets: [
        {
          data: [2.2, 1.15, 0.85, 0.85, 0.6, 2.2],
          backgroundColor: [
            "#63E05E",
            "#BFE0BF",
            "#BFE0BF",
            "#C6E8EA",
            "#C6E8EA",
            "#9CCBD8",
          ],
          borderWidth: 0,
          barThickness: 28,
          categoryPercentage: 0.9,
          barPercentage: 0.95,
        },
      ],
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      layout: {
        padding: {
          top: 70,
          right: 30,
          bottom: 10,
          left: 10,
        },
      },
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          enabled: false,
        },
      },
      scales: {
        x: {
          min: 0,
          max: 5,
          display: false,
          grid: {
            display: false,
          },
          border: {
            display: false,
          },
          stacked: false,
        },
        y: {
          offset: true,
          grid: {
            display: false,
            drawBorder: false,
            drawTicks: false,
          },
          border: {
            display: false,
          },
          ticks: {
            color: (ctx) => {
              const i = ctx.index;
              if (i === 0) return "#56D94F";
              if (i === 1 || i === 2) return "#9EDB9D";
              if (i === 3 || i === 4) return "#9ADFE8";
              return "#7EC6DA";
            },
            font: {
              size: 13,
              weight: "700",
            },
            padding: 12,
          },
        },
      },
    },
    plugins: [topLabelsPlugin, arrowBarsPlugin],
  });
});
