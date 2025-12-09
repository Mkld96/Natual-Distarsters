import SummaryDashboard from '../SummaryDashboard';

export default function SummaryDashboardExample() {
  // todo: remove mock functionality
  return (
    <div className="max-w-sm">
      <SummaryDashboard 
        selectedCountry={{ name: "Japan", id: "392" }}
        budget={25000000}
      />
    </div>
  );
}
