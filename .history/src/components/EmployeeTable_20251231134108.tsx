import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Avatar,
} from '@mui/material';

interface EmployeeTableProps {
  department: string;
  location: string;
}

interface Employee {
  id: number;
  name: string;
  department: string;
  location: string;
  tenure: number;
  salary: number;
  risk: 'Low' | 'Medium' | 'High';
}

const mockEmployees: Employee[] = [
  { id: 1, name: 'John Smith', department: 'Engineering', location: 'New York', tenure: 5, salary: 95000, risk: 'Low' },
  { id: 2, name: 'Sarah Johnson', department: 'Sales', location: 'San Francisco', tenure: 3, salary: 78000, risk: 'Medium' },
  { id: 3, name: 'Michael Chen', department: 'Engineering', location: 'Singapore', tenure: 7, salary: 115000, risk: 'Low' },
  { id: 4, name: 'Emily Davis', department: 'Marketing', location: 'London', tenure: 2, salary: 68000, risk: 'High' },
  { id: 5, name: 'David Wilson', department: 'Finance', location: 'New York', tenure: 6, salary: 92000, risk: 'Low' },
  { id: 6, name: 'Lisa Anderson', department: 'HR', location: 'San Francisco', tenure: 4, salary: 72000, risk: 'Medium' },
  { id: 7, name: 'Robert Taylor', department: 'Engineering', location: 'New York', tenure: 8, salary: 125000, risk: 'Low' },
  { id: 8, name: 'Jessica Martinez', department: 'Sales', location: 'London', tenure: 1, salary: 55000, risk: 'High' },
];

const getRiskColor = (risk: string) => {
  switch (risk) {
    case 'Low':
      return 'success';
    case 'Medium':
      return 'warning';
    case 'High':
      return 'error';
    default:
      return 'default';
  }
};

const EmployeeTable = ({ department, location }: EmployeeTableProps) => {
  // Filter employees based on selected filters
  const filteredEmployees = mockEmployees.filter((emp) => {
    const deptMatch = department === 'all' || emp.department.toLowerCase() === department.toLowerCase();
    const locMatch = location === 'all' || emp.location.toLowerCase().replace(' ', '-') === location.toLowerCase();
    return deptMatch && locMatch;
  });

  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Employee</TableCell>
            <TableCell>Department</TableCell>
            <TableCell>Location</TableCell>
            <TableCell align="right">Tenure (Years)</TableCell>
            <TableCell align="right">Salary</TableCell>
            <TableCell align="center">Risk</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {filteredEmployees.map((employee) => (
            <TableRow 
              key={employee.id} 
              hover
              sx={{ '&:hover': { backgroundColor: 'action.hover', cursor: 'pointer' } }}
            >
              <TableCell>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Avatar sx={{ bgcolor: '#1976d2' }}>
                    {employee.name.split(' ').map(n => n[0]).join('')}
                  </Avatar>
                  {employee.name}
                </div>
              </TableCell>
              <TableCell>{employee.department}</TableCell>
              <TableCell>{employee.location}</TableCell>
              <TableCell align="right">{employee.tenure}</TableCell>
              <TableCell align="right">${employee.salary.toLocaleString()}</TableCell>
              <TableCell align="center">
                <Chip
                  label={employee.risk}
                  color={getRiskColor(employee.risk) as any}
                  size="small"
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default EmployeeTable;
