import { Typography } from "@mui/material";
import { GridRenderCellParams } from "@mui/x-data-grid";

export function DescriptionCell(params: GridRenderCellParams) {
  return (
    <Typography
      variant="caption"
      sx={{
        whiteSpace: "normal",
        wordWrap: "break-word",
        display: "-webkit-box",
        WebkitLineClamp: 2,
        WebkitBoxOrient: "vertical",
        overflow: "hidden",
      }}
    >
      {params.value}
    </Typography>
  );
}
