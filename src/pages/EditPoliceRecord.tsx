import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PoliceRecordForm from '../components/records/PoliceRecordForm';
import { policeService } from '../services/api';

const EditPoliceRecord: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [recordData, setRecordData] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchRecord() {
      try {
        if (!id) throw new Error('No ID provided');
        const data = await policeService.getById(Number(id));
        setRecordData(data);
      } catch (error: any) {
        setFetchError(error.message || 'Unknown error occurred');
      }
    }

    fetchRecord();
  }, [id]);

  const handleSubmit = async (data: any) => {
    setIsSubmitting(true);

    try {
      await policeService.update(Number(id), data);
      navigate('/police-records');
    } catch (error: any) {
      alert(`Error updating police record: ${error.message || error}`);
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate('/police-records');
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
          onClick={handleCancel}
          className="mr-4 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none"
          aria-label="Go back"
          disabled={isSubmitting}
        >
          <ArrowLeft className="h-5 w-5 text-gray-500 dark:text-gray-400" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Edit Police Record</h1>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <PoliceRecordForm
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isSubmitting={isSubmitting}
          initialData={recordData}
        />
      </div>
    </div>
  );
};

export default EditPoliceRecord;
