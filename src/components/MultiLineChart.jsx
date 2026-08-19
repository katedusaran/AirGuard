import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';
import '../styles/LineChart.css';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler);

// Series whose label matches an entry here get plotted on the right axis
// instead of the shared left axis. Add more labels here if another
// parameter ever needs its own scale.
const RIGHT_AXIS_LABELS = ['Air Quality'];

export default function MultiLineChart({ labels, series = [], height = 320 }) {
  const hasData = series.some((s) => s.values && s.values.length > 0);

  const data = {
    labels,
    datasets: series.map((s) => {
      const onRightAxis = RIGHT_AXIS_LABELS.includes(s.label);
      return {
        label: s.label,
        data: s.values,
        borderColor: s.color,
        backgroundColor: s.color,
        fill: false,
        borderWidth: 1.75,
        pointRadius: 2.5,
        pointHoverRadius: 4,
        pointBackgroundColor: s.color,
        pointBorderColor: s.color,
        pointBorderWidth: 1,
        pointStyle: 'circle',
        tension: 0.25,
        yAxisID: onRightAxis ? 'yRight' : 'yLeft',
        unit: s.unit || '',
      };
    }),
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: {
        display: true,
        position: 'top',
        align: 'end',
        labels: {
          usePointStyle: true,
          pointStyle: 'circle',
          boxWidth: 7,
          boxHeight: 7,
          color: '#475569',
          font: { size: 11.5, family: 'Inter' },
        },
      },
      tooltip: {
        backgroundColor: '#ffffff',
        titleColor: '#1e293b',
        bodyColor: '#1e293b',
        borderColor: '#e2e8f0',
        borderWidth: 1,
        padding: 10,
        titleFont: { size: 11, family: 'Inter' },
        bodyFont: { size: 11.5, family: 'Inter' },
        callbacks: {
          label: (ctx) => {
            const unit = ctx.dataset.unit || '';
            return `${ctx.dataset.label}: ${ctx.parsed.y}${unit}`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#94a3b8', font: { size: 10.5, family: 'Inter' }, maxTicksLimit: 8 },
        border: { color: '#e2e8f0' },
      },
      yLeft: {
        type: 'linear',
        position: 'left',
        grid: { color: '#f1f5f9' },
        ticks: { color: '#94a3b8', font: { size: 10.5, family: 'Inter' } },
        border: { display: false },
        title: {
          display: true,
          text: 'Temp / Humidity / Heat Index',
          color: '#94a3b8',
          font: { size: 10.5, family: 'Inter' },
        },
      },
      yRight: {
        type: 'linear',
        position: 'right',
        grid: { drawOnChartArea: false },
        ticks: { color: '#94a3b8', font: { size: 10.5, family: 'Inter' } },
        border: { display: false },
        title: {
          display: true,
          text: 'Air Quality (AQI)',
          color: '#94a3b8',
          font: { size: 10.5, family: 'Inter' },
        },
      },
    },
  };

  return (
    <div className="line-chart">
      {!hasData ? (
        <div className="line-chart-empty">No readings available for this period.</div>
      ) : (
        <div style={{ height }}>
          <Line data={data} options={options} />
        </div>
      )}
    </div>
  );
}