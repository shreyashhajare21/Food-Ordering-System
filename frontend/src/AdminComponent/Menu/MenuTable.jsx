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

const MenuTable = () => {
  return (
    <Box>
      <Card className="mt-1">
        <CardHeader action={
            <IconButton aria-label="settings"><CreateIcon/></IconButton>
        } title={"Menu"} sx={{ pt: 2 }} />
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 700 }}>
            <TableHead>
              <TableRow>
                <TableCell align="left">Image</TableCell>
                <TableCell align="right">Title</TableCell>
                <TableCell align="right">Ingrdients</TableCell>
                <TableCell align="right">price</TableCell>
                <TableCell align="right">Availability</TableCell>
                <TableCell align="right">Delete</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {orders.map((row, index) => (
                <TableRow key={index}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell align="right">image</TableCell>
                  <TableCell align="right">
                    codewithjosh@gmail.com
                  </TableCell>
                  <TableCell align="right">price</TableCell>
                  <TableCell align="right">pizza</TableCell>
                  <TableCell align="right"><IconButton><Delete/></IconButton></TableCell>
                </TableRow>
              ))}
            </TableBody>

          </Table>
        </TableContainer>
      </Card>
    </Box>
  );
};

export default MenuTable;