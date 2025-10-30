import Button from '../../components/ui/Button.jsx';

export default function Reports() {
  function downloadStudents() {
    window.location.href = '/api/admin/reports/students.xlsx';
  }
  return (
    <div className="container-page py-8">
      <h3 className="heading-hero mb-1">Reports</h3>
      <p className="text-sm subtle mb-3">
        Generate exports for further analysis. Student report includes profile and academic attributes.
      </p>
      <Button onClick={downloadStudents}>Download Students Report (XLSX)</Button>
    </div>
  );
}


