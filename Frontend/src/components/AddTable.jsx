// // src/components/AddTable.jsx
// import React, { useState, useEffect } from 'react';
// import {
//   Box,
//   Button,
//   Paper,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   IconButton,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   TextField,
//   Typography
// } from '@mui/material';
// import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';
// import { tableAPI } from '../services/api';
// import toast from 'react-hot-toast';

// const AddTable = () => {
//   const [tables, setTables] = useState([]);
//   const [open, setOpen] = useState(false);
//   const [editingTable, setEditingTable] = useState(null);
//   const [formData, setFormData] = useState({
//     tableNumber: ''
//   });

//   useEffect(() => {
//     fetchTables();
//   }, []);

//   const fetchTables = async () => {
//     try {
//       const response = await tableAPI.getAll();
//       setTables(response.data);
//     } catch (error) {
//       toast.error('Failed to fetch tables');
//     }
//   };

//   const handleOpen = (table = null) => {
//     if (table) {
//       setEditingTable(table);
//       setFormData({ tableNumber: table.tableNumber.toString() });
//     } else {
//       setEditingTable(null);
//       setFormData({ tableNumber: '' });
//     }
//     setOpen(true);
//   };

//   const handleClose = () => {
//     setOpen(false);
//     setEditingTable(null);
//     setFormData({ tableNumber: '' });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const tableData = {
//         tableNumber: parseInt(formData.tableNumber)
//       };

//       if (editingTable) {
//         await tableAPI.update(editingTable.id, tableData);
//         toast.success('Table updated successfully');
//       } else {
//         await tableAPI.create(tableData);
//         toast.success('Table added successfully');
//       }

