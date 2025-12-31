import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { risk: 'Low', count: 850 },
  { risk: 'Medium', count: 280 },
  { risk: 'High', count: 117 },
];

const AttritionChart = () => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="risk" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="count" fill="#8884d8" name="Employees" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default AttritionChart;
