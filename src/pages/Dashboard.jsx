import React, { useState } from 'react';
import {
  Container, Box, TextField, Button, MenuItem, Stack, Typography,
  Toolbar, AppBar, IconButton
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import MenuIcon from '@mui/icons-material/Menu';
import BookTable from '../components/BookTable';
import BookFormDialog from '../components/BookFormDialog';
import Sidebar from '../components/Sidebar';

export default function Dashboard() {
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [openForm, setOpenForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const onAddClick = () => { setEditingBook(null); setOpenForm(true); };

  return (
    <Box sx={{ display: "flex" }}>
      
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          bgcolor: "#3B82F6",
          color: "black",
          height: 50,
          justifyContent: "center",
          boxShadow: 1
        }}
      >
        <Toolbar sx={{ minHeight: 50, px: 2 }}>
          <IconButton edge="start" onClick={toggleSidebar} sx={{ mr: 2, color: "white" }}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div" sx={{color:"white"}}>
            Book Management Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

     
      <Sidebar open={sidebarOpen} toggleDrawer={toggleSidebar} />

      
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
       
        <Toolbar sx={{ minHeight: 50 }} />

        <Container sx={{ mt: 2 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
            <Typography variant="h5">List of books</Typography>
            <Button variant="contained" startIcon={<AddIcon />} onClick={onAddClick}>
              Add Book
            </Button>
          </Stack>

          
          <Box mb={2} display="flex" gap={2} flexWrap="wrap">
            <TextField
              label="Search (title or author)"
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              size="small"
            />
            <TextField
              select
              label="Genre"
              value={genre}
              onChange={e => { setGenre(e.target.value); setPage(1); }}
              size="small"
              sx={{ minWidth: 160 }}
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="Programming">Programming</MenuItem>
              <MenuItem value="Fiction">Fiction</MenuItem>
              <MenuItem value="Fantasy">Fantasy</MenuItem>
              <MenuItem value="Nonfiction">Nonfiction</MenuItem>
              <MenuItem value="Sci-Fi">Sci-Fi</MenuItem>
              <MenuItem value="Dystopian">Dystopian</MenuItem>
              <MenuItem value="Romance">Romance</MenuItem>
            </TextField>

            <TextField
              select
              label="Status"
              value={status}
              onChange={e => { setStatus(e.target.value); setPage(1); }}
              size="small"
              sx={{ minWidth: 160 }}
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="Available">Available</MenuItem>
              <MenuItem value="Issued">Issued</MenuItem>
            </TextField>
          </Box>

         
          <BookTable
            page={page}
            setPage={setPage}
            search={search}
            genre={genre}
            status={status}
            onEdit={(book) => { setEditingBook(book); setOpenForm(true); }}
          />

          <BookFormDialog
            open={openForm}
            onClose={() => setOpenForm(false)}
            book={editingBook}
          />
        </Container>
      </Box>
    </Box>
  );
}
