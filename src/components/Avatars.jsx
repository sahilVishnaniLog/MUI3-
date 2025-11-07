import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { deepOrange, deepPurple } from "@mui/material/colors";
import AvatarGroup from "@mui/material/AvatarGroup";
import { styled } from "@mui/material/styles";
import Badge from "@mui/material/Badge";
import ButtonBase from "@mui/material/ButtonBase";
import EmailIcon from "@mui/icons-material/Email";

export default function Avatars() {
  return (
    <>
      <Stack spacing={2} direction="row" sx={{ width: "100%", maxWidth: 360 }}>
        <Avatar sx={{ width: 24, height: 24, bgcolor: deepOrange[500] }}>
          N{" "}
        </Avatar>
        <Avatar
          variant="square"
          sx={{ width: 56, height: 56, bgcolor: deepPurple[500] }}
        >
          H{" "}
        </Avatar>
      </Stack>
      <AvatarGroup
        sx={{
          position: "sticky",
          top: "0%",
          left: "0%",
          transform: "translateY(-50%)",
          zIndex: 1000,
        }}
        max={4}
        spacing={1}
        total={19}
      >
        <Avatar
          alt="Remy Sharp"
          src="https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=1000"
        />
        <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
        <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
        <Avatar alt="Agnes Walker" src="/static/images/avatar/4.jpg" />
        <Avatar alt="Trevor Henderson" src="/static/images/avatar/5.jpg" />
        <Avatar alt="Trevor Henderson" src="/static/images/avatar/6.jpg" />
        <Avatar alt="Trevor Henderson" src="/static/images/avatar/7.jpg" />
      </AvatarGroup>
      <Stack
        spacing={2}
        direction="row"
        sx={{
          width: "100%",
          maxWidth: 360,
          height: "auto",
          bgcolor: "#121212",
        }}
      >
        <Badge
          overlap="circular"
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          badgeContent={
            <Avatar
              sx={{ border: "2px solid white", width: 15, height: 15 }}
              alt="remy Sharp"
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=987"
            />
          }
        >
          <Avatar
            alt="Remy Sharp"
            src="https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=1000"
          />
        </Badge>
      </Stack>
      <ButtonBase
        component="label"
        role={undefined}
        tabIndex={-1}
        sx={{
          borderRadius: "40px",
          "&:has(:focus-visible)": {
            outline: "2px solid",
            outlineOffset: "2px",
          },
        }}
      ></ButtonBase>
      <Badge badgeContent={1200} color="secondary" max={999}>
        <EmailIcon />
      </Badge>
    </>
  );
}
