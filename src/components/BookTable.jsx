import React from 'react';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, IconButton, Box, Typography, Pagination, CircularProgress, Backdrop
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useBooks, useDeleteBook } from '../hooks/useBooks';
import ConfirmDialog from './ConfirmDialog';
import { toast } from 'react-toastify';
import useDelayedSpinner from '../hooks/useDelayedSpinner';

export default function BookTable({ page, setPage, search, genre, status, onEdit }) {
  const limit = 10;
  const { data, isLoading, isError, isFetching } = useBooks({ page, limit, search, genre, status });
  const deleteMutation = useDeleteBook();
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [toDelete, setToDelete] = React.useState(null);

 
  const showSpinner = useDelayedSpinner(isLoading || isFetching, 500);

  if (isError) return <Typography color="error">Failed to load books.</Typography>;

  const handleDelete = (book) => {
    setToDelete(book);
    setConfirmOpen(true);
  };

  const confirmDelete = async () => {
    try {
      await deleteMutation.mutateAsync(toDelete.id);
      toast.success('Book deleted');
      setConfirmOpen(false);
      setToDelete(null);
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete');
    }
  };

  const total = data ? data.total : 0;
  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <Paper sx={{ position: 'relative' }}>
     
      <Backdrop
        open={showSpinner}
        sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
      >
        <CircularProgress color="inherit" />
      </Backdrop>

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Image</TableCell>
              <TableCell>Title</TableCell>
              <TableCell>Author</TableCell>
              <TableCell>Genre</TableCell>
              <TableCell>Year</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {data?.data?.length ? (
              data.data.map(book => (
                <TableRow key={book.id}>
                  <TableCell>
            {book.imageUrl ? (
              <img 
                src={book.imageUrl} 
                alt={book.title}
                style={{ 
                  width: '60px', 
                  height: '80px', 
                  objectFit: 'cover',
                  borderRadius: '4px',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }} 
                onError={(e) => {
                 
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
              />
            ) : (
              <div style={{
                width: '60px', 
                height: '80px', 
                backgroundColor: '#f0f0f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '4px',
                fontSize: '10px',
                textAlign: 'center',
                padding: '5px'
              }}>
                No Image
              </div>
            )}
          </TableCell>
                  <TableCell>{book.title}</TableCell>
                  <TableCell>{book.author}</TableCell>
                  <TableCell>{book.genre}</TableCell>
                  <TableCell>{book.year}</TableCell>
                  <TableCell>{book.status}</TableCell>
                  
                  <TableCell align="center">
                    <IconButton onClick={() => onEdit(book)}><EditIcon color="primary"/></IconButton>
                    <IconButton onClick={() => handleDelete(book)}><DeleteIcon color="error"/></IconButton>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6}>
                  <Box py={4} textAlign="center">
                    No books found.
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Box p={2} display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="body2">Total: {total}</Typography>
        <Pagination
          count={totalPages}
          page={page}
          onChange={(e, p) => setPage(p)}
          color="primary"
        />
      </Box>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete book"
        content={`Are you sure you want to delete "${toDelete?.title}"?`}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={confirmDelete}
      />
    </Paper>
  );
}
