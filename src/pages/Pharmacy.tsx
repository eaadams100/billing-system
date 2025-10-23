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
  Chip,
  Drawer,
  Typography,
  IconButton,
  MenuItem,
  Grid,
  Divider,
} from '@mui/material';
import { Search, Close, ArrowUpward, ArrowDownward } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { mockDrugs, Drug } from '../data/mockData';

type SortField = 'name' | 'price' | 'stock' | 'expiry';
type SortOrder = 'asc' | 'desc';

export const Pharmacy = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedDrug, setSelectedDrug] = useState<Drug | null>(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

  const categories = ['all', ...new Set(mockDrugs.map(d => d.category))];

  const filteredAndSortedDrugs = useMemo(() => {
    let filtered = mockDrugs.filter(drug => {
      const matchesSearch = drug.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        drug.brand.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || drug.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });

    filtered.sort((a, b) => {
      let aValue: string | number;
      let bValue: string | number;

      switch (sortField) {
        case 'price':
          aValue = a.unitPrice;
          bValue = b.unitPrice;
          break;
        case 'stock':
          aValue = a.stockQty;
          bValue = b.stockQty;
          break;
        case 'expiry':
          aValue = a.expiryDate;
          bValue = b.expiryDate;
          break;
        default:
          aValue = a.name;
          bValue = b.name;
      }

      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [searchQuery, categoryFilter, sortField, sortOrder]);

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

  return (
    <Box>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Typography variant="h4" gutterBottom fontWeight="bold">
          Pharmacy Management
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Manage and track pharmaceutical inventory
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
                placeholder="Search drugs by name or brand..."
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
                label="Category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                {categories.map((category) => (
                  <MenuItem key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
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
                  <TableCell>Drug ID</TableCell>
                  <TableCell onClick={() => handleSort('name')} sx={{ cursor: 'pointer', userSelect: 'none' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      Name <SortIcon field="name" />
                    </Box>
                  </TableCell>
                  <TableCell>Brand</TableCell>
                  <TableCell>Dosage</TableCell>
                  <TableCell>Form</TableCell>
                  <TableCell onClick={() => handleSort('price')} sx={{ cursor: 'pointer', userSelect: 'none' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      Unit Price <SortIcon field="price" />
                    </Box>
                  </TableCell>
                  <TableCell onClick={() => handleSort('stock')} sx={{ cursor: 'pointer', userSelect: 'none' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      Stock <SortIcon field="stock" />
                    </Box>
                  </TableCell>
                  <TableCell onClick={() => handleSort('expiry')} sx={{ cursor: 'pointer', userSelect: 'none' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      Expiry Date <SortIcon field="expiry" />
                    </Box>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <AnimatePresence>
                  {filteredAndSortedDrugs
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map((drug, index) => (
                      <motion.tr
                        key={drug.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => setSelectedDrug(drug)}
                        style={{ cursor: 'pointer' }}
                        component={TableRow}
                        hover
                      >
                        <TableCell>{drug.id}</TableCell>
                        <TableCell>{drug.name}</TableCell>
                        <TableCell>{drug.brand}</TableCell>
                        <TableCell>{drug.dosage}</TableCell>
                        <TableCell>{drug.form}</TableCell>
                        <TableCell>${drug.unitPrice.toFixed(2)}</TableCell>
                        <TableCell>
                          <Chip
                            label={drug.stockQty}
                            color={drug.stockQty < 400 ? 'error' : 'success'}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>{drug.expiryDate}</TableCell>
                      </motion.tr>
                    ))}
                </AnimatePresence>
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={filteredAndSortedDrugs.length}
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
        open={!!selectedDrug}
        onClose={() => setSelectedDrug(null)}
      >
        <Box sx={{ width: 400, p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h5" fontWeight="bold">
              Drug Details
            </Typography>
            <IconButton onClick={() => setSelectedDrug(null)}>
              <Close />
            </IconButton>
          </Box>

          {selectedDrug && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Box sx={{ mb: 3 }}>
                <Typography variant="caption" color="text.secondary">
                  Drug ID
                </Typography>
                <Typography variant="body1" fontWeight="bold">
                  {selectedDrug.id}
                </Typography>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Box sx={{ mb: 3 }}>
                <Typography variant="caption" color="text.secondary">
                  Name
                </Typography>
                <Typography variant="h6" fontWeight="bold">
                  {selectedDrug.name}
                </Typography>
              </Box>

              <Grid container spacing={2} sx={{ mb: 2 }}>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Brand
                  </Typography>
                  <Typography variant="body1">{selectedDrug.brand}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Category
                  </Typography>
                  <Typography variant="body1">{selectedDrug.category}</Typography>
                </Grid>
              </Grid>

              <Grid container spacing={2} sx={{ mb: 2 }}>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Dosage
                  </Typography>
                  <Typography variant="body1">{selectedDrug.dosage}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Form
                  </Typography>
                  <Typography variant="body1">{selectedDrug.form}</Typography>
                </Grid>
              </Grid>

              <Divider sx={{ my: 2 }} />

              <Grid container spacing={2} sx={{ mb: 2 }}>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Unit Price
                  </Typography>
                  <Typography variant="h6" color="primary.main" fontWeight="bold">
                    ${selectedDrug.unitPrice.toFixed(2)}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Stock Quantity
                  </Typography>
                  <Typography variant="h6" fontWeight="bold">
                    {selectedDrug.stockQty}
                  </Typography>
                </Grid>
              </Grid>

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Expiry Date
                </Typography>
                <Typography variant="body1" fontWeight="bold">
                  {selectedDrug.expiryDate}
                </Typography>
              </Box>
            </motion.div>
          )}
        </Box>
      </Drawer>
    </Box>
  );
};
