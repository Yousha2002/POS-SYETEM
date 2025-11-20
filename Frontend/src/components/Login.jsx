// // src/components/Login.jsx
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
// import {
//   Box,
//   Paper,
//   TextField,
//   Button,
//   Typography,
//   Container,
//   Alert
// } from '@mui/material';
// import { Restaurant as RestaurantIcon } from '@mui/icons-material';
// import toast from 'react-hot-toast';

// const Login = () => {
//   const [formData, setFormData] = useState({
//     email: 'admin@restaurant.com',
//     password: 'password123'
//   });
//   const [loading, setLoading] = useState(false);
//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     const result = await login(formData.email, formData.password);

//     if (result.success) {
//       toast.success('Login successful!');
//       navigate('/dashboard');
//     } else {
//       toast.error(result.message);
//     }

//     setLoading(false);
//   };

//   return (
//     <Container component="main" maxWidth="xs">
//       <Box
//         sx={{
//           marginTop: 8,
//           display: 'flex',
//           flexDirection: 'column',
//           alignItems: 'center',
//         }}
//       >
//         <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
//           <RestaurantIcon sx={{ fontSize: 40, color: 'primary.main', mr: 1 }} />
//           <Typography component="h1" variant="h4" fontWeight="bold">
//             Restaurant Manager
//           </Typography>
//         </Box>

//         <Paper elevation={3} sx={{ padding: 4, width: '100%' }}>
//           <Typography component="h2" variant="h5" align="center" gutterBottom>
//             Sign In
//           </Typography>

//           <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
//             <TextField
//               margin="normal"
//               required
//               fullWidth
//               id="email"
//               label="Email Address"
//               name="email"
//               autoComplete="email"
//               autoFocus
//               value={formData.email}
//               onChange={handleChange}
//             />
//             <TextField
//               margin="normal"
//               required
//               fullWidth
//               name="password"
//               label="Password"
//               type="password"
//               id="password"
//               autoComplete="current-password"
//               value={formData.password}
//               onChange={handleChange}
//             />
//             <Button
//               type="submit"
//               fullWidth
//               variant="contained"
//               sx={{ mt: 3, mb: 2 }}
//               disabled={loading}
//             >
//               {loading ? 'Signing In...' : 'Sign In'}
//             </Button>
//           </Box>
//         </Paper>
//       </Box>
//     </Container>
//   );
// };

// export default Login;

// src/components/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Container,
  InputAdornment,
  IconButton,
  Fade,
  Zoom,
} from "@mui/material";
import {
  Restaurant as RestaurantIcon,
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  Person,
} from "@mui/icons-material";
import { FaUtensils, FaUserTie } from "react-icons/fa";
import toast from "react-hot-toast";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "admin@restaurant.com",
    password: "password123",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const result = await login(formData.email, formData.password);

    if (result.success) {
      toast.success("Login successful!");
      navigate("/dashboard");
    } else {
      toast.error(result.message);
    }

    setLoading(false);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",

        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: 2,
      }}
    >
      <Fade in timeout={800}>
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mb: 2,
            }}
          >
            <RestaurantIcon
              sx={{
                fontSize: 50,
                color: "white",
                mr: 2,
                filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))",
              }}
            />
            <FaUtensils
              style={{
                fontSize: 40,
                color: "white",
                filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))",
              }}
            />
          </Box>
          <Typography
            component="h1"
            variant="h3"
            fontWeight="bold"
            color="white"
            sx={{ textShadow: "0 2px 4px rgba(0,0,0,0.3)" }}
          >
            Restaurant Manager
          </Typography>
          <Typography
            variant="h6"
            color="white"
            sx={{
              opacity: 0.9,
              textShadow: "0 1px 2px rgba(0,0,0,0.3)",
              mt: 1,
            }}
          >
            Welcome back! Please sign in
          </Typography>
        </Box>
      </Fade>

      <Zoom in timeout={600}>
        <Paper
          elevation={8}
          sx={{
            padding: 4,
            width: "100%",
            maxWidth: 420, 
            borderRadius: 3,
            background: "rgba(255, 255, 255, 0.95)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
          }}
        >
          <Box sx={{ textAlign: "center", mb: 3 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mb: 2,
              }}
            >
              <FaUserTie
                style={{ fontSize: 24, color: "#667eea", marginRight: 8 }}
              />
              <Typography
                component="h2"
                variant="h5"
                fontWeight="600"
                color="primary"
              >
                Administrator Login
              </Typography>
            </Box>
          </Box>

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="Email Address"
              name="email"
              autoComplete="email"
              autoFocus
              value={formData.email}
              onChange={handleChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email sx={{ color: "primary.main" }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                mb: 2,
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  "&:hover fieldset": {
                    borderColor: "primary.main",
                  },
                },
              }}
            />

            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type={showPassword ? "text" : "password"}
              id="password"
              autoComplete="current-password"
              value={formData.password}
              onChange={handleChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock sx={{ color: "primary.main" }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleClickShowPassword}
                      edge="end"
                      sx={{ color: "primary.main" }}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{
                mb: 3,
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  "&:hover fieldset": {
                    borderColor: "primary.main",
                  },
                },
              }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading}
              sx={{
                mt: 1,
                mb: 2,
                py: 1.5,
                borderRadius: 2,
                fontSize: "1.1rem",
                fontWeight: "600",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                boxShadow: "0 4px 15px 0 rgba(0, 0, 0, 0.2)",
                "&:hover": {
                  boxShadow: "0 6px 20px 0 rgba(0, 0, 0, 0.3)",
                  transform: "translateY(-1px)",
                },
                "&:disabled": {
                  background: "grey.300",
                },
              }}
            >
              {loading ? (
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Box
                    sx={{
                      width: 20,
                      height: 20,
                      border: "2px solid transparent",
                      borderTop: "2px solid white",
                      borderRadius: "50%",
                      animation: "spin 1s linear infinite",
                      mr: 1,
                    }}
                  />
                  Signing In...
                </Box>
              ) : (
                "Sign In"
              )}
            </Button>

            <Box sx={{ textAlign: "center", mt: 2 }}>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ fontSize: "0.75rem" }}
              >
                Demo Credentials: admin@restaurant.com / password123
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Zoom>
    </Box>
  );
};

export default Login;
