import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  CircularProgress,
  TableContainer,
  Box,
} from "@mui/material";
import "../styles/landingPage.css";
import { formatDisplayDate, formatCommitment } from "../utils/formatters";
import { useNavigate } from "react-router-dom";

// Types
interface InvestorApi {
  id: number;
  investorName: string;
  type: string;
  dateAdded: string; 
  investorCountry: string; 
  totalCommitment: string;
}


const InvestorDashboard: React.FC = () => {
  const [investors, setInvestors] = useState<InvestorApi[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch data from NestJS API
    fetch("http://localhost:3000/investor")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        console.log("Data received:", data);
        if (data) {
          setInvestors(data);
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, []);

  return (
    <Container maxWidth={false} disableGutters className="investors-container">
      <Typography
        variant="h1"
        component="h1"
        gutterBottom
        className="investors-heading"
      >
        Investors
      </Typography>

      {loading ? (
        <div style={{ display: "flex", justifyContent: "center" }}>
          <CircularProgress />
        </div>
      ) : (
        <Box className="investors-table-wrapper">
          <TableContainer className="investors-table-container">
            <Table stickyHeader className="investors-table">
              <TableHead>
                <TableRow>
                  <TableCell>Id</TableCell>
                  <TableCell>Name</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Date Added</TableCell>
                  <TableCell>Address</TableCell>
                  <TableCell>Total Commitment</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {investors.map((investor) => (
                  <TableRow key={investor.id} hover>
                    <TableCell>{investor.id}</TableCell>
                    <TableCell>{investor.investorName}</TableCell>
                    <TableCell>{investor.type}</TableCell>
                    <TableCell>
                      {formatDisplayDate(investor.dateAdded)}
                    </TableCell>
                    <TableCell>{investor.investorCountry}</TableCell>
                    <TableCell>
                      <Typography
                        component="span"
                        variant="inherit"
                        className="commitment-link"
                        onClick={() =>
                          navigate("/commitments", {
                            state: {
                              investorId: investor.id,
                              investorName: investor.investorName,
                            },
                          })
                        }
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            navigate("/commitments", {
                              state: {
                                investorId: investor.id,
                                investorName: investor.investorName,
                              },
                            });
                          }
                        }}
                      >
                        {formatCommitment(investor.totalCommitment)}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      )}
    </Container>
  );
};

export default InvestorDashboard;
