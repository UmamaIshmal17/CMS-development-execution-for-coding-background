import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Box, Paper, TextField, Button, MenuItem, Typography, Stack, Chip, Alert,
} from '@mui/material';
import RichTextEditor from '../components/RichTextEditor';
import ImageUploader from '../components/ImageUploader';
import { blogApi } from '../api/content';

const empty = { title: '', excerpt: '', content: '', coverImageUrl: '', tags: [], status: 'DRAFT' };

export default function BlogEditor() {
  const { id } = useParams();
  const isNew = id === 'new';
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [tagInput, setTagInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isNew) blogApi.getOne(id).then(({ item }) => setForm(item));
  }, [id, isNew]);

  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  const addTag = () => {
    if (tagInput.trim() && !form.tags.includes(tagInput.trim())) {
      setForm((f) => ({ ...f, tags: [...f.tags, tagInput.trim()] }));
    }
    setTagInput('');
  };

  const handleSave = async (statusOverride) => {
    setSaving(true);
    setError('');
    const payload = { ...form, ...(statusOverride && { status: statusOverride }) };
    try {
      if (isNew) {
        const { item } = await blogApi.create(payload);
        navigate(`/blog/${item.id}`, { replace: true });
      } else {
        await blogApi.update(id, payload);
      }
      navigate('/blog');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save post');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box maxWidth={900}>
      <Typography variant="h5" mb={2}>{isNew ? 'New blog post' : 'Edit blog post'}</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Paper sx={{ p: 3 }}>
        <Stack spacing={2.5}>
          <TextField label="Title" value={form.title} onChange={(e) => set('title')(e.target.value)} required />
          <TextField
            label="Excerpt"
            value={form.excerpt || ''}
            onChange={(e) => set('excerpt')(e.target.value)}
            multiline
            minRows={2}
            helperText="Short summary shown in blog listings"
          />
          <Box>
            <Typography variant="body2" mb={1}>Content</Typography>
            <RichTextEditor value={form.content} onChange={set('content')} />
          </Box>
          <ImageUploader value={form.coverImageUrl} onChange={set('coverImageUrl')} />
          <Box>
            <Typography variant="body2" mb={1}>Tags</Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" mb={1}>
              {form.tags.map((tag) => (
                <Chip
                  key={tag}
                  label={tag}
                  onDelete={() => setForm((f) => ({ ...f, tags: f.tags.filter((t) => t !== tag) }))}
                />
              ))}
            </Stack>
            <TextField
              size="small"
              placeholder="Add a tag and press Enter"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
            />
          </Box>
          <TextField label="Status" select value={form.status} onChange={(e) => set('status')(e.target.value)}>
            <MenuItem value="DRAFT">Draft</MenuItem>
            <MenuItem value="PUBLISHED">Published</MenuItem>
            <MenuItem value="ARCHIVED">Archived</MenuItem>
          </TextField>

          <Stack direction="row" spacing={2}>
            <Button variant="contained" disabled={saving} onClick={() => handleSave()}>
              Save
            </Button>
            <Button variant="outlined" disabled={saving} onClick={() => handleSave('PUBLISHED')}>
              Save & publish
            </Button>
            <Button color="inherit" onClick={() => navigate('/blog')}>Cancel</Button>
          </Stack>
        </Stack>
      </Paper>
    </Box>
  );
}
