import { LinkItem } from "@/app/types/item";
import { Button, Menu, MenuItem } from "@mui/material";
import { useState } from "react";

export function LinkButton({ links }: { links: LinkItem[] }) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [currentNested, setCurrentNested] = useState<LinkItem[]>([]);

  const handleClick = (
    event: React.MouseEvent<HTMLButtonElement>,
    nested?: LinkItem[]
  ) => {
    if (nested) {
      setAnchorEl(event.currentTarget);
      setCurrentNested(nested);
    }
  };

  const handleClose = () => {
    setAnchorEl(null);
    setCurrentNested([]);
  };

  return (
    <>
      {links.map((l) =>
        l.url ? (
          <Button
            key={l.name}
            variant="outlined"
            sx={{ m: 0.5 }}
            onClick={() => window.open(l.url!, "_blank")}
          >
            {l.name}
          </Button>
        ) : (
          <Button
            key={l.name}
            variant="outlined"
            sx={{ m: 0.5 }}
            onClick={(e) => handleClick(e, l.nestedLinks)}
          >
            {l.name}
          </Button>
        )
      )}

      <Menu anchorEl={anchorEl} open={!!anchorEl} onClose={handleClose}>
        {currentNested.map((nl) => (
          <MenuItem
            key={nl.name}
            onClick={() => {
              window.open(nl.url, "_blank");
              handleClose();
            }}
          >
            {nl.name}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
