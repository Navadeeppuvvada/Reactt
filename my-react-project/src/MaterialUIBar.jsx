import AppBar from '@mui/material/AppBar'; 
import Toolbar from '@mui/material/Toolbar'; 
import Typography from '@mui/material/Typography'; 

function MaterialUIBar() { 
return ( 
<AppBar position="static"> 
<Toolbar> 
<Typography variant="h6"> 
My React App 
</Typography> 
</Toolbar> 
</AppBar> 
); 
} 
export default MaterialUIBar;