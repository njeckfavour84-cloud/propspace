import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Box, Typography, Grid, Card, CardContent, CardMedia,
  CardActions, Button, Chip, Dialog, DialogTitle,
  DialogContent, DialogContentText, DialogActions,
  useMediaQuery, useTheme
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { Visibility as VisibilityIcon, VisibilityOff as VisibilityOffIcon } from '@mui/icons-material';
import useMyProperties from '../hooks/useMyProperties';
import StatusMessage from '../components/StatusMessage';
import formatXAF from '../utils/formatCurrency';
import api from '../api/axios';
import endpoints from '../api/endpoints';

const FALLBACK = 'https://placehold.co/400x220?text=No+Image';

export default function Dashboard() {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { properties, loading, error, removeProperty, updateProperty } = useMyProperties();
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [togglingId, setTogglingId] = useState(null);

  async function confirmDelete() {
    setDeleting(true);
    try {
      await api.delete(endpoints.properties.byId(deleteId));
      removeProperty(deleteId);
    } finally {
      setDeleting(false);
      setDeleteId(null);
    }
  }

  async function handleToggleVisibility(p) {
    setTogglingId(p._id);
    try {
      const res = await api.patch(endpoints.properties.toggleVisibility(p._id));
      updateProperty(p._id, { isPublic: res.data.isPublic });
    } finally {
      setTogglingId(null);
    }
  }

  function PropertyItem({ p }) {
    if (isMobile) {
      return (
        <Card sx={{ display: 'flex', height: 130 }}>
          <CardMedia
            component="img"
            image={p.images?.[0] || FALLBACK}
            alt={p.title}
            sx={{ width: 120, flexShrink: 0, objectFit: 'cover' }}
          />
          <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }}>
            <CardContent sx={{ pb: 0, pt: 1.5, px: 1.5 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Typography variant="subtitle2" fontWeight={700} noWrap sx={{ flex: 1 }}>
                  {p.title}
                </Typography>
                <Chip
                  label={p.isPublic ? 'Public' : 'Private'}
                  size="small"
                  color={p.isPublic ? 'success' : 'default'}
                  sx={{ ml: 0.5, fontSize: '0.65rem', height: 20 }}
                />
              </Box>
              <Typography variant="caption" color="text.secondary" noWrap display="block">
                {p.city}{p.country ? `, ${p.country}` : ''}
              </Typography>
              <Typography variant="body2" color="primary" fontWeight={700} mt={0.5}>
                {formatXAF(p.price)}
              </Typography>
            </CardContent>
            <CardActions sx={{ px: 1, pt: 0, pb: 1, gap: 0.5 }}>
              <Button size="small" startIcon={<EditIcon sx={{ fontSize: 14 }} />} onClick={() => navigate(`/properties/${p._id}/edit`)} sx={{ fontSize: '0.7rem', minWidth: 0, px: 0.5 }}>
                Edit
              </Button>
              <Button size="small" color="error" startIcon={<DeleteIcon sx={{ fontSize: 14 }} />} onClick={() => setDeleteId(p._id)} sx={{ fontSize: '0.7rem', minWidth: 0, px: 0.5 }}>
                Delete
              </Button>
              <Button
                size="small"
                color={p.isPublic ? 'warning' : 'success'}
                startIcon={p.isPublic ? <VisibilityOffIcon sx={{ fontSize: 14 }} /> : <VisibilityIcon sx={{ fontSize: 14 }} />}
                onClick={() => handleToggleVisibility(p)}
                disabled={togglingId === p._id}
                sx={{ fontSize: '0.7rem', minWidth: 0, px: 0.5 }}
              >
                {p.isPublic ? 'Hide' : 'Show'}
              </Button>
            </CardActions>
          </Box>
        </Card>
      );
    }

    return (
      <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ position: 'relative' }}>
          <CardMedia
            component="img"
            height="160"
            image={p.images?.[0] || FALLBACK}
            alt={p.title}
          />
          <Chip
            label={p.isPublic ? 'Public' : 'Private'}
            size="small"
            color={p.isPublic ? 'success' : 'default'}
            sx={{ position: 'absolute', top: 8, right: 8 }}
          />
        </Box>
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography variant="subtitle1" fontWeight={600} noWrap>{p.title}</Typography>
          <Typography variant="body2" color="text.secondary">
            {p.city}{p.country ? `, ${p.country}` : ''}
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1 }}>
            <Typography color="primary" fontWeight={700}>{formatXAF(p.price)}</Typography>
            {p.type && <Chip label={p.type} size="small" variant="outlined" />}
          </Box>
        </CardContent>
        <CardActions sx={{ justifyContent: 'flex-end', px: 2, pb: 2, gap: 0.5 }}>
          <Button size="small" startIcon={<EditIcon />} onClick={() => navigate(`/properties/${p._id}/edit`)}>
            Edit
          </Button>
          <Button size="small" color="error" startIcon={<DeleteIcon />} onClick={() => setDeleteId(p._id)}>
            Delete
          </Button>
          <Button
            size="small"
            color={p.isPublic ? 'warning' : 'success'}
            startIcon={p.isPublic ? <VisibilityOffIcon /> : <VisibilityIcon />}
            onClick={() => handleToggleVisibility(p)}
            disabled={togglingId === p._id}
          >
            {p.isPublic ? 'Make Private' : 'Make Public'}
          </Button>
        </CardActions>
      </Card>
    );
  }

  return (
    <Box className="page-container">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" fontWeight={700}>My Listings</Typography>
        <Button variant="contained" startIcon={<AddIcon />} component={Link} to="/properties/new">
          Add Listing
        </Button>
      </Box>

      <StatusMessage
        loading={loading}
        error={error}
        empty={!loading && !error && properties.length === 0}
        emptyText="You haven't listed any properties yet."
      />

      {!loading && !error && properties.length > 0 && (
        isMobile ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {properties.map((p) => <PropertyItem key={p._id} p={p} />)}
          </Box>
        ) : (
          <Grid container spacing={2}>
            {properties.map((p) => (
              <Grid item xs={12} sm={6} md={4} key={p._id}>
                <PropertyItem p={p} />
              </Grid>
            ))}
          </Grid>
        )
      )}

      <Dialog open={!!deleteId} onClose={() => !deleting && setDeleteId(null)}>
        <DialogTitle>Delete listing?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            This will permanently remove the listing and cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteId(null)} disabled={deleting}>Cancel</Button>
          <Button color="error" onClick={confirmDelete} disabled={deleting}>
            {deleting ? 'Deleting...' : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
