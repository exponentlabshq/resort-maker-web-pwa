import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

interface PortfolioChartProps {
  totalStaked: number;
}

function PortfolioChart({ totalStaked }: PortfolioChartProps) {
  // Generate mock historical data based on current stake
  const generateHistoricalData = () => {
    const days = 30;
    const data = [];
    const baseValue = totalStaked * 0.7; // Start at 70% of current value

    for (let i = 0; i < days; i++) {
      const growth = (totalStaked - baseValue) * (i / (days - 1));
      const randomVariation = (Math.random() - 0.5) * (totalStaked * 0.05);
      data.push(Math.max(0, baseValue + growth + randomVariation));
    }
    return data;
  };

  const labels = Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (29 - i));
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  });

  const data = {
    labels,
    datasets: [
      {
        label: "Portfolio Value (RESORT)",
        data: generateHistoricalData(),
        borderColor: "rgb(34, 197, 94)",
        backgroundColor: "rgba(34, 197, 94, 0.1)",
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 6,
        pointHoverBackgroundColor: "rgb(34, 197, 94)",
        pointHoverBorderColor: "white",
        pointHoverBorderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        titleColor: "white",
        bodyColor: "white",
        borderColor: "rgb(34, 197, 94)",
        borderWidth: 1,
        padding: 12,
        displayColors: false,
        callbacks: {
          label: (context: any) => `${context.parsed.y.toFixed(2)} RESORT`,
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
          drawBorder: false,
        },
        ticks: {
          color: "rgb(115, 115, 115)",
          maxRotation: 0,
          autoSkipPadding: 20,
        },
      },
      y: {
        grid: {
          color: "rgba(115, 115, 115, 0.1)",
          drawBorder: false,
        },
        ticks: {
          color: "rgb(115, 115, 115)",
          callback: (value: any) => `${value.toLocaleString()}`,
        },
      },
    },
    interaction: {
      intersect: false,
      mode: "index" as const,
    },
  };

  return (
    <div className="h-64 w-full">
      <Line data={data} options={options} />
    </div>
  );
}

export default PortfolioChart;
