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

const IngredientsCategoryTable = () => {
  return (
    <Box>
      <Card className="mt-1">
        <CardHeader action={
            <IconButton aria-label="settings"><CreateIcon/></IconButton>
        } title={"Ingredient Category"} sx={{ pt: 2 }} />
        <TableContainer component={Paper}>
          <Table aria-label="simple table" sx={{ minWidth: 400}}>
            <TableHead>
              <TableRow>
                <TableCell align="left">id</TableCell>
                <TableCell align="left">name</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {orders.map((row, index) => (
                <TableRow key={index}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell align="left">name</TableCell>
                </TableRow>
              ))}
            </TableBody>

          </Table>
        </TableContainer>
      </Card>
    </Box>
  );
};

export default IngredientsCategoryTable;