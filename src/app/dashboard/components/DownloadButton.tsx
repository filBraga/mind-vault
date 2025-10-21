import { Button } from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";

export function DownloadButton() {
  // { onClick }: { onClick: () => void }
  return (
    <Button
      variant="contained"
      color="primary"
      // sx={{ width: 75 }}
      size="small"

      // onClick={onClick}
    >
      <DownloadIcon fontSize="small" />
    </Button>
  );
}
