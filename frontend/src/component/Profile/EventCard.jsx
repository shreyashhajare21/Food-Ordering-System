import { Card, CardActions, CardContent, CardMedia, IconButton, Typography } from "@mui/material";
import React from "react";
import DeleteIcon from '@mui/icons-material/Delete';

const EventCard = () => {
  return (
    <div >
      <Card sx={{width : 345}}>
        <CardMedia sx={{height :345}} image="https://img.freepik.com/premium-photo/hot-dogs-hamburgers-french-fries-wooden-table-fast-food-snacks-top-view_114941-2547.jpg?semt=ais_user_personalization&w=740&q=80" />
        <CardContent>
            <Typography variant="h5">
                Indian Fast Food
            </Typography>
            
            <Typography variant="body2">
                50% off on your first order
            </Typography>
            <div className="py-2 space-y-2">
                <p>{"mumbai"}</p>
                <p className="text-sm text-blue-500">Februry 14, 2024 12:00 AM</p>
                <p className="text-sm text-red-500">Februry 15, 2024 12:00 AM</p>
            </div>
        </CardContent>
        {true && <CardActions>
            <IconButton>
                <DeleteIcon/>
            </IconButton>
        </CardActions>}
      </Card>
    </div>
  );
};

export default EventCard;
