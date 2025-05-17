import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PoliceRecordForm from '../components/records/PoliceRecordForm';
import { policeService } from '../services/api'; // Make sure this exists

const AddPoliceRecord: React.FC = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: any) => {
    setIsSubmitting(true);

    try {
      // Call your API service to create the police record
      await policeService.create(data);

      // After successful creation, navigate back to police records page
      navigate('/police-records');
    } catch (error) {
      console.error('Error creating police record:', error);
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate('/police-records');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center">
        <button
          onClick={handleCancel}
          className="mr-4 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none"
          disabled={isSubmitting}
        >
          <ArrowLeft className="h-5 w-5 text-gray-500 dark:text-gray-400" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Add New Police Record</h1>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <PoliceRecordForm
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isSubmitting={isSubmitting} // pass down if your form uses it to disable inputs
        />
      </div>
    </div>
  );
};

export default AddPoliceRecord;
