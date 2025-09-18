import React, { useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, Grid, MenuItem
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { useAddBook, useUpdateBook } from '../hooks/useBooks';
import { toast } from 'react-toastify';

export default function BookFormDialog({ open, onClose, book }) {
  const isEdit = Boolean(book);
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: {
      title: '', author: '', genre: '', year: '', status: 'Available'
    }
  });

  const addMutation = useAddBook();
  const updateMutation = useUpdateBook();

  useEffect(() => {
    if (book) reset(book);
    else reset({ title:'', author:'', genre:'', year:'', status:'Available' });
  }, [book, reset]);

  const onSubmit = async (data) => {
    try {
      if (isEdit) {
        await updateMutation.mutateAsync({ id: book.id, ...data });
        toast.success('Book updated');
      } else {
        await addMutation.mutateAsync(data);
        toast.success('Book added');
      }
      onClose();
    } catch (err) {
      console.error(err);
      toast.error('Operation failed');
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{isEdit ? 'Edit Book' : 'Add Book'}</DialogTitle>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogContent>
          <Grid container spacing={2} mt={0.5}>
            <Grid item xs={12}>
              <TextField
                label="Title"
                fullWidth
                {...register('title', { required: 'Title is required' })}
                error={!!errors.title}
                helperText={errors.title?.message}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Author"
                fullWidth
                {...register('author', { required: 'Author is required' })}
                error={!!errors.author}
                helperText={errors.author?.message}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Genre"
                fullWidth
                {...register('genre', { required: 'Genre is required' })}
                error={!!errors.genre}
                helperText={errors.genre?.message}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Published Year"
                fullWidth
                type="number"
                {...register('year', {
                  required: 'Year required',
                  valueAsNumber: true,
                  min: { value: 1000, message: 'Enter a valid year' },
                  max: { value: new Date().getFullYear(), message: 'Future year not allowed' }
                })}
                error={!!errors.year}
                helperText={errors.year?.message}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField select label="Status" fullWidth defaultValue="Available" {...register('status')}>
                <MenuItem value="Available">Available</MenuItem>
                <MenuItem value="Issued">Issued</MenuItem>
              </TextField>
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">
            {isEdit ? 'Update' : 'Add'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
