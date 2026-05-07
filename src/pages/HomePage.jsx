import { useEffect, useState } from 'react';
import axios from 'axios';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import { useDispatch, useSelector } from 'react-redux';
import FoodCard from '../components/FoodCard';
import { addItem, selectSavedItems } from '../features/saved/savedSlice';

const FALLBACK_ITEMS = [
  {
    code: '0000000000000',
    product_name: 'Sample Apple Juice',
    brands: 'FoodFacts Sample',
    categories: 'Beverages,Juices',
    image_front_small_url: 'https://via.placeholder.com/300x200?text=Apple+Juice',
    generic_name: 'Apple juice drink',
  },
  {
    code: '0000000000001',
    product_name: 'Sample Granola Bar',
    brands: 'FoodFacts Sample',
    categories: 'Snacks,Granola Bars',
    image_front_small_url: 'https://via.placeholder.com/300x200?text=Granola+Bar',
    generic_name: 'Oats and honey bar',
  },
];

function HomePage() {
  const [query, setQuery] = useState('pasta');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const savedItems = useSelector(selectSavedItems);
  const dispatch = useDispatch();

  useEffect(() => {
    performSearch(query);
  }, []);

  const performSearch = async (searchTerm) => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get('https://world.openfoodfacts.org/cgi/search.pl', {
        params: {
          search_terms: searchTerm,
          search_simple: 1,
          action: 'process',
          json: 1,
          page_size: 12,
        },
      });
      const products = response.data.products || [];
      setResults(products.slice(0, 12));
    } catch (fetchError) {
      setError('Unable to reach Open Food Facts API. Showing sample data.');
      setResults(FALLBACK_ITEMS);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    performSearch(query.trim() || 'pasta');
  };

  const handleSave = (product) => {
    dispatch(addItem(product));
  };

  const savedCodes = new Set(savedItems.map((item) => item.code));

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Find food facts and save favorites
      </Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        <TextField
          label="Search foods"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          sx={{ flex: '1 1 320px' }}
        />
        <Button variant="contained" type="submit" size="large">
          Search
        </Button>
      </Box>
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Box>
          {error && (
            <Typography variant="body2" color="error" sx={{ mb: 2 }}>
              {error}
            </Typography>
          )}
          <Grid container spacing={3}>
            {results.map((product) => (
              <Grid item key={product.code} xs={12} sm={6} md={4}>
                <FoodCard
                  product={product}
                  onSave={handleSave}
                  isSaved={savedCodes.has(product.code)}
                />
              </Grid>
            ))}
            {results.length === 0 && (
              <Grid item xs={12}>
                <Typography variant="body1">No results found. Try another search term.</Typography>
              </Grid>
            )}
          </Grid>
        </Box>
      )}
    </Box>
  );
}

export default HomePage;
