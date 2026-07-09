import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, Paper, TextField, Button, MenuItem, Typography, Stack, Alert, Grid } from '@mui/material';
import RichTextEditor from '../components/RichTextEditor';
import { careersApi } from '../api/content';

const empty = {
  title: '', department: '', location: '', employmentType: 'Full-time',
  description: '', requirements: '', status: 'DRAFT', closingDate: '',
};

export default function CareerEditor() {
  const { id } = useParams();
  const isNew = id === 'new';
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isNew) {
      careersApi.getOne(id).then(({ item }) =>
        setForm({ ...item, closingDate: item.closingDate ? item.closingDate.slice(0, 10) : '' })
      );
    }
  }, [id, isNew]);

  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  const handleSave = async (statusOverride) => {
    setSaving(true);
    setError('');
    const payload = {
      ...form,
      ...(statusOverride && { status: statusOverride }),
      closingDate: form.closingDate ? new Date(form.closingDate).toISOString() : null,
    };
    try {
      if (isNew) {
        const { item } = await careersApi.create(payload);
        navigate(`/careers/${item.id}`, { replace: true });
      } else {
        await careersApi.update(id, payload);
      }
      navigate('/careers');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save role');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box maxWidth={900}>
      <Typography variant="h5" mb={2}>{isNew ? 'New job posting' : 'Edit job posting'}</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Paper sx={{ p: 3 }}>
        <Stack spacing={2.5}>
          <TextField label="Job title" value={form.title} onChange={(e) => set('title')(e.target.value)} required />
          <Grid container spacing={2}>
            <Grid item xs={12} sm={4}>
              <TextField
                label="Department" fullWidth value={form.department || ''}
                onChange={(e) => set('department')(e.target.value)}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                label="Location" fullWidth value={form.location || ''}
                onChange={(e) => set('location')(e.target.value)}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                label="Employment type" select fullWidth value={form.employmentType || 'Full-time'}
                onChange={(e) => set('employmentType')(e.target.value)}
              >
                {['Full-time', 'Part-time', 'Contract', 'Internship'].map((t) => (
                  <MenuItem key={t} value={t}>{t}</MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>
          <Box>
            <Typography variant="body2" mb={1}>Description</Typography>
            <RichTextEditor value={form.description} onChange={set('description')} />
          </Box>
          <Box>
            <Typography variant="body2" mb={1}>Requirements</Typography>
            <RichTextEditor value={form.requirements} onChange={set('requirements')} />
          </Box>
          <TextField
            label="Closing date" type="date" InputLabelProps={{ shrink: true }}
            value={form.closingDate || ''} onChange={(e) => set('closingDate')(e.target.value)}
          />
          <TextField label="Status" select value={form.status} onChange={(e) => set('status')(e.target.value)}>
            <MenuItem value="DRAFT">Draft</MenuItem>
            <MenuItem value="PUBLISHED">Published</MenuItem>
            <MenuItem value="ARCHIVED">Archived</MenuItem>
          </TextField>
          <Stack direction="row" spacing={2}>
            <Button variant="contained" disabled={saving} onClick={() => handleSave()}>Save</Button>
            <Button variant="outlined" disabled={saving} onClick={() => handleSave('PUBLISHED')}>
              Save & publish
            </Button>
            <Button color="inherit" onClick={() => navigate('/careers')}>Cancel</Button>
          </Stack>
        </Stack>
      </Paper>
    </Box>
  );
}
