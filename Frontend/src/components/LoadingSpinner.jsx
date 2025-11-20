// // src/components/LoadingSpinner.jsx
// import React from "react";
// import { Box, CircularProgress, Typography, Backdrop } from "@mui/material";

// const LoadingSpinner = ({ message = "Loading...", fullScreen = false }) => {
//   if (fullScreen) {
//     return (
//       <Backdrop open={true} sx={{ color: "#fff", zIndex: 9999 }}>
//         <Box
//           sx={{
//             display: "flex",
//             flexDirection: "column",
//             alignItems: "center",
//             gap: 2,
//           }}
//         >
//           <CircularProgress color="inherit" />
//           <Typography variant="h6">{message}</Typography>
//         </Box>
//       </Backdrop>
//     );
//   }

//   return (
//     <Box
//       sx={{
//         display: "flex",
//         flexDirection: "column",
//         justifyContent: "center",
//         alignItems: "center",
//         height: "50vh",
//         gap: 2,
//       }}
//     >
//       <CircularProgress size={60} />
//       <Typography variant="h6" color="textSecondary">
//         {message}
//       </Typography>
//     </Box>
//   );
// };

// export default LoadingSpinner;

// src/components/LoadingSpinner.jsx
import React from "react";
import { Box, CircularProgress, Typography, Backdrop } from "@mui/material";

const LoadingSpinner = ({ message = "Loading...", fullScreen = false }) => {
  const gradientColor = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";

  const spinnerStyle = {
    background: gradientColor,
    borderRadius: "50%",
    padding: 4,
    boxSizing: "content-box",
  };

  if (fullScreen) {
    return (
      <Backdrop open={true} sx={{ color: "#fff", zIndex: 9999 }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Box sx={spinnerStyle}>
            <CircularProgress size={80} thickness={4} sx={{ color: "#fff" }} />
          </Box>
          <Typography variant="h6" sx={{ color: "#fff" }}>
            {message}
          </Typography>
        </Box>
      </Backdrop>
    );
  }

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "50vh",
        gap: 2,
      }}
    >
      <Box sx={spinnerStyle}>
        <CircularProgress size={60} thickness={4} sx={{ color: "#fff" }} />
      </Box>
      <Typography variant="h6" color="textSecondary">
        {message}
      </Typography>
    </Box>
  );
};

export default LoadingSpinner;
