import React from 'react';
import { useForm } from 'react-hook-form';

interface CriminalRecord {
  cid?: number;
  name: string;
  criminalacts: string;
  dob: string;
  curloc: string;
  pid: number;
  ttlcases: number;
  addrs: string;
  adstats: string;
}

interface PoliceOfficer {
  pid: number;
  name: string;
}

interface CriminalRecordFormProps {
  initialData?: CriminalRecord;
  policeOfficers: PoliceOfficer[];
  onSubmit: (data: CriminalRecord) => void;
  onCancel: () => void;
}

const defaultValues: CriminalRecord = {
  name: '',
  criminalacts: '',
  dob: '',
  curloc: '',
  pid: 0,
  ttlcases: 0,
  addrs: '',
  adstats: 'Alive',
};

const CriminalRecordForm: React.FC<CriminalRecordFormProps> = ({
  initialData,
  policeOfficers,
  onSubmit,
  onCancel,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<CriminalRecord>({
    defaultValues: initialData || defaultValues,
  });

  React.useEffect(() => {
    if (initialData?.dob) {
      const formatted = new Date(initialData.dob).toISOString().split('T')[0];
      setValue('dob', formatted);
    }
  }, [initialData, setValue]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="form-label">Full Name</label>
          <input
            id="name"
            type="text"
            className="form-input"
            {...register('name', { required: 'Name is required' })}
          />
          {errors.name && <p className="form-error">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="criminalacts" className="form-label">Criminal Acts</label>
          <input
            id="criminalacts"
            type="text"
            className="form-input"
            {...register('criminalacts', { required: 'Criminal acts are required' })}
          />
          {errors.criminalacts && <p className="form-error">{errors.criminalacts.message}</p>}
        </div>

        <div>
          <label htmlFor="dob" className="form-label">Date of Birth</label>
          <input
            id="dob"
            type="date"
            className="form-input"
            {...register('dob', { required: 'Date of birth is required' })}
          />
          {errors.dob && <p className="form-error">{errors.dob.message}</p>}
        </div>

        <div>
          <label htmlFor="curloc" className="form-label">Current Location</label>
          <input
            id="curloc"
            type="text"
            className="form-input"
            {...register('curloc', { required: 'Current location is required' })}
          />
          {errors.curloc && <p className="form-error">{errors.curloc.message}</p>}
        </div>

        <div>
          <label htmlFor="pid" className="form-label">Assigned Police Officer</label>
          <select
            id="pid"
            className="form-input"
            {...register('pid', { required: 'Police officer is required', valueAsNumber: true })}
          >
            <option value="">Select an officer</option>
            {policeOfficers.map((officer) => (
              <option key={officer.pid} value={officer.pid}>
                {officer.name}
              </option>
            ))}
          </select>
          {errors.pid && <p className="form-error">{errors.pid.message}</p>}
        </div>

        <div>
          <label htmlFor="ttlcases" className="form-label">Total Cases</label>
          <input
            id="ttlcases"
            type="number"
            className="form-input"
            {...register('ttlcases', {
              valueAsNumber: true,
              min: { value: 1, message: 'Total cases must be at least 1' },
            })}
          />
          {errors.ttlcases && <p className="form-error">{errors.ttlcases.message}</p>}
        </div>

        <div>
          <label htmlFor="addrs" className="form-label">Address</label>
          <input
            id="addrs"
            type="text"
            className="form-input"
            {...register('addrs')}
          />
        </div>

        <div>
          <label htmlFor="adstats" className="form-label">Status</label>
          <select
            id="adstats"
            className="form-input"
            {...register('adstats')}
          >
            <option value="Alive">Alive</option>
            <option value="Dead">Dead</option>
          </select>
        </div>
      </div>

      <div className="flex justify-end space-x-4">
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancel
        </button>
        <button type="submit" className="btn-primary">
          {initialData ? 'Update Record' : 'Create Record'}
        </button>
      </div>
    </form>
  );
};

export default CriminalRecordForm;
