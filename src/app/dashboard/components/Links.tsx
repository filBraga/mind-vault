import { Box, Typography, TextField, Button } from "@mui/material";
import { LinkButton } from "./LinkButton";
import { LinkItem } from "@/app/types/item";
import { useState } from "react";

export function Links({ item, disabled }) {
  const [links, setLinks] = useState([...item.links]);
  const handleLinkChange = (
    index: number,
    field: keyof LinkItem,
    value: string
  ) => {
    const newLinks = [...links];
    (newLinks[index] as any)[field] = value;
    setLinks(newLinks);
  };

  const addLink = () => {
    setLinks([...links, { name: "", url: "" }]);
  };

  const addNestedLink = (index: number) => {
    const newLinks = [...links];
    if (!newLinks[index].nestedLinks) newLinks[index].nestedLinks = [];
    newLinks[index].nestedLinks!.push({ name: "", url: "" });
    newLinks[index].disableUrl = true;
    setLinks(newLinks);
  };

  const handleNestedLinkChange = (
    linkIndex: number,
    nestedIndex: number,
    field: keyof LinkItem,
    value: string
  ) => {
    const newLinks = [...links];
    if (newLinks[linkIndex].nestedLinks)
      (newLinks[linkIndex].nestedLinks![nestedIndex] as any)[field] = value;
    setLinks(newLinks);
  };

  const removeNestedLink = (linkIndex: number, nestedIndex: number) => {
    const newLinks = [...links];
    newLinks[linkIndex].nestedLinks?.splice(nestedIndex, 1);
    if (!newLinks[linkIndex].nestedLinks?.length) {
      delete newLinks[linkIndex].nestedLinks;
      newLinks[linkIndex].disableUrl = false;
    }
    setLinks(newLinks);
  };

  const removeLink = (index: number) => {
    const newLinks = [...links];
    newLinks.splice(index, 1);
    setLinks(newLinks);
  };

  return (
    <>
      {disabled && (
        <Box sx={{ mt: 2 }}>
          <LinkButton links={item?.links || []} />
        </Box>
      )}

      {!disabled && (
        <Box sx={{ mt: 2 }}>
          <Typography variant="h6">Links</Typography>
          {links.map((link, index) => (
            <Box key={index} sx={{ mb: 2 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <TextField
                  label="Link Name"
                  value={link.name}
                  onChange={(e) =>
                    handleLinkChange(index, "name", e.target.value)
                  }
                />
                <TextField
                  label="Link URL"
                  value={link.url || ""}
                  onChange={(e) =>
                    handleLinkChange(index, "url", e.target.value)
                  }
                  disabled={!!link.disableUrl}
                  sx={{ flex: 1 }}
                />
                <Button color="secondary" onClick={() => removeLink(index)}>
                  x
                </Button>
              </Box>

              <Button
                variant="outlined"
                color="primary"
                sx={{ mt: 1 }}
                onClick={() => addNestedLink(index)}
              >
                Add Nested Link
              </Button>

              {link.nestedLinks?.map((nested, nestedIndex) => (
                <Box
                  key={nestedIndex}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    mt: 1,
                    ml: 4,
                  }}
                >
                  <TextField
                    label="Nested Link Name"
                    value={nested.name}
                    onChange={(e) =>
                      handleNestedLinkChange(
                        index,
                        nestedIndex,
                        "name",
                        e.target.value
                      )
                    }
                    sx={{ flex: 1 }}
                  />
                  <TextField
                    label="Nested Link URL"
                    value={nested.url || ""}
                    onChange={(e) =>
                      handleNestedLinkChange(
                        index,
                        nestedIndex,
                        "url",
                        e.target.value
                      )
                    }
                    sx={{ flex: 2 }}
                  />
                  <Button
                    color="secondary"
                    onClick={() => removeNestedLink(index, nestedIndex)}
                  >
                    x
                  </Button>
                </Box>
              ))}
            </Box>
          ))}
          <Button variant="contained" color="primary" onClick={addLink}>
            Add Link
          </Button>
        </Box>
      )}
    </>
  );
}
