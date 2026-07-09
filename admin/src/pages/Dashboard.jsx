import { useEffect, useState } from 'react';
import { Box, Grid, Paper, Typography } from '@mui/material';
import ArticleIcon from '@mui/icons-material/Article';
import DesignServicesIcon from '@mui/icons-material/DesignServices';
import WorkIcon from '@mui/icons-material/Work';
import { blogApi, servicesApi, careersApi } from '../api/content';
import { useAuth } from '../context/AuthContext';

const StatCard = ({ icon, label, value, color }) => (
  <Paper sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
    <Box
      sx={{
        width: 48, height: 48, borderRadius: 2, display: 'flex', alignItems: 'center',
        justifyContent: 'center', bgcolor: `${color}.main`, color: '#fff',
      }}
    >
      {icon}
    </Box>
    <Box>
      <Typography variant="h5" fontWeight={700}>{value}</Typography>
      <Typography variant="body2" color="text.secondary">{label}</Typography>
    </Box>
  </Paper>
);

export default function Dashboard() {
  const { user } = useAuth();
  const [counts, setCounts] = useState({ blog: 0, services: 0, careers: 0 });

  useEffect(() => {
    Promise.all([blogApi.list({ pageSize: 1 }), servicesApi.list({ pageSize: 1 }), careersApi.list({ pageSize: 1 })])
      .then(([blog, services, careers]) =>
        setCounts({ blog: blog.total, services: services.total, careers: careers.total })
      )
      .catch(() => {});
  }, []);

  return (
    <Box>
      <Typography variant="h5" mb={0.5}>Welcome back, {user?.name}</Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Here's what's happening across your site content.
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={4}>
          <StatCard icon={<ArticleIcon />} label="Blog posts" value={counts.blog} color="primary" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard icon={<DesignServicesIcon />} label="Services" value={counts.services} color="secondary" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard icon={<WorkIcon />} label="Open roles" value={counts.careers} color="success" />
        </Grid>
      </Grid>
    </Box>
  );
}
