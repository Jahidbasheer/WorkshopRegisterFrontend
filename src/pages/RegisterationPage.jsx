
import Paper from '@mui/material/Paper';
import React, { useState } from "react";
import { Box, TextField, Button, Typography, Container } from "@mui/material";
import Swal from "sweetalert2";
import { addRegistrationAPI } from "../services/allAPIs"; 
import { Link as RouterLink } from "react-router-dom";

const RegisterationPage = () => {

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    place: "",
  });

  // handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // register button click
  const handleRegister = async () => {
    const { name, phone, email, place } = formData;

    if (!name || !phone || !email || !place) {
      Swal.fire("Missing Details", "Please fill all the fields!", "warning");
      return;
    }

    try {
      await addRegistrationAPI(formData); 

      Swal.fire({
        title: "Registration Successful!",
        text: "You have successfully registered for the Robotics Workshop.",
        icon: "success",
        confirmButtonText: "OK",
      }).then(() => {
        window.location.href = "/"; 
      });
    } catch (error) {
      Swal.fire("Error", "Unable to register. Please try again.", "error");
    }
  };
  return (
    <div>
      <Box
            sx={{
              minHeight: "100vh",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor:"black",
            }}
          >
            <Container
              maxWidth="sm"
              sx={{
                backgroundColor: "white",
                p: 4,
                borderRadius: 3,
                boxShadow: 5,
                textAlign: "center",
              }}
            >
              <Typography variant="h4" fontWeight="bold" mb={3}>
                Workshop Registration
              </Typography>

              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <TextField
                  label="Full Name"
                  name="name"
                  variant="outlined"
                  onChange={handleChange}
                  required
                />
                <TextField
                  label="Phone Number"
                  name="phone"
                  variant="outlined"
                  onChange={handleChange}
                  required
                />
                <TextField
                  label="Email Address"
                  name="email"
                  variant="outlined"
                  onChange={handleChange}
                  required
                />
                <TextField
                  label="Place"
                  name="place"
                  variant="outlined"
                  onChange={handleChange}
                  required
                />

                <Button
                  variant="contained"
                  sx={{ mt: 2, backgroundColor: "#1976d2" }}
                  onClick={handleRegister}
                >
                  Register
                </Button>
              </Box>
            </Container>
          </Box>
    </div>
  )
}

export default RegisterationPage