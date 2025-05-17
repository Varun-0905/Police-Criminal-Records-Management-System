import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import CriminalRecordsTable from '../components/records/CriminalRecordsTable';
import { criminalService, policeService } from '../services/api';

interface PoliceOfficer {
  pid: number;
  name: string;
}

interface CriminalRecord {
  cid: number;
  name: string;
  criminalacts: string;
  dob: string;
  curloc: string;
  pid: number;
  ttlcases: number;
  addrs: string;
  adstats: string;
}

const CriminalRecords: React.FC = () => {
  const navigate = useNavigate();
  const [records, setRecords] = useState<CriminalRecord[]>([]);
  const [policeOfficers, setPoliceOfficers] = useState<PoliceOfficer[]>([]);

  useEffect(() => {
    loadRecords();
    loadPoliceOfficers();
  }, []);

  const loadRecords = async () => {
    try {
      const data = await criminalService.getAll();
      setRecords(data);
    } catch (error) {
      console.error('Error loading criminal records:', error);
    }
  };

  const loadPoliceOfficers = async () => {
    try {
      const data = await policeService.getAll();
      setPoliceOfficers(data);
    } catch (error) {
      console.error('Error loading police officers:', error);
    }
  };

  // FIX: Navigate to Edit page with record ID instead of Add page
  const handleEdit = (record: CriminalRecord) => {
    navigate(`/edit-criminal-record/${record.cid}`);
  };

  const handleDelete = async (id: number) => {
    try {
      await criminalService.delete(id);
      await loadRecords();
    } catch (error) {
      console.error('Error deleting record:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Criminal Records</h1>
        <button
          onClick={() => navigate('/add-criminal-record')}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add New Record
        </button>
      </div>

      <CriminalRecordsTable
        records={records}
        policeRecords={policeOfficers}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default CriminalRecords;