//       handleClose();
//       fetchTables();
//     } catch (error) {
//       toast.error('Failed to save table');
//     }
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm('Are you sure you want to delete this table?')) {
//       try {
//         await tableAPI.delete(id);
//         toast.success('Table deleted successfully');
//         fetchTables();
//       } catch (error) {
//         toast.error('Failed to delete table');
//       }
//     }
//   };

//   return (
//     <Box>
//       <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
//         <Typography variant="h4" gutterBottom>
//           Table Management
//         </Typography>
//         <Button
//           variant="contained"
//           startIcon={<AddIcon />}
//           onClick={() => handleOpen()}
//         >
//           Add Table
//         </Button>
//       </Box>

//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell>Table Number</TableCell>
//               <TableCell>Status</TableCell>
//               <TableCell>Actions</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {tables.map((table) => (
//               <TableRow key={table.id}>
//                 <TableCell>Table {table.tableNumber}</TableCell>
//                 <TableCell>
//                   <Box
//                     sx={{
//                       display: 'inline-block',
//                       padding: '4px 12px',
//                       borderRadius: '12px',
//                       backgroundColor: table.isOccupied ? '#ffebee' : '#e8f5e8',
//                       color: table.isOccupied ? '#c62828' : '#2e7d32',
//                       fontSize: '0.875rem',
//                       fontWeight: '500'
//                     }}
//                   >
//                     {table.isOccupied ? 'Occupied' : 'Available'}
//                   </Box>
//                 </TableCell>
//                 <TableCell>
//                   <IconButton onClick={() => handleOpen(table)} color="primary">
//                     <EditIcon />
//                   </IconButton>
//                   <IconButton onClick={() => handleDelete(table.id)} color="error">
//                     <DeleteIcon />
//                   </IconButton>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
//         <DialogTitle>
//           {editingTable ? 'Edit Table' : 'Add New Table'}
//         </DialogTitle>
//         <form onSubmit={handleSubmit}>
//           <DialogContent>
//             <TextField
//               autoFocus
//               margin="dense"
//               label="Table Number"
//               type="number"
//               fullWidth
//               variant="outlined"
//               value={formData.tableNumber}
//               onChange={(e) => setFormData({ ...formData, tableNumber: e.target.value })}
//               required
//             />
//           </DialogContent>
//           <DialogActions>
//             <Button onClick={handleClose}>Cancel</Button>
//             <Button type="submit" variant="contained">
//               {editingTable ? 'Update' : 'Add'}
//             </Button>
//           </DialogActions>
//         </form>
//       </Dialog>
//     </Box>
//   );
// };

// export default AddTable;

// src/components/AddTable.jsx
import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Card,
  Grid,
  Chip,
  Avatar,
  InputAdornment,
  Tooltip,
  Fade,
  Zoom,
  TablePagination,
  CircularProgress,
  Badge,
  Switch,
  FormControlLabel,
} from "@mui/material";
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  TableRestaurant,
  EventSeat,
  Group,
  Search,
  Refresh,
  Star,
} from "@mui/icons-material";
import {
  FaChair,
  FaPlus,
  FaEdit,
  FaTrash,
  FaSearch,
  FaSync,
  FaUsers,
  FaCrown,
  FaDoorOpen,
  FaDoorClosed,
} from "react-icons/fa";
import { GiRoundTable } from "react-icons/gi";
import { tableAPI } from "../services/api";
import toast from "react-hot-toast";
import { MdDelete } from "react-icons/md";
import { FaEye, FaRegEdit } from "react-icons/fa";
const AddTable = () => {
  const [tables, setTables] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingTable, setEditingTable] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [formData, setFormData] = useState({
    tableNumber: "",
    capacity: 4,
    location: "",
    isVIP: false,
  });
  // Pagination states
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [tableLoading, setTableLoading] = useState(false);
  useEffect(() => {
    fetchTables();
  }, []);

  const fetchTables = async () => {
    setLoading(true);
    try {
      const response = await tableAPI.getAll();
      setTables(response.data);
    } catch (error) {
      toast.error("Failed to fetch tables");
    } finally {
      setLoading(false);
    }
  };
  // Pagination handlers
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  const handleOpen = (table = null) => {
    if (table) {
      setEditingTable(table);
      setFormData({
        tableNumber: table.tableNumber.toString(),
        capacity: table.capacity || 4,
        location: table.location || "",
        isVIP: table.isVIP || false,
      });
    } else {
      setEditingTable(null);
      setFormData({ tableNumber: "", capacity: 4, location: "", isVIP: false });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingTable(null);
    setFormData({ tableNumber: "", capacity: 4, location: "", isVIP: false });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const tableData = {
        tableNumber: parseInt(formData.tableNumber),
        capacity: parseInt(formData.capacity),
        location: formData.location,
        isVIP: formData.isVIP,
      };

      if (editingTable) {
        await tableAPI.update(editingTable.id, tableData);
        toast.success("Table updated successfully! 🎉");
      } else {
        await tableAPI.create(tableData);
        toast.success("Table added successfully! ✅");
      }

      handleClose();
      fetchTables();
    } catch (error) {
      toast.error("Failed to save table");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this table?")) {
      try {
        await tableAPI.delete(id);
        toast.success("Table deleted successfully! 🗑️");
        fetchTables();
      } catch (error) {
        toast.error("Failed to delete table");
      }
    }
  };

  const toggleTableStatus = async (table) => {
    try {
      await tableAPI.update(table.id, { isOccupied: !table.isOccupied });
      toast.success(`Table ${!table.isOccupied ? "occupied" : "available"}!`);
      fetchTables();
    } catch (error) {
      toast.error("Failed to update table status");
    }
  };

  const getStatusIcon = (isOccupied) => {
    return isOccupied ? <FaDoorClosed /> : <FaDoorOpen />;
  };

  const getCapacityColor = (capacity) => {
    if (capacity <= 2) return "success";
    if (capacity <= 4) return "primary";
    if (capacity <= 6) return "warning";
    return "error";
  };

  const filteredTables = tables.filter(
    (table) =>
      table.tableNumber.toString().includes(searchTerm) ||
      table.location?.toLowerCase().includes(searchTerm.toLowerCase())
  );
  // Paginate data
  const paginatedData = filteredTables.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );
  const stats = {
    total: tables.length,
    occupied: tables.filter((t) => t.isOccupied).length,
    available: tables.filter((t) => !t.isOccupied).length,
    vip: tables.filter((t) => t.isVIP).length,
  };

  return (
    <Box sx={{ p: 1 }}>
      {/* Header Section */}
      <Fade in timeout={800}>
        <Box sx={{ mb: 4 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 3,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <GiRoundTable
                size={36}
                style={{ color: "#667eea", marginRight: 12 }}
              />
              <Typography variant="h4" fontWeight="bold" color="text.primary">
                Table Management
              </Typography>
            </Box>
            <Button
              variant="contained"
              startIcon={<FaPlus size={16} />}
              onClick={() => handleOpen()}
              sx={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                borderRadius: 3,
                px: 3,
                py: 1,
                fontWeight: "bold",
                boxShadow: "0 4px 15px rgba(102, 126, 234, 0.3)",
                "&:hover": {
                  boxShadow: "0 6px 20px rgba(102, 126, 234, 0.4)",
                  transform: "translateY(-2px)",
                },
              }}
            >
              Add New Table
            </Button>
          </Box>

          {/* Stats Cards */}
          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  p: 2,
                  textAlign: "center",
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "white",
                  borderRadius: 3,
                }}
              >
                <Typography variant="h3" fontWeight="bold">
                  {stats.total}
                </Typography>
                <Typography variant="body2">Total Tables</Typography>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  p: 2,
                  textAlign: "center",
                  borderRadius: 3,
                  boxShadow: 3,
                  background:
                    stats.available > 0
                      ? "linear-gradient(135deg, #4CAF50 0%, #45a049 100%)"
                      : "grey.100",
                  color: stats.available > 0 ? "white" : "text.primary",
                }}
              >
                <Typography variant="h4" fontWeight="bold">
                  {stats.available}
                </Typography>
                <Typography variant="body2">Available</Typography>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  p: 2,
                  textAlign: "center",
                  borderRadius: 3,
                  boxShadow: 3,
                  background:
                    stats.occupied > 0
                      ? "linear-gradient(135deg, #f44336 0%, #d32f2f 100%)"
                      : "grey.100",
                  color: stats.occupied > 0 ? "white" : "text.primary",
                }}
              >
                <Typography variant="h4" fontWeight="bold">
                  {stats.occupied}
                </Typography>
                <Typography variant="body2">Occupied</Typography>
              </Card>
            </Grid>
            {/* <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  p: 2,
                  textAlign: "center",
                  borderRadius: 3,
                  boxShadow: 3,
                  background:
                    stats.vip > 0
                      ? "linear-gradient(135deg, #FFD700 0%, #FFC400 100%)"
                      : "grey.100",
                  color: stats.vip > 0 ? "white" : "text.primary",
                }}
              >
                <Typography variant="h4" fontWeight="bold">
                  {stats.vip}
                </Typography>
                <Typography variant="body2">VIP Tables</Typography>
              </Card>
            </Grid> */}
          </Grid>

          {/* Search and Refresh */}

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 3,
            }}
          >
            <TextField
              placeholder="Search Table Number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <FaSearch color="#667eea" />
                  </InputAdornment>
                ),
              }}
              sx={{
                width: { xs: "70%", sm: "50%", md: "40%" },
                "& .MuiOutlinedInput-root": {
                  borderRadius: 3,
                  backgroundColor: "#fff",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                  },
                },
              }}
            />

            <Tooltip title="Refresh">
              <IconButton
                onClick={fetchTables}
                sx={{
                  ml: 2,
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "white",
                  borderRadius: 2,
                  p: 1.5,
                  "&:hover": {
                    background:
                      "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                  },
                  boxShadow: "0 2px 5px rgba(0,0,0,0.15)",
                }}
              >
                <FaSync />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      </Fade>

      {/* Tables Grid View */}
      <Zoom in timeout={600}>
        <Box
          sx={{
            position: "relative",
            minHeight: 400,
          }}
        >
          {/* ✅ Centered Loader Overlay */}
          {loading && (
            <Fade in={loading} timeout={500}>
              <Box
                sx={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  zIndex: 10,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "rgba(255,255,255,0.6)",
                  width: "100%",
                  height: "100%",
                  backdropFilter: "blur(3px)",
                  borderRadius: 3,
                }}
              >
                <CircularProgress
                  size={60}
                  thickness={4}
                  sx={{
                    color: "transparent",
                    background:
                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    borderRadius: "50%",
                    p: 1,
                  }}
                />
                <Typography
                  variant="body1"
                  sx={{ mt: 2, color: "#444", fontWeight: 500 }}
                >
                  Loading tables...
                </Typography>
              </Box>
            </Fade>
          )}

          {/* ✅ Grid of Tables */}
          <Grid container spacing={3}>
            {filteredTables.map((table) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={table.id}>
                <Card
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
                    transition: "all 0.3s ease",
                    border: table.isVIP
                      ? "2px solid #FFD700"
                      : "2px solid transparent",
                    background: table.isOccupied
                      ? "linear-gradient(135deg, #ffebee 0%, #ffcdd2 100%)"
                      : "linear-gradient(135deg, #e8f5e8 0%, #c8e6c9 100%)",
                    "&:hover": {
                      transform: "translateY(-5px)",
                      boxShadow: "0 12px 40px rgba(0,0,0,0.15)",
                    },
                  }}
                >
                  <Box sx={{ textAlign: "center" }}>
                    {/* Table Header */}
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 2,
                      }}
                    >
                      {table.isVIP && <FaCrown size={20} color="#FFD700" />}
                      <Avatar
                        sx={{
                          bgcolor: table.isOccupied
                            ? "error.main"
                            : "success.main",
                          width: 60,
                          height: 60,
                          mx: "auto",
                        }}
                      >
                        <GiRoundTable size={28} />
                      </Avatar>
                    </Box>

                    {/* Table Info */}
                    <Typography variant="h5" fontWeight="bold" gutterBottom>
                      Table {table.tableNumber}
                    </Typography>

                    {/* Status */}
                    <Box sx={{ mb: 3 }}>
                      <Chip
                        icon={getStatusIcon(table.isOccupied)}
                        label={table.isOccupied ? "Occupied" : "Available"}
                        color={table.isOccupied ? "error" : "success"}
                        variant="filled"
                        sx={{ fontWeight: "bold" }}
                      />
                    </Box>

                    {/* Actions */}
                    <Box
                      sx={{ display: "flex", justifyContent: "center", gap: 1 }}
                    >
                      {/* <Tooltip
                  title={
                    table.isOccupied ? "Mark Available" : "Mark Occupied"
                  }
                >
                  <IconButton
                    onClick={() => toggleTableStatus(table)}
                    sx={{
                      background: table.isOccupied
                        ? "rgba(76, 175, 80, 0.1)"
                        : "rgba(244, 67, 54, 0.1)",
                      "&:hover": {
                        background: table.isOccupied
                          ? "success.main"
                          : "error.main",
                        color: "white",
                      },
                    }}
                  >
                    {getStatusIcon(!table.isOccupied)}
                  </IconButton>
                </Tooltip> */}

                      <Tooltip title="Edit">
                        <Button
                          variant="contained"
                          onClick={() => handleOpen(table)}
                          className="!bg-white !text-blue-600 hover:!bg-blue-600 hover:!text-white !shadow-none !hover:shadow-none rounded-md flex items-center justify-center "
                        >
                          <FaRegEdit className="w-5 h-5" />
                        </Button>
                      </Tooltip>

                      <Tooltip title="Delete">
                        <Button
                          variant="contained"
                          className="!bg-white !text-red-600 hover:!bg-red-600 hover:!text-white !shadow-none !hover:shadow-none rounded-md flex items-center justify-center"
                          onClick={() => handleDelete(table.id)}
                        >
                          <MdDelete className="w-5 h-5" />
                        </Button>
                      </Tooltip>
                    </Box>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Zoom>

      {/* Empty State */}
      {filteredTables.length === 0 && (
        <Box sx={{ textAlign: "center", py: 8 }}>
          <GiRoundTable size={64} color="#ccc" />
          <Typography variant="h6" color="text.secondary" sx={{ mt: 2 }}>
            {searchTerm ? "No tables found" : "No tables added yet"}
          </Typography>
          <Button
            startIcon={<FaPlus />}
            onClick={() => handleOpen()}
            sx={{ mt: 2 }}
            variant="contained"
          >
            Add First Table
          </Button>
        </Box>
      )}

      {/* Add/Edit Dialog */}
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: { borderRadius: 3 },
        }}
      >
        <DialogTitle
          sx={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <GiRoundTable style={{ marginRight: 12 }} />
            {editingTable ? "Edit Table" : "Add New Table"}
          </Box>
        </DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent sx={{ pt: 3 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  autoFocus
                  label="Table Number"
                  type="number"
                  fullWidth
                  variant="outlined"
                  value={formData.tableNumber}
                  onChange={(e) =>
                    setFormData({ ...formData, tableNumber: e.target.value })
                  }
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <GiRoundTable color="#667eea" />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                    },
                  }}
                />
              </Grid>
              {/* <Grid item xs={12} sm={6}>
                <TextField
                  label="Capacity"
                  type="number"
                  fullWidth
                  variant="outlined"
                  value={formData.capacity}
                  onChange={(e) =>
                    setFormData({ ...formData, capacity: e.target.value })
                  }
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <FaUsers color="#667eea" />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                    },
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Location"
                  fullWidth
                  variant="outlined"
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                  placeholder="e.g., Near Window, Garden Area, etc."
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                    },
                  }}
                />
              </Grid> */}
              {/* <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={formData.isVIP}
                      onChange={(e) =>
                        setFormData({ ...formData, isVIP: e.target.checked })
                      }
                      color="warning"
                    />
                  }
                  label={
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <FaCrown style={{ marginRight: 8, color: "#FFD700" }} />
                      <Typography>VIP Table</Typography>
                    </Box>
                  }
                />
              </Grid> */}
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button
              variant="contained"
              onClick={handleClose}
              sx={{
                borderRadius: 2,
                px: 3,
              }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={loading}
              sx={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                borderRadius: 2,
                px: 3,
                "&:hover": {
                  background:
                    "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                },
              }}
            >
              {loading
                ? "Saving..."
                : editingTable
                ? "Update Table"
                : "Add Table"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default AddTable;
