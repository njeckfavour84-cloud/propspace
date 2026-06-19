import { useState, useRef } from 'react';
import { Box, Typography, IconButton, CircularProgress, Alert } from '@mui/material';
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';
import CloseIcon from '@mui/icons-material/Close';
import api from '../api/axios';
import endpoints from '../api/endpoints';

export default function ImageUploader({ images, onChange }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  async function handleFileChange(e) {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    setUploading(true);
    setError('');

    try {
      const uploaded = await Promise.all(
        files.map(async (file) => {
          const formData = new FormData();
          formData.append('image', file);
          const res = await api.post(endpoints.upload.property, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
          });
          return res.data.url;
        })
      );
      onChange([...images, ...uploaded]);
    } catch {
      setError('Upload failed. Please try again.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  function removeImage(index) {
    onChange(images.filter((_, i) => i !== index));
  }

  return (
    <Box>
      {error && <Alert severity="error" sx={{ mb: 1 }}>{error}</Alert>}

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 1 }}>
        {images.map((url, i) => (
          <Box
            key={i}
            sx={{ position: 'relative', width: 100, height: 80, borderRadius: 1, overflow: 'hidden' }}
          >
            <Box
              component="img"
              src={url}
              alt={`upload-${i}`}
              sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <IconButton
              size="small"
              onClick={() => removeImage(i)}
              sx={{
                position: 'absolute', top: 2, right: 2,
                backgroundColor: 'rgba(0,0,0,0.55)',
                color: '#fff', p: 0.3,
                '&:hover': { backgroundColor: 'rgba(0,0,0,0.8)' },
              }}
            >
              <CloseIcon sx={{ fontSize: 14 }} />
            </IconButton>
          </Box>
        ))}

        <Box
          onClick={() => !uploading && inputRef.current.click()}
          sx={{
            width: 100, height: 80,
            border: '2px dashed',
            borderColor: 'divider',
            borderRadius: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: uploading ? 'not-allowed' : 'pointer',
            color: 'text.secondary',
            '&:hover': { borderColor: 'primary.main', color: 'primary.main' },
            transition: 'all 0.2s',
          }}
        >
          {uploading
            ? <CircularProgress size={22} />
            : <>
                <AddPhotoAlternateIcon fontSize="small" />
                <Typography variant="caption" mt={0.5}>Add photo</Typography>
              </>
          }
        </Box>
      </Box>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        hidden
        onChange={handleFileChange}
      />
    </Box>
  );
}
