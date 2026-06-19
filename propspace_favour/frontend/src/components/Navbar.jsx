import { useState } from 'react';
import {
  AppBar, Toolbar, Typography, Button, Box,
  IconButton, Menu, MenuItem, Divider, useMediaQuery, useTheme
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [anchorEl, setAnchorEl] = useState(null);

  function handleMenuOpen(e) {
    setAnchorEl(e.currentTarget);
  }

  function handleMenuClose() {
    setAnchorEl(null);
  }

  function handleLogout() {
    logout();
    handleMenuClose();
    navigate('/login');
  }

  function goTo(path) {
    navigate(path);
    handleMenuClose();
  }

  const desktopNav = (
    <Box sx={{ display: 'flex', gap: 0.5 }}>
      <Button color="inherit" onClick={() => navigate('/')}>
        Listings
      </Button>

      {token ? (
        <>
          <Button color="inherit" onClick={() => navigate('/dashboard')}>
            My Listings
          </Button>
          <Button color="inherit" onClick={() => navigate('/profile')}>
            Profile
          </Button>
          <Button
            color="inherit"
            variant="outlined"
            onClick={handleLogout}
            sx={{ borderColor: 'rgba(255,255,255,0.5)', ml: 1 }}
          >
            Logout
          </Button>
        </>
      ) : (
        <>
          <Button color="inherit" onClick={() => navigate('/login')}>
            Login
          </Button>
          <Button
            color="inherit"
            variant="outlined"
            onClick={() => navigate('/register')}
            sx={{ borderColor: 'rgba(255,255,255,0.5)', ml: 1 }}
          >
            Register
          </Button>
        </>
      )}
    </Box>
  );

  const mobileNav = (
    <>
      <IconButton color="inherit" onClick={handleMenuOpen} aria-label="open menu">
        <MenuIcon />
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        disableScrollLock
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { sx: { minWidth: 180, mt: 0.5 } } }}
      >
        <MenuItem onClick={() => goTo('/')}>Listings</MenuItem>

        {token ? [
          <MenuItem key="dash" onClick={() => goTo('/dashboard')}>My Listings</MenuItem>,
          <MenuItem key="prof" onClick={() => goTo('/profile')}>Profile</MenuItem>,
          <Divider key="div" />,
          <MenuItem key="out" onClick={handleLogout} sx={{ color: 'error.main' }}>
            Logout
          </MenuItem>,
        ] : [
          <MenuItem key="login" onClick={() => goTo('/login')}>Login</MenuItem>,
          <MenuItem key="reg" onClick={() => goTo('/register')}>Register</MenuItem>,
        ]}
      </Menu>
    </>
  );

  return (
    <AppBar position="sticky" color="primary" sx={{ top: 0, zIndex: theme.zIndex.appBar }}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box
          component={Link}
          to="/"
          sx={{
            color: 'inherit',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <Typography variant="h6" fontWeight={700}>
            PropSpace
          </Typography>
        </Box>

        {isMobile ? mobileNav : desktopNav}
      </Toolbar>
    </AppBar>
  );
}
