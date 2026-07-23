import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import "./InfoBox.css"

export default function InfoBox({ info }){
    const INIT_URL="https://plus.unsplash.com/premium_photo-1736613834903-b5fad311b458?q=80&w=1384&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    return(
        <div className="InfoBox">
    <div className="InfoBox__card">
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={INIT_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
          <p>Temperature={info.temp}°C</p>
          <p>Feels Like={info.feels_like}°C</p>
          <p>Humidity={info.humidity}%</p>
          <p>Min Temp={info.temp_min}°C</p>
          <p>Max Temp={info.temp_max}°C</p>
          <p>weather can be described as <i>{info.weather[0].description}</i></p>
         
        </Typography>
      </CardContent>
      
    </Card>
    </div>
        </div>
    )
}