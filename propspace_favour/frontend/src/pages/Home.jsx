import { useState } from 'react';
import { Box, Grid, Typography, IconButton, Tooltip } from '@mui/material';
import { GridView as GridViewIcon, ViewList as ViewListIcon } from '@mui/icons-material';
import TopFilterBar from '../components/TopFilterBar';
import PropertyCard from '../components/PropertyCard';
import StatusMessage from '../components/StatusMessage';
import useProperties from '../hooks/useProperties';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=1600&h=600&fit=crop';

export default function Home() {
  const [filters, setFilters] = useState({ city: '', type: '', minPrice: '', maxPrice: '' });
  const [view, setView] = useState('grid');
  const { properties, loading, error } = useProperties(filters);

  return (
    <Box>
      {/* Hero with filter bar */}
      <Box
        sx={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(${HERO_IMAGE})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          py: { xs: 5, md: 8 },
          px: 2,
        }}
      >
        <Typography
          variant="h4"
          fontWeight={700}
          textAlign="center"
          color="#fff"
          mb={3}
        >
          Find Your Perfect Property
        </Typography>

        <Box sx={{ maxWidth: 900, mx: 'auto' }}>
          <TopFilterBar onFilter={setFilters} />
        </Box>
      </Box>

      {/* Listings section */}
      <Box className="page-container">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h5" fontWeight={700}>
            {properties.length > 0 ? `${properties.length} Properties Found` : 'Properties'}
          </Typography>

          <Box sx={{ display: 'flex', gap: 0.5 }}>
            <Tooltip title="Grid view">
              <IconButton
                onClick={() => setView('grid')}
                color={view === 'grid' ? 'primary' : 'default'}
                size="small"
              >
                <GridViewIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="List view">
              <IconButton
                onClick={() => setView('list')}
                color={view === 'list' ? 'primary' : 'default'}
                size="small"
              >
                <ViewListIcon />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        <StatusMessage
          loading={loading}
          error={error}
          empty={!loading && !error && properties.length === 0}
          emptyText="No properties match your search. Try adjusting the filters."
        />

        {!loading && !error && properties.length > 0 && (
          view === 'grid' ? (
            <Grid container spacing={2}>
              {properties.map((property) => (
                <Grid item xs={12} sm={6} lg={4} key={property._id}>
                  <PropertyCard property={property} view="grid" />
                </Grid>
              ))}
            </Grid>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {properties.map((property) => (
                <PropertyCard key={property._id} property={property} view="list" />
              ))}
            </Box>
          )
        )}
      </Box>
    </Box>
  );
}
