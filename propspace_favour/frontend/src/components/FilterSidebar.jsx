import { useState } from 'react';
import { Box, TextField, Button, Typography, Divider } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';

export default function FilterSidebar({ onFilter }) {
  const [city, setCity] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  function handleSearch() {
    onFilter({ city, minPrice, maxPrice });
  }

  function handleClear() {
    setCity('');
    setMinPrice('');
    setMaxPrice('');
    onFilter({ city: '', minPrice: '', maxPrice: '' });
  }

  return (
    <Box
      sx={{
        p: 2,
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        backgroundColor: 'background.paper',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
      }}
    >
      <Typography variant="subtitle1" fontWeight={600}>
        Filter Properties
      </Typography>

      <Divider />

      <TextField
        label="City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        size="small"
        fullWidth
      />

      <TextField
        label="Min Price (XAF)"
        type="number"
        value={minPrice}
        onChange={(e) => setMinPrice(e.target.value)}
        size="small"
        fullWidth
        inputProps={{ min: 0 }}
      />

      <TextField
        label="Max Price (XAF)"
        type="number"
        value={maxPrice}
        onChange={(e) => setMaxPrice(e.target.value)}
        size="small"
        fullWidth
        inputProps={{ min: 0 }}
      />

      <Button
        variant="contained"
        startIcon={<SearchIcon />}
        onClick={handleSearch}
        fullWidth
      >
        Search
      </Button>

      <Button
        variant="text"
        startIcon={<ClearIcon />}
        onClick={handleClear}
        fullWidth
        color="inherit"
      >
        Clear Filters
      </Button>
    </Box>
  );
}
