import { Item } from "@/app/types/item";
import { Button } from "@mui/material";
import { GridRenderCellParams } from "@mui/x-data-grid";
import { useState } from "react";
import { ItemDialog } from "./ItemDialog";
import CreateIcon from "@mui/icons-material/Create";

export function EditCell({
  id,
  rows,
}: GridRenderCellParams & { rows: Item[] }) {
  const [open, setOpen] = useState(false);
  const item = rows.find((r) => r.id === id);

  console.log("Edit item:", item);

  return (
    <>
      <Button variant="outlined" size="small" onClick={() => setOpen(true)}>
        <CreateIcon fontSize="small" />
      </Button>
      <ItemDialog
        open={open}
        handleClose={() => setOpen(false)}
        mode="edit"
        item={item}
      />
    </>
  );
}
