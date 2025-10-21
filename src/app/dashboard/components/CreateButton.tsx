import { Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
export function CreateButton({ onClick }: { onClick: () => void }) {
  return (
    <Button
      variant="contained"
      color="primary"
      // sx={{ width: 75 }}
      size="small"
      onClick={onClick}
    >
      <AddIcon fontSize="small" />
    </Button>
  );
}
