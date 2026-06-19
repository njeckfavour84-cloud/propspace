import { useState } from 'react';
import {
  Box, TextField, Button, MenuItem, Select,
  InputLabel, FormControl
} from '@mui/material';
import { Search as SearchIcon, Clear as ClearIcon } from '@mui/icons-material';

const TYPES = ['All Types', 'Apartment', 'House', 'Studio'];

export default function TopFilterBar({ onFilter }) {
  const [city, setCity] = useState('');
  const [type, setType] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  function handleSearch() {
    onFilter({ city, type: type === 'All Types' ? '' : type, minPrice, maxPrice });
  }

  function handleClear() {
    setCity('');
    setType('');
    setMinPrice('');
    setMaxPrice('');
    onFilter({ city: '', type: '', minPrice: '', maxPrice: '' });
  }

  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 1.5,
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.95)',
        borderRadius: 1,
        p: 2,
        boxShadow: 4,
      }}
    >
      <FormControl size="small" sx={{ minWidth: 140 }}>
        <InputLabel>Property Type</InputLabel>
        <Select
          value={type}
          label="Property Type"
          onChange={(e) => setType(e.target.value)}
        >
          {TYPES.map((t) => (
            <MenuItem key={t} value={t}>{t}</MenuItem>
          ))}
        </Select>
      </FormControl>

      <TextField
        label="City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        size="small"
        sx={{ minWidth: 130 }}
      />

      <TextField
        label="Min Price (XAF)"
        type="number"
        value={minPrice}
        onChange={(e) => setMinPrice(e.target.value)}
        size="small"
        sx={{ minWidth: 150 }}
        inputProps={{ min: 0 }}
      />

      <TextField
        label="Max Price (XAF)"
        type="number"
        value={maxPrice}
        onChange={(e) => setMaxPrice(e.target.value)}
        size="small"
        sx={{ minWidth: 150 }}
        inputProps={{ min: 0 }}
      />

      <Button
        variant="contained"
        startIcon={<SearchIcon />}
        onClick={handleSearch}
        sx={{ height: 40 }}
      >
        Search
      </Button>

      <Button
        variant="text"
        startIcon={<ClearIcon />}
        onClick={handleClear}
        sx={{ height: 40, color: 'text.secondary' }}
      >
        Clear
      </Button>
    </Box>
  );
}
