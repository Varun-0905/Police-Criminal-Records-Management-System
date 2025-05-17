import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import CriminalRecordForm from '../components/records/CriminalRecordForm';

interface PoliceOfficer {
  pid: number;
  name: string;
}

interface CriminalRecordData {
  name: string;
  criminalacts: string;
  dob: string;
  curloc: string;
  pid: number; // police officer id
  ttlcases: number;
  addrs: string;
  adstats: string;
}

const AddCriminalRecord: React.FC = () => {
  const navigate = useNavigate();
  const [policeOfficers, setPoliceOfficers] = useState<PoliceOfficer[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch police officers from backend API
    async function fetchPoliceOfficers() {
      try {
        const response = await fetch('http://localhost:3000/api/police');
        if (!response.ok) {
          throw new Error(`Failed to fetch police officers: ${response.statusText}`);
        }
        const data: PoliceOfficer[] = await response.json();
        setPoliceOfficers(data.map(p => ({ pid: p.pid, name: p.name })));
      } catch (error: any) {
        console.error(error);
        setFetchError(error.message || 'Unknown error occurred');
      }
    }

    fetchPoliceOfficers();
  }, []);

  const handleSubmit = async (data: CriminalRecordData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch('http://localhost:3000/api/criminals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.message || 'Failed to create criminal record');
      }

      // Success: navigate to criminal records list
      navigate('/criminal-records');
    } catch (error: any) {
      console.error('Error creating criminal record:', error);
      alert(`Error creating criminal record: ${error.message || error}`);
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate('/criminal-records');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center">
        <button
          onClick={() => navigate('/criminal-records')}
          className="mr-4 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none"
          aria-label="Go back"
        >
          <ArrowLeft className="h-5 w-5 text-gray-500 dark:text-gray-400" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Add New Criminal Record</h1>
      </div>

      {fetchError ? (
        <div className="text-red-500">Error loading police officers: {fetchError}</div>
      ) : (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <CriminalRecordForm
            policeOfficers={policeOfficers}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            isSubmitting={isSubmitting}
          />
        </div>
      )}
    </div>
  );
};

export default AddCriminalRecord;
