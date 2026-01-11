import { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';

const Dashboard = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch('/api/signal');
      const json = await res.json();
      setData(json);
    };
    const interval = setInterval(fetchData, 1000);
    return () => clearInterval(interval);
  }, []);

  const chartData = {
    labels: data.map((d, i) => i),
    datasets: [{
      label: 'Fluorescence Signal',
      data: data.map(d => d.value),
      fill: false,
      borderColor: 'cyan',
    }],
  };

  return (
    <div className="p-4 text-white">
      <h1 className="text-2xl mb-4">NV Center Fluorescence</h1>
      <Line data={chartData} />
    </div>
  );
};

export default Dashboard;
