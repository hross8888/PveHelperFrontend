import { Checkbox, FormControlLabel, FormGroup, Typography } from "@mui/material";
import { memo } from "react";

type Props = {
  value: string[];
  onChange: (v: string[]) => void;
};

const softwareOptions = [
  { id: "nginx", name: "Nginx" },
  { id: "docker", name: "Docker" },
  { id: "nodejs", name: "Node.js" },
  { id: "postgresql", name: "PostgreSQL" },
  { id: "redis", name: "Redis" },
  { id: "git", name: "Git" },
  { id: "python", name: "Python 3" },
];

export const ServerSoftwareList = memo(function ServerSoftwareList({ value, onChange }: Props) {
  const toggle = (id: string) => {
    if (value.includes(id)) {
      onChange(value.filter(x => x !== id));
    } else {
      onChange([...value, id]);
    }
  };

  return (
    <>
      <Typography variant="body2" color="text.secondary" gutterBottom>
        Предустановленное ПО
      </Typography>

      <FormGroup>
        {softwareOptions.map(sw => (
          <FormControlLabel
            key={sw.id}
            control={
              <Checkbox
                checked={value.includes(sw.id)}
                onChange={() => toggle(sw.id)}
              />
            }
            label={sw.name}
          />
        ))}
      </FormGroup>
    </>
  );
});
