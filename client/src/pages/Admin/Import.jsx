import { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { api } from '../../services/api.js';
import Button from '../../components/ui/Button.jsx';

export default function Import() {
  const { token } = useAuth();
  const [result, setResult] = useState(null);

  async function onChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const form = new FormData();
    form.append('file', file);
    const { data } = await api(token).post('/admin/students/import', form, { headers: { 'Content-Type': 'multipart/form-data' } });
    setResult(data);
  }

  return (
    <div className="container-page py-8">
      <h3 className="heading-hero mb-1">Import Students (CSV/XLSX)</h3>
      <p className="text-sm subtle mb-3">
        Upload a CSV/XLSX with columns: name, email, department, college, graduationYear. We will validate and import the records.
      </p>
      <div className="flex items-center gap-3">
        <input className="input" type="file" accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel" onChange={onChange} />
        <Button variant="outline" onClick={() => {}}>Upload</Button>
      </div>
      {result && (
        <p className="mt-4 subtle">Imported {result.created} of {result.total}</p>
      )}
    </div>
  );
}


