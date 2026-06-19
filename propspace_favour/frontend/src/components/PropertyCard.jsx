import { Card, CardMedia, CardContent, Typography, Chip, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import formatXAF from '../utils/formatCurrency';

const FALLBACK_IMAGE = 'https://placehold.co/400x220?text=No+Image';

export default function PropertyCard({ property, view = 'grid' }) {
  const navigate = useNavigate();
  const { _id, title, price, city, country, type, images } = property;
  const image = images && images[0] ? images[0] : FALLBACK_IMAGE;

  if (view === 'list') {
    return (
      <Card
        onClick={() => navigate(`/properties/${_id}`)}
        sx={{
          display: 'flex',
          cursor: 'pointer',
          transition: 'box-shadow 0.2s',
          '&:hover': { boxShadow: 4 },
          height: 160,
        }}
      >
        <CardMedia
          component="img"
          image={image}
          alt={title}
          sx={{ width: { xs: 110, sm: 160, md: 220 }, flexShrink: 0, objectFit: 'cover' }}
        />
        <CardContent sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 0.5, flex: 1, minWidth: 0, p: { xs: 1, sm: 2 } }}>
          <Typography variant="subtitle1" fontWeight={700} noWrap>
            {title}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <LocationOnIcon fontSize="small" color="action" />
            <Typography variant="body2" color="text.secondary" noWrap>
              {city}{country ? `, ${country}` : ''}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5, flexWrap: 'wrap' }}>
            <Typography
              color="primary"
              fontWeight={700}
              sx={{ fontSize: { xs: '0.85rem', sm: '1rem', md: '1.1rem' } }}
            >
              {formatXAF(price)}
            </Typography>
            {type && <Chip label={type} size="small" variant="outlined" sx={{ display: { xs: 'none', sm: 'flex' } }} />}
          </Box>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card
      onClick={() => navigate(`/properties/${_id}`)}
      sx={{
        cursor: 'pointer',
        transition: 'box-shadow 0.2s',
        '&:hover': { boxShadow: 4 },
        height: 300,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <CardMedia
        component="img"
        image={image}
        alt={title}
        sx={{ height: 170, flexShrink: 0, objectFit: 'cover' }}
      />
      <CardContent sx={{ flexGrow: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', py: 1.5 }}>
        <Typography variant="subtitle1" fontWeight={700} noWrap>
          {title}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <LocationOnIcon fontSize="small" color="action" />
          <Typography variant="body2" color="text.secondary" noWrap>
            {city}{country ? `, ${country}` : ''}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="subtitle1" color="primary" fontWeight={700}>
            {formatXAF(price)}
          </Typography>
          {type && <Chip label={type} size="small" variant="outlined" />}
        </Box>
      </CardContent>
    </Card>
  );
}
