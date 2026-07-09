import { useRef, useState } from 'react';
import { Box, Button, CircularProgress, Typography } from '@mui/material';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import { mediaApi } from '../api/content';

// Uploads an image and reports the resulting URL back to the parent form
export default function ImageUploader({ label = 'Cover image', value, onChange }) {
  const inputRef = useRef();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const { media } = await mediaApi.upload(file);
      onChange(media.url);
    } catch (err) {
      setError(err.response?.data?.error || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <Box>
      <Typography variant="body2" sx={{ mb: 1 }}>{label}</Typography>
      {value && (
        <Box
          component="img"
          src={value}
          alt="preview"
          sx={{ width: '100%', maxWidth: 320, borderRadius: 2, mb: 1, display: 'block' }}
        />
      )}
      <input ref={inputRef} type="file" accept="image/*" hidden onChange={handleFile} />
      <Button
        variant="outlined"
        size="small"
        startIcon={uploading ? <CircularProgress size={16} /> : <UploadFileIcon />}
        onClick={() => inputRef.current.click()}
        disabled={uploading}
      >
        {value ? 'Replace image' : 'Upload image'}
      </Button>
      {error && <Typography color="error" variant="caption" sx={{ display: 'block', mt: 1 }}>{error}</Typography>}
    </Box>
  );
}
