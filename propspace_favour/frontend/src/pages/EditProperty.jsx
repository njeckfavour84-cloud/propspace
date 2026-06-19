import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Box, Card, CardContent, TextField, Button, Typography,
  Alert, CircularProgress, MenuItem, Select,
  InputLabel, FormControl, FormHelperText
} from '@mui/material';
import api from '../api/axios';
import endpoints from '../api/endpoints';
import useProperty from '../hooks/useProperty';
import StatusMessage from '../components/StatusMessage';
import ImageUploader from '../components/ImageUploader';

const PROPERTY_TYPES = ['Apartment', 'House', 'Studio'];

function EditForm({ property }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: property.title || '',
    description: property.description || '',
    price: property.price || '',
    city: property.city || '',
    country: property.country || '',
    type: property.type || '',
  });
  const [images, setImages] = useState(property.images || []);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  }

  function validate() {
    const e = {};
    if (!form.title.trim()) e.title = 'Title is required';
    if (!form.price) e.price = 'Price is required';
    else if (Number(form.price) <= 0) e.price = 'Price must be greater than 0';
    if (!form.type) e.type = 'Property type is required';
    return e;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setServerError('');
    try {
      const payload = { ...form, price: Number(form.price), images };
      await api.put(endpoints.properties.byId(property._id), payload);
      navigate('/dashboard');
    } catch (err) {
      setServerError(err.response?.data?.message || 'Failed to update listing.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box className="page-container" sx={{ maxWidth: 640, mx: 'auto' }}>
      <Typography variant="h5" fontWeight={700} mb={3}>Edit Listing</Typography>

      <Card>
        <CardContent sx={{ p: 3 }}>
          {serverError && <Alert severity="error" sx={{ mb: 2 }}>{serverError}</Alert>}

          <Box component="form" onSubmit={handleSubmit} noValidate sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              label="Title"
              name="title"
              value={form.title}
              onChange={handleChange}
              error={!!errors.title}
              helperText={errors.title}
              fullWidth
            />
            <TextField
              label="Description"
              name="description"
              value={form.description}
              onChange={handleChange}
              multiline
              rows={3}
              fullWidth
            />
            <TextField
              label="Price (XAF)"
              name="price"
              type="number"
              value={form.price}
              onChange={handleChange}
              error={!!errors.price}
              helperText={errors.price}
              inputProps={{ min: 0 }}
              fullWidth
            />
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextField
                label="City"
                name="city"
                value={form.city}
                onChange={handleChange}
                fullWidth
              />
              <TextField
                label="Country"
                name="country"
                value={form.country}
                onChange={handleChange}
                fullWidth
              />
            </Box>
            <FormControl error={!!errors.type} fullWidth>
              <InputLabel>Property Type</InputLabel>
              <Select
                name="type"
                value={form.type}
                label="Property Type"
                onChange={handleChange}
              >
                {PROPERTY_TYPES.map((t) => (
                  <MenuItem key={t} value={t}>{t}</MenuItem>
                ))}
              </Select>
              {errors.type && <FormHelperText>{errors.type}</FormHelperText>}
            </FormControl>
            <Box>
              <Typography variant="body2" color="text.secondary" mb={1}>
                Property Images
              </Typography>
              <ImageUploader images={images} onChange={setImages} />
            </Box>

            <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
              <Button variant="outlined" fullWidth onClick={() => navigate('/dashboard')}>
                Cancel
              </Button>
              <Button type="submit" variant="contained" fullWidth disabled={loading}>
                {loading ? <CircularProgress size={22} color="inherit" /> : 'Save Changes'}
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

export default function EditProperty() {
  const { id } = useParams();
  const { property, loading, error } = useProperty(id);

  if (loading || error || !property) {
    return (
      <Box className="page-container">
        <StatusMessage loading={loading} error={error} empty={!loading && !error && !property} emptyText="Property not found." />
      </Box>
    );
  }

  return <EditForm property={property} />;
}
