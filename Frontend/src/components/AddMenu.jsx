// // src/components/AddMenu.jsx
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
// import { menuAPI } from '../services/api';
// import toast from 'react-hot-toast';

// const AddMenu = () => {
//   const [menus, setMenus] = useState([]);
//   const [open, setOpen] = useState(false);
//   const [editingMenu, setEditingMenu] = useState(null);
//   const [formData, setFormData] = useState({
//     name: '',
//     price: ''
//   });

//   useEffect(() => {
//     fetchMenus();
//   }, []);

//   const fetchMenus = async () => {
//     try {
//       const response = await menuAPI.getAll();
//       setMenus(response.data);
//     } catch (error) {
//       toast.error('Failed to fetch menus');
//     }
//   };

//   const handleOpen = (menu = null) => {
//     if (menu) {
//       setEditingMenu(menu);
//       setFormData({ name: menu.name, price: menu.price.toString() });
//     } else {
//       setEditingMenu(null);
//       setFormData({ name: '', price: '' });
//     }
//     setOpen(true);
//   };

//   const handleClose = () => {
//     setOpen(false);
//     setEditingMenu(null);
//     setFormData({ name: '', price: '' });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const menuData = {
//         name: formData.name,
//         price: parseFloat(formData.price)
//       };

//       if (editingMenu) {
//         await menuAPI.update(editingMenu.id, menuData);
//         toast.success('Menu updated successfully');
//       } else {
//         await menuAPI.create(menuData);
//         toast.success('Menu added successfully');
//       }

//       handleClose();
//       fetchMenus();
//     } catch (error) {
//       toast.error('Failed to save menu');
//     }
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm('Are you sure you want to delete this menu item?')) {
//       try {
//         await menuAPI.delete(id);
//         toast.success('Menu deleted successfully');
//         fetchMenus();
//       } catch (error) {
//         toast.error('Failed to delete menu');
//       }
//     }
//   };

//   return (
//     <Box>
//       <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
//         <Typography variant="h4" gutterBottom>
//           Menu Management
//         </Typography>
//         <Button
//           variant="contained"
//           startIcon={<AddIcon />}
//           onClick={() => handleOpen()}
//         >
//           Add Menu
//         </Button>
//       </Box>

//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell>Name</TableCell>
//               <TableCell>Price (₹)</TableCell>
//               <TableCell>Actions</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {menus.map((menu) => (
//               <TableRow key={menu.id}>
//                 <TableCell>{menu.name}</TableCell>
//                 <TableCell>₹{menu.price}</TableCell>
//                 <TableCell>
//                   <IconButton onClick={() => handleOpen(menu)} color="primary">
//                     <EditIcon />
//                   </IconButton>
//                   <IconButton onClick={() => handleDelete(menu.id)} color="error">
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
//           {editingMenu ? 'Edit Menu' : 'Add New Menu'}
//         </DialogTitle>
//         <form onSubmit={handleSubmit}>
//           <DialogContent>
//             <TextField
//               autoFocus
//               margin="dense"
//               label="Menu Name"
//               type="text"
//               fullWidth
//               variant="outlined"
//               value={formData.name}
//               onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//               required
//             />
//             <TextField
//               margin="dense"
//               label="Price"
//               type="number"
//               fullWidth
//               variant="outlined"
//               value={formData.price}
//               onChange={(e) => setFormData({ ...formData, price: e.target.value })}
//               required
//             />
//           </DialogContent>
//           <DialogActions>
//             <Button onClick={handleClose}>Cancel</Button>
//             <Button type="submit" variant="contained">
//               {editingMenu ? 'Update' : 'Add'}
//             </Button>
//           </DialogActions>
//         </form>
//       </Dialog>
//     </Box>
//   );
// };

// export default AddMenu;

// src/components/AddMenu.jsx
import React, { useState, useEffect } from "react";
import { MdDelete } from "react-icons/md";
import { FaEye, FaRegEdit } from "react-icons/fa";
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
  Alert,
} from "@mui/material";
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Fastfood,
  AttachMoney,
  Category,
  LocalOffer,
  Search,
  Refresh,
} from "@mui/icons-material";
import {
  FaUtensils,
  FaPlus,
  FaEdit,
  FaTrash,
  FaSearch,
  FaSync,
  FaHamburger,
  FaPizzaSlice,
  FaCoffee,
  FaIceCream,
} from "react-icons/fa";

import { menuAPI } from "../services/api";
import toast from "react-hot-toast";

