import React from 'react';
import {
  Users,
  FileText,
  AlertTriangle,
  CheckCircle,
} from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon, color }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
            {title}
          </p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">
            {value}
          </p>
        </div>
        <div className={`p-3 rounded-full ${color}`} aria-label={`${title} icon`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

interface DashboardStatsProps {
  policeCount: number;
  criminalCount: number;
  activeCount: number;
  solvedCount: number;
}

const DashboardStats: React.FC<DashboardStatsProps> = ({
  policeCount,
  criminalCount,
  activeCount,
  solvedCount,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatsCard
        title="Total Police Personnel"
        value={policeCount}
        icon={<Users className="h-6 w-6 text-white" />}
        color="bg-blue-500"
      />
      <StatsCard
        title="Total Criminal Records"
        value={criminalCount}
        icon={<FileText className="h-6 w-6 text-white" />}
        color="bg-purple-500"
      />
      <StatsCard
        title="Active Cases"
        value={activeCount}
        icon={<AlertTriangle className="h-6 w-6 text-white" />}
        color="bg-amber-500"
      />
      <StatsCard
        title="Solved Cases"
        value={solvedCount}
        icon={<CheckCircle className="h-6 w-6 text-white" />}
        color="bg-green-500"
      />
    </div>
  );
};

export default DashboardStats;
