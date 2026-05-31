import {
  Box,
  Card,
  CardActions,
  CardHeader,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import CreateIcon from '@mui/icons-material/Create';
import React from "react";
import { Delete } from "@mui/icons-material";

const orders = [1, 1, 1, 1, 1, 1, 1];

const IngredientsTable = () => {
  return (
    <Box>
      <Card className="mt-1">
        <CardHeader action={
            <IconButton aria-label="settings"><CreateIcon/></IconButton>
        } title={"Menu"} sx={{ pt: 2 }} />
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 800}}>
            <TableHead>
              <TableRow>
                <TableCell align="left">id</TableCell>
                <TableCell align="right">name</TableCell>
                <TableCell align="right">category</TableCell>
                <TableCell align="right">Availability</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {orders.map((row, index) => (
                <TableRow key={index}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell align="right">image</TableCell>
                  <TableCell align="right">price</TableCell>
                  <TableCell align="right">pizza</TableCell>
                </TableRow>
              ))}
            </TableBody>

          </Table>
        </TableContainer>
      </Card>
    </Box>
  );
};

export default IngredientsTable;