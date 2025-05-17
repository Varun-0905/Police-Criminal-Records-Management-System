import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PoliceRecordsTable from '../components/records/PoliceRecordsTable';
import { policeService } from '../services/api';

const PoliceRecords: React.FC = () => {
  const navigate = useNavigate();
  const [records, setRecords] = useState<any[]>([]);

  useEffect(() => {
    loadRecords();
  }, []);

  const loadRecords = async () => {
    try {
      const data = await policeService.getAll();
      setRecords(data);
    } catch (error) {
      console.error('Error loading police records:', error);
    }
  };

  // FIX: Navigate to Edit page with record ID instead of Add page
  const handleEdit = (record: any) => {
    navigate(`/edit-police-record/${record.pid}`);
  };

  const handleDelete = async (id: number) => {
    try {
      await policeService.delete(id);
      await loadRecords();
    } catch (error) {
      console.error('Error deleting record:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Police Records</h1>

        <button
          onClick={() => navigate('/add-police-record')}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add New Record
        </button>
      </div>

      <PoliceRecordsTable
        records={records}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default PoliceRecords;
