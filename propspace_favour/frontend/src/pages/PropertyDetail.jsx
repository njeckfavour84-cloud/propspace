import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box, Typography, Chip, Grid, Button,
  Divider, Avatar
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import useProperty from '../hooks/useProperty';
import StatusMessage from '../components/StatusMessage';
import formatXAF from '../utils/formatCurrency';

const FALLBACK_IMAGE = 'https://placehold.co/800x400?text=No+Image';
const SLIDE_INTERVAL = 5000;

export default function PropertyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { property, loading, error } = useProperty(id);
  const [activeIndex, setActiveIndex] = useState(0);
  const timerRef = useRef(null);

  const allImages = property?.images?.length ? property.images : [FALLBACK_IMAGE];

  function startTimer() {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % allImages.length);
    }, SLIDE_INTERVAL);
  }

  useEffect(() => {
    if (allImages.length > 1) startTimer();
    return () => clearInterval(timerRef.current);
  }, [allImages.length]);

  function handleThumbnailClick(index) {
    setActiveIndex(index);
    startTimer();
  }

  if (loading || error || !property) {
    return (
      <Box className="page-container">
        <StatusMessage
          loading={loading}
          error={error}
          empty={!loading && !error && !property}
          emptyText="Property not found."
        />
      </Box>
    );
  }

  const { title, description, price, city, country, type, owner, createdAt } = property;

  return (
    <Box className="page-container">
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)} sx={{ mb: 2 }}>
        Back to listings
      </Button>

      <Grid container spacing={4}>
        <Grid item xs={12} md={7}>
          {/* Main image */}
          <Box
            sx={{
              width: '100%',
              height: { xs: 240, sm: 340, md: 400 },
              borderRadius: 1,
              overflow: 'hidden',
              mb: 1,
            }}
          >
            <Box
              component="img"
              src={allImages[activeIndex]}
              alt={title}
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'opacity 0.4s ease',
              }}
            />
          </Box>

          {/* Thumbnail strip — ALL images */}
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {allImages.map((url, i) => (
              <Box
                key={i}
                component="img"
                src={url}
                alt={`${title} ${i + 1}`}
                onClick={() => handleThumbnailClick(i)}
                sx={{
                  width: 72,
                  height: 54,
                  objectFit: 'cover',
                  borderRadius: 1,
                  cursor: 'pointer',
                  border: '2px solid',
                  borderColor: i === activeIndex ? 'primary.main' : 'transparent',
                  opacity: i === activeIndex ? 1 : 0.65,
                  transition: 'border-color 0.2s, opacity 0.2s',
                  '&:hover': { opacity: 1 },
                }}
              />
            ))}
          </Box>
        </Grid>

        <Grid item xs={12} md={5}>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            {title}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
            <LocationOnIcon color="action" fontSize="small" />
            <Typography color="text.secondary">
              {city}{country ? `, ${country}` : ''}
            </Typography>
          </Box>

          {type && <Chip label={type} variant="outlined" sx={{ mb: 2 }} />}

          <Typography variant="h4" color="primary" fontWeight={700} mb={2}>
            {formatXAF(price)}
          </Typography>

          <Divider sx={{ mb: 2 }} />

          {description && (
            <>
              <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                Description
              </Typography>
              <Typography color="text.secondary" mb={2}>
                {description}
              </Typography>
              <Divider sx={{ mb: 2 }} />
            </>
          )}

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 1 }}>
            <Avatar src={owner?.avatar || undefined} sx={{ width: 42, height: 42 }}>
              {!owner?.avatar && (owner?.username?.[0] || '?').toUpperCase()}
            </Avatar>
            <Box>
              <Typography variant="body2" fontWeight={600}>{owner?.username}</Typography>
              <Typography variant="caption" color="text.secondary">
                Listed on {new Date(createdAt).toLocaleDateString()}
              </Typography>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
