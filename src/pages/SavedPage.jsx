import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { useDispatch, useSelector } from 'react-redux';
import FoodCard from '../components/FoodCard';
import { selectSavedItems, removeItem } from '../features/saved/savedSlice';

function SavedPage() {
  const dispatch = useDispatch();
  const savedItems = useSelector(selectSavedItems);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Your Saved FoodFacts
      </Typography>
      {savedItems.length === 0 ? (
        <Typography variant="body1">No items saved yet. Save a food from search or details to keep it here.</Typography>
      ) : (
        <Grid container spacing={3}>
          {savedItems.map((product) => (
            <Grid item key={product.code} xs={12} sm={6} md={4}>
              <FoodCard product={product} onRemove={() => dispatch(removeItem(product.code))} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}

export default SavedPage;
