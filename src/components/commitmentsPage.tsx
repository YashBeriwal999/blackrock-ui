import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Box,
  CircularProgress,
  Button,
  Paper,
} from "@mui/material";
import "../styles/landingPage.css"; // base styles
import "../styles/commitmentsPage.css"; // commitments specific styles
import { formatCommitment } from "../utils/formatters";
import { useNavigate, useLocation } from "react-router-dom";

interface CommitmentApi {
  id: number;
  commitment_asset_class: string;
  currency: string;
  amount: string;
}

interface CommitmentSummaryBox {
  commitmentClass: string;
  totalSum: string;
}

const CommitmentsPage: React.FC = () => {
  const [commitments, setCommitments] = useState<CommitmentApi[]>([]);
  const navigate = useNavigate();
  const location = useLocation() as {
    state?: { investorId?: number; investorName?: string };
  };
  const investorName = location.state?.investorName;

  const [summary, setSummary] = useState<CommitmentSummaryBox[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [summaryLoading, setSummaryLoading] = useState<boolean>(true);
  const [tableLoading, setTableLoading] = useState<boolean>(true);

  // Load summary (first API call)
  useEffect(() => {
    if (!investorName) return;
    setSummaryLoading(true);
    fetch(
      `http://localhost:3000/investor/${encodeURIComponent(
        investorName
      )}/commitments`
    )
      .then((r) => {
        if (!r.ok) throw new Error("Failed to load summary");
        return r.json();
      })
      .then((data: any) => {
        const ordered: CommitmentSummaryBox[] = Array.isArray(data)
          ? data
          : [];
        // Move 'All' to the front while preserving relative order of the rest
        const allIdx = ordered.findIndex(
          (s) => s.commitmentClass.toLowerCase() === "all"
        );
        if (allIdx > 0) {
          const allItem = ordered[allIdx];
          ordered.splice(allIdx, 1);
          ordered.unshift(allItem);
        }
        setSummary(ordered);
        setSummaryLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setSummary([]);
        setSummaryLoading(false);
      });
  }, [investorName]);

  // Load table (second API call) when category changes
  useEffect(() => {
    if (!investorName) return;
    setTableLoading(true);
    const categoryPath = selectedCategory
      ? selectedCategory
      : "all";
    fetch(
      `http://localhost:3000/investor/${encodeURIComponent(
        investorName
      )}/commitments/${encodeURIComponent(categoryPath)}`
    )
      .then((r) => {
        if (!r.ok) throw new Error("Failed to load commitments table");
        return r.json();
      })
      .then((data: any) => {
        const rows = Array.isArray(data?.data) ? data.data : [];
        setCommitments(rows);
        setTableLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setCommitments([]);
        setTableLoading(false);
      });
  }, [investorName, selectedCategory]);

  return (
  <Container maxWidth={false} disableGutters className="investors-container commitments-page">
      <Typography
        variant="h1"
        component="h1"
        gutterBottom
        className="investors-heading"
      >
        Commitments
        {investorName && (
          <>
            {" - "}
            <span className="investor-name-accent">{investorName}</span>
          </>
        )}
      </Typography>

      {/* Arrow (left aligned) + centered summary boxes */}
      <Box className="commit-summary-row">
        <Button
          variant="text"
          size="small"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="back-arrow"
        >
          ←
        </Button>
        <Box className="commit-summary-centre">
          {summaryLoading && <CircularProgress size={28} />}
          {!summaryLoading &&
            summary.length > 0 &&
            summary.map((box) => {
              const categoryName = box.commitmentClass;
              const active =
                selectedCategory.toLowerCase() === categoryName.toLowerCase();
              return (
                <Paper
                  key={categoryName}
                  onClick={() => setSelectedCategory(categoryName)}
                  className={`commit-box commit-box-card ${active ? "active" : ""}`}
                  elevation={active ? 4 : 1}
                >
                  <Typography
                    variant="body2"
                    className="commit-box-label"
                  >
                    {categoryName}
                  </Typography>
                  <Typography
                    variant="body2"
                    className={`commit-box-value ${active ? "active" : ""}`}
                  >
                    £{formatCommitment(box.totalSum)}
                  </Typography>
                </Paper>
              );
            })}
        </Box>
        <div className="back-arrow-placeholder" />
      </Box>

      {/* Table */}
      {tableLoading ? (
        <div className="table-loading-center">
          <CircularProgress />
        </div>
      ) : (
        <Box className="investors-table-wrapper">
          <TableContainer className="investors-table-container commitments-table-scroll">
            <Table stickyHeader className="investors-table">
              <TableHead>
                <TableRow>
                  <TableCell>Id</TableCell>
                  <TableCell>Asset Class</TableCell>
                  <TableCell>Currency</TableCell>
                  <TableCell>Amount</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {commitments.map((c) => (
                  <TableRow key={c.id} hover>
                    <TableCell>{c.id}</TableCell>
                    <TableCell>{c.commitment_asset_class}</TableCell>
                    <TableCell>{c.currency}</TableCell>
                    <TableCell>{formatCommitment(c.amount)}</TableCell>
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

export default CommitmentsPage;
