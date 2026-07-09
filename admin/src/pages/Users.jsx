import { useEffect, useState } from 'react';
import {
  Box, Typography, Paper, Table, TableHead, TableRow, TableCell, TableBody,
  MenuItem, Select, Switch, IconButton, Tooltip, Button, Dialog, DialogTitle,
  DialogContent, DialogActions, TextField, Alert,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import { usersApi } from '../api/content';
import client from '../api/client';
import { useAuth } from '../context/AuthContext';

const roles = ['ADMIN', 'EDITOR', 'AUTHOR', 'VIEWER'];

export default function Users() {
  const [users, setUsers] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', role: 'AUTHOR' });
  const [error, setError] = useState('');
  const { user: currentUser } = useAuth();

  const load = () => usersApi.list().then((data) => setUsers(data.items));
  useEffect(() => { load(); }, []);

  const handleRoleChange = async (id, role) => {
    await usersApi.update(id, { role });
    load();
  };

  const handleActiveToggle = async (id, active) => {
    await usersApi.update(id, { active });
    load();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this user?')) return;
    await usersApi.remove(id);
    load();
  };

  const handleCreate = async () => {
    setError('');
    try {
      await client.post('/auth/register', newUser);
      setDialogOpen(false);
      setNewUser({ name: '', email: '', password: '', role: 'AUTHOR' });
      load();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create user');
    }
  };

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5">Users & permissions</Typography>
        <Button variant="contained" startIcon={<PersonAddIcon />} onClick={() => setDialogOpen(true)}>
          New user
        </Button>
      </Box>

      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Role</TableCell>
              <TableCell>Active</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((u) => (
              <TableRow key={u.id}>
                <TableCell>{u.name}</TableCell>
                <TableCell>{u.email}</TableCell>
                <TableCell>
                  <Select
                    size="small"
                    value={u.role}
                    onChange={(e) => handleRoleChange(u.id, e.target.value)}
                    disabled={u.id === currentUser.id}
                  >
                    {roles.map((r) => <MenuItem key={r} value={r}>{r}</MenuItem>)}
                  </Select>
                </TableCell>
                <TableCell>
                  <Switch
                    checked={u.active}
                    onChange={(e) => handleActiveToggle(u.id, e.target.checked)}
                    disabled={u.id === currentUser.id}
                  />
                </TableCell>
                <TableCell align="right">
                  <Tooltip title="Remove user">
                    <span>
                      <IconButton
                        color="error"
                        disabled={u.id === currentUser.id}
                        onClick={() => handleDelete(u.id)}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </span>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>New user</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField label="Name" value={newUser.name} onChange={(e) => setNewUser({ ...newUser, name: e.target.value })} />
          <TextField label="Email" value={newUser.email} onChange={(e) => setNewUser({ ...newUser, email: e.target.value })} />
          <TextField
            label="Temporary password" type="password"
            value={newUser.password} onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
            helperText="At least 8 characters"
          />
          <Select value={newUser.role} onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}>
            {roles.map((r) => <MenuItem key={r} value={r}>{r}</MenuItem>)}
          </Select>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleCreate}>Create</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
