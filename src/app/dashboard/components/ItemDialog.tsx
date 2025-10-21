import { Item, Status } from "@/app/types/item";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";
import { GridCloseIcon } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import { MyCreatableSelect } from "./MyCreatableSelect";
import useDomainStore from "@/zustand/domainStore";
import { Links } from "./Links";

export function ItemDialog({
  open,
  handleClose,
  mode = "create",
  onCreate,
  item,
}: {
  open: boolean;
  handleClose: () => void;
  item?: Item | Omit<Item, "id">;
  mode?: "create" | "edit" | "visualize";
  onCreate?: (item: Omit<Item, "id">) => void;
}) {
  const [domains, setDomains] = useState<string[]>([]);

  const emptyItem: Item = {
    id: "",
    domain: "",
    subdomain: "",
    workspace: "",
    description: "",
    status: Status["Doing"],
    lastActivity: new Date(),
    links: [],
  };

  const [formData, setFormData] = useState<Item>(
    item ? ({ ...item } as Item) : emptyItem
  );

  const handleChange = (field: string, value: string) =>
    setFormData({ ...formData, [field]: value });

  const fetchData = async () => {
    try {
      const response = await fetch("/api/fileSystem/domains", {
        method: "GET",
      });
      const data = await response.json();
      setDomains(data.domains);
    } catch (error) {
      console.error("Error fetching items:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (domains.length <= 0) return;

    useDomainStore.setState({ domains: [...domains] });
  }, [domains]);

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>
        {mode === "create" && "Create Item"}
        {mode === "edit" && "Edit Item"}
        {mode === "visualize" && "Visualize Item"}
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{ position: "absolute", right: 8, top: 8 }}
        >
          <GridCloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <>
          <MyCreatableSelect
            options={domains}
            disabled={mode === "visualize"}
            value={formData.domain || ""}
            onChange={(value) => handleChange("domain", value)}
          />
          <TextField
            margin="dense"
            label="Subject"
            fullWidth
            value={formData.subdomain || ""}
            disabled={mode === "visualize"}
            onChange={(e) => handleChange("subject", e.target.value)}
          />
          <TextField
            margin="dense"
            label="Workspace"
            fullWidth
            disabled={mode === "visualize"}
            value={formData.workspace || ""}
            onChange={(e) => handleChange("workspace", e.target.value)}
          />
          <TextField
            margin="dense"
            label="Description"
            fullWidth
            disabled={mode === "visualize"}
            multiline
            rows={4}
            value={formData.description || ""}
            onChange={(e) => handleChange("description", e.target.value)}
          />

          <Links item={formData} disabled={mode === "visualize"} />
        </>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose}>
          {mode === "create" || "edit" ? "Cancel" : "Close"}
        </Button>
        {(mode === "create" || "edit") && (
          <Button
            onClick={() => {
              onCreate?.({ ...formData });
              handleClose();
            }}
            variant="contained"
          >
            Create
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
