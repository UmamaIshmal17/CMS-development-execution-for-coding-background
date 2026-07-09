import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, Paper, TextField, Button, MenuItem, Typography, Stack, Alert } from '@mui/material';
import RichTextEditor from '../components/RichTextEditor';
import ImageUploader from '../components/ImageUploader';
import { servicesApi } from '../api/content';

const empty = { title: '', summary: '', content: '', iconUrl: '', coverImageUrl: '', order: 0, status: 'DRAFT' };

export default function ServiceEditor() {
  const { id } = useParams();
  const isNew = id === 'new';
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isNew) servicesApi.getOne(id).then(({ item }) => setForm(item));
  }, [id, isNew]);

  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  const handleSave = async (statusOverride) => {
    setSaving(true);
    setError('');
    const payload = { ...form, ...(statusOverride && { status: statusOverride }) };
    try {
      if (isNew) {
        const { item } = await servicesApi.create(payload);
        navigate(`/services/${item.id}`, { replace: true });
      } else {
        await servicesApi.update(id, payload);
      }
      navigate('/services');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save service');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box maxWidth={900}>
      <Typography variant="h5" mb={2}>{isNew ? 'New service' : 'Edit service'}</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Paper sx={{ p: 3 }}>
        <Stack spacing={2.5}>
          <TextField label="Title" value={form.title} onChange={(e) => set('title')(e.target.value)} required />
          <TextField
            label="Summary"
            value={form.summary || ''}
            onChange={(e) => set('summary')(e.target.value)}
            multiline
            minRows={2}
          />
          <Box>
            <Typography variant="body2" mb={1}>Content</Typography>
            <RichTextEditor value={form.content} onChange={set('content')} />
          </Box>
          <ImageUploader label="Icon" value={form.iconUrl} onChange={set('iconUrl')} />
          <ImageUploader label="Cover image" value={form.coverImageUrl} onChange={set('coverImageUrl')} />
          <TextField
            label="Display order"
            type="number"
            value={form.order}
            onChange={(e) => set('order')(Number(e.target.value))}
            helperText="Lower numbers appear first on the public site"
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
            <Button color="inherit" onClick={() => navigate('/services')}>Cancel</Button>
          </Stack>
        </Stack>
      </Paper>
    </Box>
  );
}
