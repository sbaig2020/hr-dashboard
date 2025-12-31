import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { experience: 1, salary: 55000 },
  { experience: 2, salary: 62000 },
  { experience: 3, salary: 70000 },
  { experience: 4, salary: 78000 },
  { experience: 5, salary: 85000 },
  { experience: 6, salary: 92000 },
  { experience: 7, salary: 98000 },
  { experience: 8, salary: 105000 },
  { experience: 9, salary: 112000 },
  { experience: 10, salary: 120000 },
  { experience: 2, salary: 60000 },
  { experience: 3, salary: 68000 },
  { experience: 5, salary: 82000 },
  { experience: 7, salary: 95000 },
];

const SalaryChart = () => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
        <CartesianGrid />
        <XAxis type="number" dataKey="experience" name="Years" unit=" yrs" />
        <YAxis type="number" dataKey="salary" name="Salary" unit="$" />
        <Tooltip cursor={{ strokeDasharray: '3 3' }} />
        <Scatter name="Employees" data={data} fill="#8884d8" />
      </ScatterChart>
    </ResponsiveContainer>
  );
};

export default SalaryChart;
