import { useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  AppBar,
  Toolbar,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import KPICards from '../components/KPICards.tsx';
import EmployeeTable from '../components/EmployeeTable.tsx';
import DepartmentChart from '../components/DepartmentChart.tsx';
import AttritionChart from '../components/AttritionChart.tsx';
import SalaryChart from '../components/SalaryChart.tsx';

const Dashboard = () => {
  const [department, setDepartment] = useState<string>('all');
  const [location, setLocation] = useState<string>('all');

  const handleDepartmentChange = (event: SelectChangeEvent) => {
    setDepartment(event.target.value);
  };

  const handleLocationChange = (event: SelectChangeEvent) => {
    setLocation(event.target.value);
  };

  return (
    <Box sx={{ flexGrow: 1, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppBar position="sticky" elevation={1}>
        <Toolbar>
          <DashboardIcon sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            HR Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth={false} sx={{ mt: 2, mb: 2, px: { xs: 2, md: 3 }, flex: 1 }}>
        {/* Filters */}
        <Paper sx={{ p: 2.5, mb: 2, borderRadius: 2 }}>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <FormControl fullWidth>
                <InputLabel>Department</InputLabel>
                <Select
                  value={department}
                  label="Department"
                  onChange={handleDepartmentChange}
                >
                  <MenuItem value="all">All Departments</MenuItem>
                  <MenuItem value="engineering">Engineering</MenuItem>
                  <MenuItem value="sales">Sales</MenuItem>
                  <MenuItem value="marketing">Marketing</MenuItem>
                  <MenuItem value="hr">HR</MenuItem>
                  <MenuItem value="finance">Finance</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <FormControl fullWidth>
                <InputLabel>Location</InputLabel>
                <Select
                  value={location}
                  label="Location"
                  onChange={handleLocationChange}
                >
                  <MenuItem value="all">All Locations</MenuItem>
                  <MenuItem value="new-york">New York</MenuItem>
                  <MenuItem value="san-francisco">San Francisco</MenuItem>
                  <MenuItem value="london">London</MenuItem>
                  <MenuItem value="singapore">Singapore</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Paper>

        {/* KPI Cards */}
        <KPICards department={department} location={location} />

        {/* Charts */}
        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid size={{ xs: 12, lg: 4 }}>
            <Paper sx={{ p: 2.5, height: '100%', minHeight: 380, borderRadius: 2 }}>
              <Typography variant="h6" gutterBottom>
                Department Distribution
              </Typography>
              <DepartmentChart />
            </Paper>
          </Grid>
          <Grid size={{ xs: 12, lg: 4 }}>
            <Paper sx={{ p: 2.5, height: '100%', minHeight: 380, borderRadius: 2 }}>
              <Typography variant="h6" gutterBottom>
                Attrition Risk
              </Typography>
              <AttritionChart />
            </Paper>
          </Grid>
          <Grid size={{ xs: 12, lg: 4 }}>
            <Paper sx={{ p: 2.5, height: '100%', minHeight: 380, borderRadius: 2 }}>
              <Typography variant="h6" gutterBottom>
                Salary vs Experience
              </Typography>
              <SalaryChart />
            </Paper>
          </Grid>
        </Grid>

        {/* Employee Table */}
        <Paper sx={{ p: 2.5, borderRadius: 2 }}>
          <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
            Employee Details
          </Typography>
          <EmployeeTable department={department} location={location} />
        </Paper>
      </Container>
    </Box>
  );
};

export default Dashboard;
