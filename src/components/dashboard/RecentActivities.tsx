import React from 'react';
import { format } from 'date-fns';
import { User, FileText, Clock } from 'lucide-react';

interface Activity {
  id: number;
  type: 'police' | 'criminal';
  action: string;
  name: string;
  timestamp: string;
}

interface RecentActivitiesProps {
  activities: Activity[];
}

const getActivityIcon = (type: Activity['type']) => {
  switch (type) {
    case 'police':
      return <User className="h-5 w-5 text-blue-500" aria-label="Police activity" />;
    case 'criminal':
      return <FileText className="h-5 w-5 text-purple-500" aria-label="Criminal activity" />;
    default:
      return <Clock className="h-5 w-5 text-gray-500" aria-label="Other activity" />;
  }
};

const formatDate = (dateString: string) => {
  try {
    return format(new Date(dateString), 'MMM dd, yyyy • h:mm a');
  } catch {
    return dateString;
  }
};

const RecentActivities: React.FC<RecentActivitiesProps> = ({ activities }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Recent Activities</h2>
      <div className="space-y-6">
        {activities.length > 0 ? (
          activities.map((activity, index) => (
            <div key={activity.id ?? index} className="flex items-start">
              <div className="flex-shrink-0 mr-4">
                {getActivityIcon(activity.type)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white break-words">{activity.action}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 break-words">{activity.name}</p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{formatDate(activity.timestamp)}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 dark:text-gray-400 text-center py-4">No recent activities</p>
        )}
      </div>
    </div>
  );
};

export default RecentActivities;
