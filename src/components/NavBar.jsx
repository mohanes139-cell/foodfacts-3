import { Link as RouterLink } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Badge from '@mui/material/Badge';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { useSelector } from 'react-redux';
import { selectSavedCount } from '../features/saved/savedSlice';

function NavBar() {
  const savedCount = useSelector(selectSavedCount);

  return (
    <AppBar position="fixed" elevation={4}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <div>
          <Typography variant="h6" component={RouterLink} to="/" sx={{ color: '#fff', textDecoration: 'none' }}>
            FoodFacts
          </Typography>
        </div>
        <div>
          <Button color="inherit" component={RouterLink} to="/">
            Search
          </Button>
          <Button color="inherit" component={RouterLink} to="/saved" startIcon={
            <Badge badgeContent={savedCount} color="secondary">
              <FavoriteIcon sx={{ color: '#fff' }} />
            </Badge>
          }>
            Saved
          </Button>
        </div>
      </Toolbar>
    </AppBar>
  );
}

export default NavBar;
