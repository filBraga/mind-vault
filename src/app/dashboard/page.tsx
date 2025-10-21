"use client";

import * as React from "react";
import { useState } from "react";
import { DataGrid, GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import { Box, Paper } from "@mui/material";
import { useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { useItemStore } from "@/zustand/itemStore";
import { Item } from "../types/item";
import { DescriptionCell } from "./components/DescriptionCell";
import { CreateButton } from "./components/CreateButton";
import { VisualizeCell } from "./components/VisualizeCell";
import { ItemDialog } from "./components/ItemDialog";
import { EditCell } from "./components/EditCell";
import { DownloadButton } from "./components/DownloadButton";

export default function DataTable() {
  const [rows, setRows] = useState<Item[]>([]);
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleAddRow = (newItem: Omit<Item, "id">) => {
    const id = uuidv4();
    setRows((prev) => [...prev, { ...newItem, id }]);
  };

  const fetchData = async () => {
    try {
      const response = await fetch("/api/fileSystem", { method: "GET" });
      const data = await response.json();
      setRows(data.items);
    } catch (error) {
      console.error("Error fetching items:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ============================ DANGER ZONE ============================
  useEffect(() => {
    if (rows.length <= 0) return;

    useItemStore.setState({ items: [...rows] });
  }, [rows]);
  // ============================ DANGER ZONE ============================

  const columns: GridColDef[] = [
    { field: "domain", headerName: "Dominio", flex: 1 },
    { field: "subdominio", headerName: "Sub Dominio", flex: 1 },
    { field: "workspace", headerName: "Workspace", flex: 1 },
    {
      field: "description",
      headerName: "Description",
      flex: 2,
      renderCell: (params: GridRenderCellParams) => (
        <DescriptionCell {...params} />
      ),
    },
    {
      field: "status",
      headerName: "Status",
      flex: 1,
    },
    {
      field: "lastActivity",
      headerName: "Last Activity",
      flex: 1,
    },
    {
      field: "actions",
      headerName: "",
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      flex: 1,
      renderHeader: () => (
        <Box display="flex" gap={1} alignItems="center" height="100%">
          <DownloadButton />
          <CreateButton onClick={handleOpen} />
        </Box>
      ),
      renderCell: (params: GridRenderCellParams) => (
        <Box display="flex" gap={1} alignItems="center" height="100%">
          <VisualizeCell {...params} rows={rows} />
          <EditCell {...params} rows={rows} />
        </Box>
      ),
    },
  ];

  return (
    <>
      <Paper sx={{ width: "calc(100% - 30px)", margin: "15px" }}>
        <DataGrid
          rows={rows}
          columns={columns}
          sx={{ border: 0 }}
          checkboxSelection
          disableRowSelectionOnClick
        />
      </Paper>

      <ItemDialog
        open={open}
        handleClose={handleClose}
        mode="create"
        onCreate={handleAddRow}
      />
    </>
  );
}
