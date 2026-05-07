import React from 'react';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

class SampleClassComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = { mountedAt: new Date() };
  }

  componentDidMount() {
    console.log('SampleClassComponent mounted');
  }

  componentWillUnmount() {
    console.log('SampleClassComponent will unmount');
  }

  render() {
    return (
      <Box sx={{ mt: 6, p: 3, bgcolor: '#ffffff', borderRadius: 2, boxShadow: 1 }}>
        <Typography variant="h6">Class Component Example</Typography>
        <Typography variant="body2" color="text.secondary">
          This component is a learning reference. It uses a class constructor, state, and lifecycle methods like componentDidMount.
        </Typography>
      </Box>
    );
  }
}

export default SampleClassComponent;