const AddMenu = () => {
  const [menus, setMenus] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingMenu, setEditingMenu] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
  });

  // Pagination states
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [tableLoading, setTableLoading] = useState(false);

  useEffect(() => {
    fetchMenus();
  }, []);

  const fetchMenus = async () => {
    setLoading(true);
    try {
      const response = await menuAPI.getAll();
      setMenus(response.data);
    } catch (error) {
      toast.error("Failed to fetch menus");
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = (menu = null) => {
    if (menu) {
      setEditingMenu(menu);
      setFormData({
        name: menu.name,
        price: menu.price.toString(),
        category: menu.category || "",
        description: menu.description || "",
      });
    } else {
      setEditingMenu(null);
      setFormData({ name: "", price: "", category: "", description: "" });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingMenu(null);
    setFormData({ name: "", price: "", category: "", description: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const menuData = {
        name: formData.name,
        price: parseFloat(formData.price),
        category: formData.category,
        description: formData.description,
      };

      if (editingMenu) {
        await menuAPI.update(editingMenu.id, menuData);
        toast.success("Menu updated successfully! 🎉");
      } else {
        await menuAPI.create(menuData);
        toast.success("Menu added successfully! ✅");
      }

      handleClose();
      fetchMenus();
    } catch (error) {
      toast.error("Failed to save menu item");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this menu item?")) {
      try {
        await menuAPI.delete(id);
        toast.success("Menu deleted successfully! 🗑️");
        fetchMenus();
      } catch (error) {
        toast.error("Failed to delete menu");
      }
    }
  };

  const getCategoryIcon = (category) => {
    switch (category?.toLowerCase()) {
      case "main course":
        return <FaHamburger />;
      case "pizza":
        return <FaPizzaSlice />;
      case "beverages":
        return <FaCoffee />;
      case "desserts":
        return <FaIceCream />;
      default:
        return <FaUtensils />;
    }
  };

  const getCategoryColor = (category) => {
    switch (category?.toLowerCase()) {
      case "main course":
        return "primary";
      case "pizza":
        return "error";
      case "beverages":
        return "info";
      case "desserts":
        return "secondary";
      default:
        return "default";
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
  const filteredMenus = menus.filter(
    (menu) =>
      menu.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      menu.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );
  // Paginate data
  const paginatedData = filteredMenus.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );
  const stats = {
    total: menus.length,
    mainCourse: menus.filter((m) => m.category?.toLowerCase() === "main course")
      .length,
    beverages: menus.filter((m) => m.category?.toLowerCase() === "beverages")
      .length,
    desserts: menus.filter((m) => m.category?.toLowerCase() === "desserts")
      .length,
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
              <FaUtensils
                size={32}
                style={{ color: "#667eea", marginRight: 12 }}
              />
              <Typography variant="h4" fontWeight="bold" color="text.primary">
                Menu Management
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
              Add New Item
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
                <Typography variant="body2">Total Items</Typography>
              </Card>
            </Grid>

            {/* <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  p: 2,
                  textAlign: "center",
                  borderRadius: 3,
                  boxShadow: 3,
                }}
              >
                <Typography variant="h4" fontWeight="bold" color="primary">
                  {stats.mainCourse}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Main Course
                </Typography>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  p: 2,
                  textAlign: "center",
                  borderRadius: 3,
                  boxShadow: 3,
                }}
              >
                <Typography variant="h4" fontWeight="bold" color="info.main">
                  {stats.beverages}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Beverages
                </Typography>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  p: 2,
                  textAlign: "center",
                  borderRadius: 3,
                  boxShadow: 3,
                }}
              >
                <Typography
                  variant="h4"
                  fontWeight="bold"
                  color="secondary.main"
                >
                  {stats.desserts}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Desserts
                </Typography>
              </Card>
            </Grid> */}
          </Grid>

          {/* Search and Refresh */}
          {/* <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
            <TextField
              placeholder="Search menu items..."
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
                flexGrow: 1,
                "& .MuiOutlinedInput-root": {
                  borderRadius: 3,
                },
              }}
            />
            <Tooltip title="Refresh">
              <IconButton
                onClick={fetchMenus}
                sx={{
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "white",
                  "&:hover": {
                    background:
                      "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                  },
                }}
              >
                <FaSync />
              </IconButton>
            </Tooltip>
          </Box> */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 3,
            }}
          >
            <TextField
              placeholder="Search menu items..."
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
                onClick={fetchMenus}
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

      {/* Menu Table */}
      <Zoom in timeout={600}>
        <TableContainer
          component={Paper}
          sx={{
            borderRadius: 3,
            boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* ✅ Centered Loader */}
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
                  bgcolor: "rgba(255,255,255,0.7)",
                  width: "100%",
                  height: "100%",
                  backdropFilter: "blur(3px)",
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
                  Loading data...
                </Typography>
              </Box>
            </Fade>
          )}

          {/* ✅ Scrollable Wrapper */}
          <Box
            sx={{
              overflowX: "auto",
              width: "100%",
              "&::-webkit-scrollbar": { height: "0px" },
              "&::-webkit-scrollbar-thumb": {
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                borderRadius: "20px",
              },
            }}
          >
            <Table>
              <TableHead>
                <TableRow
                  sx={{
                    background:
                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  }}
                >
                  <TableCell
                    sx={{
                      color: "white",
                      fontWeight: "bold",
                      fontSize: "1rem",
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <Fastfood sx={{ mr: 1 }} />
                      Menu Item
                    </Box>
                  </TableCell>

                  <TableCell
                    sx={{
                      color: "white",
                      fontWeight: "bold",
                      fontSize: "1rem",
                    }}
                  >
                    Price
                  </TableCell>

                  <TableCell
                    sx={{
                      color: "white",
                      fontWeight: "bold",
                      fontSize: "1rem",
                      textAlign: "center",
                    }}
                  >
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {/* ✅ Main Table Data */}
                {tableLoading ? (
                  Array.from(new Array(rowsPerPage)).map((_, index) => (
                    <TableRow key={index}>
                      <TableCell
                        colSpan={5}
                        sx={{ textAlign: "center", py: 3 }}
                      >
                        <CircularProgress size={24} />
                        <Typography variant="body2" sx={{ mt: 1 }}>
                          Loading orders...
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))
                ) : filteredMenus.length > 0 ? (
                  paginatedData.map((menu, index) => (
                    <TableRow
                      key={menu.id}
                      sx={{
                        transition: "all 0.3s ease",
                        "&:hover": {
                          background:
                            "linear-gradient(90deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)",
                          transform: "translateY(-1px)",
                          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                        },
                      }}
                    >
                      <TableCell>
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                          <Avatar
                            className="!bg-blue-600"
                            sx={{
                              bgcolor: "primary.main",
                              mr: 2,
                              width: 40,
                              height: 40,
                            }}
                          >
                            <FaUtensils size={18} />
                          </Avatar>
                          <Box>
                            <Typography variant="subtitle1" fontWeight="bold">
                              {menu.name}
                            </Typography>
                            {menu.description && (
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                {menu.description}
                              </Typography>
                            )}
                          </Box>
                        </Box>
                      </TableCell>

                      <TableCell>
                        <Typography variant="h6" fontWeight="bold">
                          Rs {menu.price}
                        </Typography>
                      </TableCell>

                      <TableCell sx={{ textAlign: "center" }}>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            gap: 1,
                          }}
                        >
                          <Tooltip title="Edit">
                            <Button
                              variant="contained"
                              onClick={() => handleOpen(menu)}
                              className="!bg-white !text-blue-600 hover:!bg-blue-600 hover:!text-white !shadow-none rounded-md"
                            >
                              <FaRegEdit className="w-5 h-5" />
                            </Button>
                          </Tooltip>
                          <Tooltip title="Delete">
                            <Button
                              variant="contained"
                              className="!bg-white !text-red-600 hover:!bg-red-600 hover:!text-white !shadow-none rounded-md"
                              onClick={() => handleDelete(menu.id)}
                            >
                              <MdDelete className="w-5 h-5" />
                            </Button>
                          </Tooltip>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={3} sx={{ textAlign: "center", py: 8 }}>
                      <FaUtensils size={48} color="#ccc" />
                      <Typography
                        variant="h6"
                        color="text.secondary"
                        sx={{ mt: 2 }}
                      >
                        {searchTerm
                          ? "No menu items found"
                          : "No menu items added yet"}
                      </Typography>
                      <Button
                        startIcon={<FaPlus />}
                        onClick={() => handleOpen()}
                        sx={{ mt: 2 }}
                      >
                        Add First Item
                      </Button>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Box>

          {/* ✅ Pagination (Outside TableBody) */}
          {filteredMenus.length > 0 && (
            <TablePagination
              rowsPerPageOptions={[10, 20, 50, 100]}
              component="div"
              count={filteredMenus.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              sx={{
                borderTop: "1px solid rgba(224, 224, 224, 1)",
                bgcolor: "#f9fafb",
                "& .MuiTablePagination-actions button": {
                  color: "#667eea",
                },
                "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows":
                  {
                    color: "#374151",
                    fontWeight: 500,
                  },
              }}
            />
          )}
        </TableContainer>
      </Zoom>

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
            <FaUtensils style={{ marginRight: 12 }} />
            {editingMenu ? "Edit Menu Item" : "Add New Menu Item"}
          </Box>
        </DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent sx={{ pt: 3 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  autoFocus
                  label="Menu Name"
                  fullWidth
                  variant="outlined"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                    },
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Price"
                  type="number"
                  fullWidth
                  variant="outlined"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        {/* <FaRupeeSign /> */}
                        RS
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
                  label="Category"
                  fullWidth
                  variant="outlined"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                    },
                  }}
                />
              </Grid> */}
              {/* <Grid item xs={12}>
                <TextField
                  label="Description"
                  fullWidth
                  multiline
                  rows={3}
                  variant="outlined"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                    },
                  }}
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
              {loading ? "Saving..." : editingMenu ? "Update Item" : "Add Item"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default AddMenu;
