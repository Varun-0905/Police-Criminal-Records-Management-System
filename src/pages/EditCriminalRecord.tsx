import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import CriminalRecordForm from '../components/records/CriminalRecordForm';
import { criminalService, policeService } from '../services/api';

interface PoliceOfficer {
  pid: number;
  name: string;
}

interface CriminalRecordData {
  name: string;
  criminalacts: string;
  dob: string;
  curloc: string;
  pid: number;
  ttlcases: number;
  addrs: string;
  adstats: string;
}

const EditCriminalRecord: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [policeOfficers, setPoliceOfficers] = useState<PoliceOfficer[]>([]);
  const [recordData, setRecordData] = useState<CriminalRecordData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchPoliceOfficers() {
      try {
        const response = await fetch('http://localhost:3000/api/police');
        if (!response.ok) {
          throw new Error(`Failed to fetch police officers: ${response.statusText}`);
        }
        const data: PoliceOfficer[] = await response.json();
        setPoliceOfficers(data);
      } catch (error: any) {
        setFetchError(error.message || 'Unknown error occurred');
      }
    }

    async function fetchRecord() {
      try {
        if (!id) throw new Error('No ID provided');
        const response = await fetch(`http://localhost:3000/api/criminals/${id}`);
        if (!response.ok) {
          throw new Error(`Failed to fetch criminal record: ${response.statusText}`);
        }
        const data = await response.json();
        setRecordData(data);
      } catch (error: any) {
        setFetchError(error.message || 'Unknown error occurred');
      }
    }

    fetchPoliceOfficers();
    fetchRecord();
  }, [id]);

  const handleSubmit = async (data: CriminalRecordData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch(`http://localhost:3000/api/criminals/${id}`, {
        method: 'PUT', // or PATCH depending on your backend
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.message || 'Failed to update criminal record');
      }

      navigate('/criminal-records');
    } catch (error: any) {
      alert(`Error updating criminal record: ${error.message || error}`);
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate('/criminal-records');
  };

  if (fetchError) {
    return <div className="text-red-500">Error: {fetchError}</div>;
  }

  if (!recordData) {
    return <div>Loading...</div>;
  }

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
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Edit Criminal Record</h1>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <CriminalRecordForm
          policeOfficers={policeOfficers}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isSubmitting={isSubmitting}
          initialData={recordData}
        />
      </div>
    </div>
  );
};

export default EditCriminalRecord;
