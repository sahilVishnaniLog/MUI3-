import { Alert, Button, AlertTitle } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import InfoOutlineIcon from "@mui/icons-material/InfoOutline";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import DeleteIcon from "@mui/icons-material/Delete";
export default function Alerts() {
  return (
    <>
      {" "}
      <Alert severity="success" onClose variant="filled">
        {" "}
        Here is a gentle confirmatoin that your action was successful .{" "}
      </Alert>{" "}
      <Alert
        severity="info"
        variant="filled"
        action={
          <Button color="White">
            {" "}
            <DeleteIcon />{" "}
          </Button>
        }
      >
        {" "}
        Here is a gentle confirmatoin that your action was successful .{" "}
      </Alert>{" "}
      <Alert severity="warning" variant="filled">
        <AlertTitle> Warning</AlertTitle> Here is a gentle confirmatoin that
        your action was successful .{" "}
      </Alert>{" "}
      <Alert icon={false} color="error" variant="filled">
        {" "}
        <AlertTitle> Error</AlertTitle>
        Here is a gentle confirmatoin that your action was successful .{" "}
      </Alert>{" "}
    </>
  );
}
