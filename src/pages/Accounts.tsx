import { useState, useMemo } from 'react';
import {
  Box,
  Card,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Drawer,
  Typography,
  IconButton,
  MenuItem,
  Grid,
  Divider,
  Chip,
  Button,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import { Search, Close, ArrowUpward, ArrowDownward, Download, Print } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { mockAccounts, mockServices, mockDrugs, Account } from '../data/mockData';

type SortField = 'patientName' | 'amount' | 'date' | 'status';
type SortOrder = 'asc' | 'desc';

export const Accounts = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  const statuses = ['all', 'Paid', 'Unpaid', 'Partial'];

  const filteredAndSortedAccounts = useMemo(() => {
    let filtered = mockAccounts.filter(account => {
      const matchesSearch = account.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        account.patientId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        account.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || account.status === statusFilter;
      return matchesSearch && matchesStatus;
    });

    filtered.sort((a, b) => {
      let aValue: string | number;
      let bValue: string | number;

      switch (sortField) {
        case 'amount':
          aValue = a.totalAmount;
          bValue = b.totalAmount;
          break;
        case 'date':
          aValue = a.lastUpdated;
          bValue = b.lastUpdated;
          break;
        case 'status':
          aValue = a.status;
          bValue = b.status;
          break;
        default:
          aValue = a.patientName;
          bValue = b.patientName;
      }

      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [searchQuery, statusFilter, sortField, sortOrder]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortOrder === 'asc' ? <ArrowUpward fontSize="small" /> : <ArrowDownward fontSize="small" />;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Paid':
        return 'success';
      case 'Unpaid':
        return 'error';
      case 'Partial':
        return 'warning';
      default:
        return 'default';
    }
  };

  const getBillDetails = (account: Account) => {
    const services = mockServices.filter(s => account.services.includes(s.id));
    const drugs = mockDrugs.filter(d => account.drugs.includes(d.id));

    const servicesTotal = services.reduce((sum, s) => sum + s.price, 0);
    const drugsTotal = drugs.reduce((sum, d) => sum + d.unitPrice, 0);

    return { services, drugs, servicesTotal, drugsTotal };
  };

  const handleExport = () => {
    if (!selectedAccount) return;
    const { services, drugs } = getBillDetails(selectedAccount);

    let csv = 'Type,ID,Name,Price\n';
    services.forEach(s => {
      csv += `Service,${s.id},${s.name},${s.price}\n`;
    });
    drugs.forEach(d => {
      csv += `Drug,${d.id},${d.name},${d.unitPrice}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bill_${selectedAccount.id}.csv`;
    a.click();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Box>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Typography variant="h4" gutterBottom fontWeight="bold">
          Accounts Management
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Manage patient billing and payment records
        </Typography>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <Card sx={{ mb: 3, p: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                placeholder="Search by patient name, patient ID, or account ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                select
                label="Payment Status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                {statuses.map((status) => (
                  <MenuItem key={status} value={status}>
                    {status === 'all' ? 'All Statuses' : status}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Account ID</TableCell>
                  <TableCell onClick={() => handleSort('patientName')} sx={{ cursor: 'pointer', userSelect: 'none' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      Patient Name <SortIcon field="patientName" />
                    </Box>
                  </TableCell>
                  <TableCell>Patient ID</TableCell>
                  <TableCell onClick={() => handleSort('status')} sx={{ cursor: 'pointer', userSelect: 'none' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      Status <SortIcon field="status" />
                    </Box>
                  </TableCell>
                  <TableCell onClick={() => handleSort('amount')} sx={{ cursor: 'pointer', userSelect: 'none' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      Total Amount <SortIcon field="amount" />
                    </Box>
                  </TableCell>
                  <TableCell onClick={() => handleSort('date')} sx={{ cursor: 'pointer', userSelect: 'none' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      Last Updated <SortIcon field="date" />
                    </Box>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <AnimatePresence>
                  {filteredAndSortedAccounts
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map((account, index) => (
                      <motion.tr
                        key={account.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => setSelectedAccount(account)}
                        style={{ cursor: 'pointer' }}
                        component={TableRow}
                        hover
                      >
                        <TableCell>{account.id}</TableCell>
                        <TableCell>{account.patientName}</TableCell>
                        <TableCell>{account.patientId}</TableCell>
                        <TableCell>
                          <Chip
                            label={account.status}
                            color={getStatusColor(account.status)}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" fontWeight="bold">
                            ${account.totalAmount.toFixed(2)}
                          </Typography>
                        </TableCell>
                        <TableCell>{account.lastUpdated}</TableCell>
                      </motion.tr>
                    ))}
                </AnimatePresence>
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={filteredAndSortedAccounts.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={(_, newPage) => setPage(newPage)}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
          />
        </Card>
      </motion.div>

      <Drawer
        anchor="right"
        open={!!selectedAccount}
        onClose={() => setSelectedAccount(null)}
      >
        <Box sx={{ width: 450, p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h5" fontWeight="bold">
              Bill Details
            </Typography>
            <IconButton onClick={() => setSelectedAccount(null)}>
              <Close />
            </IconButton>
          </Box>

          {selectedAccount && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card sx={{ mb: 3, p: 2, bgcolor: 'primary.main', color: 'white' }}>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  {selectedAccount.patientName}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Patient ID: {selectedAccount.patientId}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Account ID: {selectedAccount.id}
                </Typography>
                <Box sx={{ mt: 2 }}>
                  <Chip
                    label={selectedAccount.status}
                    sx={{
                      bgcolor: 'white',
                      color: 'primary.main',
                      fontWeight: 'bold',
                    }}
                  />
                </Box>
              </Card>

              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Services
              </Typography>
              <List>
                {getBillDetails(selectedAccount).services.map((service) => (
                  <ListItem key={service.id} sx={{ px: 0 }}>
                    <ListItemText
                      primary={service.name}
                      secondary={service.department}
                    />
                    <Typography variant="body2" fontWeight="bold">
                      ${service.price.toFixed(2)}
                    </Typography>
                  </ListItem>
                ))}
              </List>

              <Divider sx={{ my: 2 }} />

              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Drugs
              </Typography>
              <List>
                {getBillDetails(selectedAccount).drugs.map((drug) => (
                  <ListItem key={drug.id} sx={{ px: 0 }}>
                    <ListItemText
                      primary={drug.name}
                      secondary={`${drug.dosage} - ${drug.form}`}
                    />
                    <Typography variant="body2" fontWeight="bold">
                      ${drug.unitPrice.toFixed(2)}
                    </Typography>
                  </ListItem>
                ))}
              </List>

              <Divider sx={{ my: 2 }} />

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body1">Services Subtotal:</Typography>
                <Typography variant="body1" fontWeight="bold">
                  ${getBillDetails(selectedAccount).servicesTotal.toFixed(2)}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="body1">Drugs Subtotal:</Typography>
                <Typography variant="body1" fontWeight="bold">
                  ${getBillDetails(selectedAccount).drugsTotal.toFixed(2)}
                </Typography>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h6" fontWeight="bold">
                  Total Amount:
                </Typography>
                <Typography variant="h6" fontWeight="bold" color="primary.main">
                  ${selectedAccount.totalAmount.toFixed(2)}
                </Typography>
              </Box>

              <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 3 }}>
                Last Updated: {selectedAccount.lastUpdated}
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<Download />}
                    onClick={handleExport}
                  >
                    Export CSV
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<Print />}
                    onClick={handlePrint}
                  >
                    Print
                  </Button>
                </Grid>
              </Grid>
            </motion.div>
          )}
        </Box>
      </Drawer>
    </Box>
  );
};
