import { Alert } from "@mui/material";

const Notification = ({ notification, type }) => {
  if (notification === null) {
    return null;
  }

  return (
    <Alert style={{marginTop: 10, marginBottom: 10}} severity={type}>
      {notification}
    </Alert>
  );
};

export default Notification;
