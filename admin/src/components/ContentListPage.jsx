import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Typography, Button, TextField, MenuItem, Paper, IconButton, Tooltip,
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import StatusChip from './StatusChip';
import { useAuth } from '../context/AuthContext';

/**
 * Generic list + filter + delete view reused by Blog, Services, and Careers.
 * @param {object} api - one of blogApi/servicesApi/careersApi
 * @param {string} basePath - route prefix, e.g. '/blog'
 * @param {string} title - page heading
 * @param {array} extraColumns - additional DataGrid columns specific to this content type
 */
export default function ContentListPage({ api, basePath, title, extraColumns = [] }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const { hasRole } = useAuth();

  const load = async () => {
    setLoading(true);
    try {
      const data = await api.list({ status: status || undefined, search: search || undefined });
      setRows(data.items);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this item? This cannot be undone.')) return;
    await api.remove(id);
    load();
  };

  const columns = useMemo(
    () => [
      { field: 'title', headerName: 'Title', flex: 1, minWidth: 200 },
      ...extraColumns,
      {
        field: 'status',
        headerName: 'Status',
        width: 130,
        renderCell: (params) => <StatusChip status={params.value} />,
      },
      {
        field: 'author',
        headerName: 'Author',
        width: 160,
        valueGetter: (params) => params.row.author?.name || '—',
      },
      {
        field: 'updatedAt',
        headerName: 'Updated',
        width: 160,
        valueGetter: (params) => new Date(params.row.updatedAt).toLocaleString(),
      },
      {
        field: 'actions',
        headerName: '',
        width: 100,
        sortable: false,
        renderCell: (params) => (
          <>
            <Tooltip title="Edit">
              <IconButton size="small" onClick={() => navigate(`${basePath}/${params.row.id}`)}>
                <EditIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            {hasRole('EDITOR') && (
              <Tooltip title="Delete">
                <IconButton size="small" color="error" onClick={() => handleDelete(params.row.id)}>
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
          </>
        ),
      },
    ],
    [extraColumns, basePath] // eslint-disable-line react-hooks/exhaustive-deps
  );

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2} flexWrap="wrap" gap={2}>
        <Typography variant="h5">{title}</Typography>
        {hasRole('AUTHOR') && (
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate(`${basePath}/new`)}>
            New
          </Button>
        )}
      </Box>

      <Paper sx={{ p: 2, mb: 2, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <TextField
          label="Search title"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && load()}
        />
        <TextField
          label="Status"
          select
          size="small"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          sx={{ minWidth: 160 }}
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="DRAFT">Draft</MenuItem>
          <MenuItem value="PUBLISHED">Published</MenuItem>
          <MenuItem value="ARCHIVED">Archived</MenuItem>
        </TextField>
        <Button onClick={load}>Apply filters</Button>
      </Paper>

      <Paper sx={{ height: 560 }}>
        <DataGrid
          rows={rows}
          columns={columns}
          loading={loading}
          disableRowSelectionOnClick
          initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
          pageSizeOptions={[10, 25, 50]}
        />
      </Paper>
    </Box>
  );
}
