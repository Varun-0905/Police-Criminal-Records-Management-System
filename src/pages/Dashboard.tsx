import React, { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import DashboardStats from '../components/dashboard/DashboardStats';
import RecentActivities from '../components/dashboard/RecentActivities';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface Activity {
  id: number;
  type: string;
  action: string;
  name: string;
  timestamp: string;
}

const Dashboard: React.FC = () => {
  const [policeCount, setPoliceCount] = useState(0);
  const [criminalCount, setCriminalCount] = useState(0);
  const [activeCount, setActiveCount] = useState(0);
  const [solvedCount, setSolvedCount] = useState(0);
  const [activities, setActivities] = useState<Activity[]>([]);

  const fetchData = async () => {
    try {
      const policeRes = await fetch('http://localhost:3000/api/police');
      const criminalRes = await fetch('http://localhost:3000/api/criminals');

      const police = await policeRes.json();
      const criminals = await criminalRes.json();

      setPoliceCount(police.length);
      setCriminalCount(criminals.length);

      const active = criminals.filter((c: any) => c.adstats !== 'solved').length;
      setActiveCount(active);
      setSolvedCount(criminals.length - active);

      const policeActivities = police.map((p: any) => ({
        id: p.pid,
        type: 'police',
        action: `Police record: ${p.name}`,
        name: p.name,
        timestamp: new Date().toISOString(),
      }));

      const criminalActivities = criminals.map((c: any) => ({
        id: c.cid,
        type: 'criminal',
        action: `Criminal record: ${c.name}`,
        name: c.name,
        timestamp: new Date().toISOString(),
      }));

      setActivities([...policeActivities, ...criminalActivities]);
    } catch (error) {
      console.error('Dashboard fetch error:', error);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const chartData = {
    labels: ['Police Officers', 'Criminal Records', 'Active Cases', 'Solved Cases'],
    datasets: [
      {
        label: 'Count',
        data: [policeCount, criminalCount, activeCount, solvedCount],
        backgroundColor: [
          'rgba(59, 130, 246, 0.7)',
          'rgba(139, 92, 246, 0.7)',
          'rgba(245, 158, 11, 0.7)',
          'rgba(34, 197, 94, 0.7)',
        ],
        borderColor: [
          'rgba(59, 130, 246, 1)',
          'rgba(139, 92, 246, 1)',
          'rgba(245, 158, 11, 1)',
          'rgba(34, 197, 94, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: 'System Overview',
        color: '#1e293b',
        font: { size: 16 },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { precision: 0 },
      },
    },
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>

      <DashboardStats
        policeCount={policeCount}
        criminalCount={criminalCount}
        activeCount={activeCount}
        solvedCount={solvedCount}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <Bar data={chartData} options={chartOptions} />
        </div>

        <div className="lg:col-span-1">
          <RecentActivities activities={activities} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
