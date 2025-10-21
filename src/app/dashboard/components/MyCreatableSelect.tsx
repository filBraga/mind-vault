import useDomainStore from "@/zustand/domainStore";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { useEffect, useState } from "react";

export const MyCreatableSelect = ({
  options: initialOptions,
  onChange,
  disabled,
  value,
}: {
  options: string[];
  disabled: boolean;
  onChange: (value: string) => void;
  value: string;
}) => {
  const [options, setOptions] = useState<string[]>(initialOptions);
  const [selectedValue, setSelectedValue] = useState<string>(value);
  const [newOptionText, setNewOptionText] = useState("");
  const [openModal, setOpenModal] = useState(false);

  // Sync options if parent updates them
  useEffect(() => {
    setOptions(initialOptions);
  }, [initialOptions]);

  useEffect(() => {
    useDomainStore.setState({ domains: [...options] });
  }, [options]);

  const handleSelectChange = (event: any) => {
    const value = event.target.value;
    setSelectedValue(value);
    onChange(value); // ✅ directly call parent only when user selects
  };

  const handleAddOption = () => {
    const trimmed = newOptionText.trim();
    if (trimmed && !options.includes(trimmed)) {
      const updated = [...options, trimmed];
      setOptions(updated);
      setSelectedValue(trimmed);
      onChange(trimmed); // ✅ directly notify parent once
    }
    setNewOptionText("");
    setOpenModal(false);
  };

  return (
    <>
      <FormControl fullWidth sx={{ my: 1 }}>
        {disabled && (
          <TextField
            margin="dense"
            fullWidth
            value={selectedValue || ""}
            disabled
          />
        )}

        {!disabled && (
          <>
            <InputLabel id="creatable-select-label">Domain</InputLabel>
            <Select
              labelId="creatable-select-label"
              label="Domain"
              value={selectedValue || ""}
              onChange={handleSelectChange}
            >
              {options.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
              <MenuItem onClick={() => setOpenModal(true)}>
                <em>Add New Domain...</em>
              </MenuItem>
            </Select>
          </>
        )}
      </FormControl>

      <Dialog open={openModal} onClose={() => setOpenModal(false)}>
        <DialogTitle>Add New Domain</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            label="New Domain"
            fullWidth
            value={newOptionText}
            onChange={(e) => setNewOptionText(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenModal(false)}>Cancel</Button>
          <Button onClick={handleAddOption} variant="contained">
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};
