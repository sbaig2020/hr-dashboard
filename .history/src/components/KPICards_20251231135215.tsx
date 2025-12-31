import { Grid, Paper, Typography, Box } from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';

interface KPICardsProps {
  department: string;
  location: string;
}

const KPICards = (_props: KPICardsProps) => {
  // Mock data - in real app, this would be filtered based on props
  const kpis = [
    {
      title: 'Total Employees',
      value: '1,247',
      change: '+5.2%',
      icon: <PeopleIcon fontSize="large" />,
      color: '#1976d2',
    },
    {
      title: 'Avg Tenure (Years)',
      value: '4.3',
      change: '+0.5',
      icon: <TrendingUpIcon fontSize="large" />,
      color: '#2e7d32',
    },
    {
      title: 'Attrition Rate',
      value: '12.8%',
      change: '-2.1%',
      icon: <ExitToAppIcon fontSize="large" />,
      color: '#d32f2f',
    },
    {
      title: 'Avg Salary',
      value: '$85,400',
      change: '+3.8%',
      icon: <AttachMoneyIcon fontSize="large" />,
      color: '#ed6c02',
    },
  ];

  return (
    <Grid container spacing={0} sx={{ mb: 0 }}>
      {kpis.map((kpi, index) => (
        <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={index}>
          <Paper
            sx={{
              p: 2,
              display: 'flex',
              flexDirection: 'column',
              height: 160,
              position: 'relative',
              overflow: 'hidden',
              borderRadius: 0,
              border: 0,
              transition: 'transform 0.2s, box-shadow 0.2s',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: 4,
              },
            }}
          >
            <Box
              sx={{
                position: 'absolute',
                top: -10,
                right: -10,
                opacity: 0.15,
                color: kpi.color,
                fontSize: 80,
              }}
            >
              {kpi.icon}
            </Box>
            <Typography color="text.secondary" variant="body2" gutterBottom>
              {kpi.title}
            </Typography>
            <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>
              {kpi.value}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                mt: 'auto',
                color: kpi.change.startsWith('+') ? 'success.main' : 'error.main',
              }}
            >
              {kpi.change} from last month
            </Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
};

export default KPICards;
