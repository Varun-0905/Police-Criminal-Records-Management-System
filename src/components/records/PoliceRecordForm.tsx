import React from 'react';
import { useForm } from 'react-hook-form';

interface PoliceRecord {
  pid?: number;
  name: string;
  home: string;
  dob: string;
  dedstat: string;
  missions: number;
  batchno: number;
  trainloc: string;
  mobno: string;
  salary: number;
  post: string;
}

interface PoliceRecordFormProps {
  initialData?: PoliceRecord;
  onSubmit: (data: PoliceRecord) => void;
  onCancel: () => void;
}

const defaultValues: PoliceRecord = {
  name: '',
  home: '',
  dob: '',
  dedstat: 'Alive',
  missions: 0,
  batchno: 1,
  trainloc: '',
  mobno: '',
  salary: 0,
  post: '',
};

const PoliceRecordForm: React.FC<PoliceRecordFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<PoliceRecord>({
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
          <label htmlFor="home" className="form-label">Home Location</label>
          <input
            id="home"
            type="text"
            className="form-input"
            {...register('home', { required: 'Home location is required' })}
          />
          {errors.home && <p className="form-error">{errors.home.message}</p>}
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
          <label htmlFor="dedstat" className="form-label">Status</label>
          <select
            id="dedstat"
            className="form-input"
            {...register('dedstat')}
          >
            <option value="Alive">Alive</option>
            <option value="Dead">Dead</option>
          </select>
        </div>

        <div>
          <label htmlFor="missions" className="form-label">Missions Completed</label>
          <input
            id="missions"
            type="number"
            className="form-input"
            {...register('missions', {
              valueAsNumber: true,
              min: { value: 0, message: 'Missions cannot be negative' },
            })}
          />
          {errors.missions && <p className="form-error">{errors.missions.message}</p>}
        </div>

        <div>
          <label htmlFor="batchno" className="form-label">Batch Number</label>
          <input
            id="batchno"
            type="number"
            className="form-input"
            {...register('batchno', {
              valueAsNumber: true,
              min: { value: 1, message: 'Batch number must be positive' },
            })}
          />
          {errors.batchno && <p className="form-error">{errors.batchno.message}</p>}
        </div>

        <div>
          <label htmlFor="trainloc" className="form-label">Training Location</label>
          <input
            id="trainloc"
            type="text"
            className="form-input"
            {...register('trainloc')}
          />
        </div>

        <div>
          <label htmlFor="mobno" className="form-label">Mobile Number</label>
          <input
            id="mobno"
            type="tel"
            className="form-input"
            {...register('mobno', {
              pattern: {
                value: /^[6-9]\d{9}$/,
                message: 'Enter a valid 10-digit Indian mobile number',
              },
            })}
          />
          {errors.mobno && <p className="form-error">{errors.mobno.message}</p>}
        </div>

        <div>
          <label htmlFor="salary" className="form-label">Salary</label>
          <input
            id="salary"
            type="number"
            className="form-input"
            {...register('salary', {
              valueAsNumber: true,
              min: { value: 0, message: 'Salary cannot be negative' },
            })}
          />
          {errors.salary && <p className="form-error">{errors.salary.message}</p>}
        </div>

        <div>
          <label htmlFor="post" className="form-label">Post/Rank</label>
          <select
            id="post"
            className="form-input"
            {...register('post', { required: 'Post is required' })}
          >
            <option value="">Select a post</option>
            {[
              'DGP', 'CP', 'DCP', 'SSP', 'SP',
              'ADCP', 'ACP', 'SI', 'ASI', 'HC', 'PC',
            ].map((rank) => (
              <option key={rank} value={rank}>{rank}</option>
            ))}
          </select>
          {errors.post && <p className="form-error">{errors.post.message}</p>}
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

export default PoliceRecordForm;
