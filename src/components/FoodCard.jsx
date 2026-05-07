import { Link as RouterLink } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';

function FoodCard({ product, onSave, onRemove, isSaved }) {
  const imageUrl = product.image_front_small_url || product.image_url || 'https://via.placeholder.com/300x200?text=No+Image';

  return (
    <Card sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <CardMedia component="img" height="200" image={imageUrl} alt={product.product_name || 'Food item'} />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h6" component="div" noWrap>
          {product.product_name || 'Unnamed Food'}
        </Typography>
        <Typography variant="body2" color="text.secondary" noWrap>
          {product.brands || product.generic_name || 'Brand information unavailable'}
        </Typography>
        <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
          <Typography variant="caption" color="text.secondary">
            Category: {product.categories ? product.categories.split(',')[0] : 'N/A'}
          </Typography>
        </Stack>
      </CardContent>
      <CardActions>
        <Button size="small" component={RouterLink} to={`/detail/${product.code}`}>
          View
        </Button>
        {onSave && (
          <Button size="small" onClick={() => onSave(product)} disabled={isSaved}>
            {isSaved ? 'Saved' : 'Save'}
          </Button>
        )}
        {onRemove && (
          <Button size="small" color="error" onClick={() => onRemove(product.code)}>
            Remove
          </Button>
        )}
      </CardActions>
    </Card>
  );
}

export default FoodCard;
