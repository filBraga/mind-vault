import { Item } from "@/app/types/item";
import { Button } from "@mui/material";
import { GridRenderCellParams } from "@mui/x-data-grid";
import { useState } from "react";
import { ItemDialog } from "./ItemDialog";
import VisibilityIcon from "@mui/icons-material/Visibility";

export function VisualizeCell({
  id,
  rows,
}: GridRenderCellParams & { rows: Item[] }) {
  const [open, setOpen] = useState(false);
  const item = rows.find((r) => r.id === id);

  console.log("VisualizeCell item:", item);

  return (
    <>
      <Button variant="outlined" size="small" onClick={() => setOpen(true)}>
        <VisibilityIcon fontSize="small" />
      </Button>
      <ItemDialog
        open={open}
        handleClose={() => setOpen(false)}
        mode="visualize"
        item={item}
      />
    </>
  );
}
