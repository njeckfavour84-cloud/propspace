import { Box, CircularProgress, Typography } from '@mui/material';

export default function StatusMessage({ loading, error, empty, emptyText = 'No results found.' }) {
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  if (empty) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography color="text.secondary">{emptyText}</Typography>
      </Box>
    );
  }

  return null;
}
