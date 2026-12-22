
// components/tags/TagManagement.js
import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Button,
  Paper,
  CircularProgress,
  Snackbar,
  Alert
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import TagList from './List';
import TagForm from './Form';
import { getTags, createTag, updateTag, deleteTag } from '../../Services/TagService';

const Tags = () => {
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openForm, setOpenForm] = useState(false);
  const [currentTag, setCurrentTag] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });
 
useEffect(() => {
    fetchTags();
  }, []);
  const fetchTags = async () => {
    try {
      setLoading(true);
      const result = await getTags();
      setTags(result.data);
    } catch (error) {
      showSnackbar('Failed to load tags', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      if (currentTag) {
        await updateTag(currentTag.tagId, formData);
        showSnackbar('Tag updated successfully', 'success');
      } else {
        await createTag(formData);
        showSnackbar('Tag created successfully', 'success');
      }
      fetchTags();
      setOpenForm(false);
    } catch (error) {
      showSnackbar(`Failed to ${currentTag ? 'update' : 'create'} tag`, 'error');
    }
  };

  const showSnackbar = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  return (
    <Container maxWidth="lg">
      <Paper sx={{ p: 3, mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          Tag Management
        </Typography>

        <Button
          startIcon={<AddIcon />}
          variant="contained"
          onClick={() => {
            setCurrentTag(null);
            setOpenForm(true);
          }}
          sx={{ mb: 3 }}
        >
          New Tag
        </Button>

        {loading ? (
          <CircularProgress />
        ) : (
          <TagList
            tags={tags}
            onEdit={(tag) => {
              setCurrentTag(tag);
              setOpenForm(true);
            }}
            onDelete={async (tagId) => {
              if (window.confirm('Delete this tag?')) {
                try {
                  await deleteTag(tagId);
                  showSnackbar('Tag deleted', 'success');
                  fetchTags();
                } catch (error) {
                  showSnackbar('Failed to delete tag', 'error');
                }
              }
            }}
          />
        )}
      </Paper>

      <TagForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        onSubmit={handleSubmit}
        initialValues={currentTag}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Tags;