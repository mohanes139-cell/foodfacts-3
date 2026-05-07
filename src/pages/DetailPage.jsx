import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, selectSavedItems } from '../features/saved/savedSlice';

function DetailPage() {
  const { code } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const savedItems = useSelector(selectSavedItems);
  const isSaved = savedItems.some((item) => item.code === code);

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`https://world.openfoodfacts.org/api/v0/product/${code}.json`);
        if (response.data.status === 1) {
          setProduct(response.data.product);
        } else {
          setError('Product not found in Open Food Facts.');
        }
      } catch (fetchError) {
        setError('Unable to load product details.');
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [code]);

  const handleSave = () => {
    if (product) {
      dispatch(addItem(product));
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Typography variant="body1" color="error" sx={{ mt: 4 }}>
        {error}
      </Typography>
    );
  }

  return (
    <Card sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3, p: 3 }}>
      <CardMedia
        component="img"
        sx={{ width: { md: 320 }, maxHeight: 320, objectFit: 'cover' }}
        image={product.image_url || 'https://via.placeholder.com/320x320?text=No+Image'}
        alt={product.product_name || 'Food item'}
      />
      <CardContent>
        <Typography variant="h4" gutterBottom>
          {product.product_name || 'Product Detail'}
        </Typography>
        <Typography variant="subtitle1" gutterBottom>
          {product.brands || 'Unknown brand'}
        </Typography>
        <Typography variant="body1" sx={{ mb: 2 }}>
          {product.generic_name || 'No description available.'}
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Categories: {product.categories || 'N/A'}
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Ingredients: {product.ingredients_text || 'Not provided'}
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Nutriments: {product.nutriments ? Object.keys(product.nutriments).slice(0, 4).join(', ') : 'N/A'}
        </Typography>
        <Box sx={{ mt: 3 }}>
          <Button variant="contained" onClick={handleSave} disabled={isSaved}>
            {isSaved ? 'Already Saved' : 'Save to Favorites'}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}

export default DetailPage;
