import Boxes from "./components/Boxes";
import Grids from "./components/Grids";
import TransparentComponent from "./components/TransparentComponenet";
import { Box, Typography } from "@mui/material";
import Cards from "./components/cards.tsx";
import Accordians from "./components/Accordions.tsx";
import Accordions2 from "./components/Accordions2.tsx";
import BasicAppBar from "./components/BasicAppBar.jsx";
import AppBarMenu from "./components/AppBarMenu.tsx";
import AppBarResMenu from "./components/AppBarResMenu.jsx";
import AppBarSearches from "./components/AppBarSearches";
import Papers from "./components/Papers";
import ListFolder from "./components/ListFolder";
import CheckboxList from "./components/ListControl";
import StickySubHeader from "./components/ListStickySubheader.jsx";
import Links from "./components/Links";
import Avatars from "./components/Avatars.jsx";
// import TransferLists from "./components/TransfewLists";
import Lists from "./components/Lists";
import Chips from "./components/Chips";
import BottomNavigations from "./components/BottomNavigation";
import Themes from "./components/Theme/themes";
import DialUp from "./components/DialUp.jsx";
import Tabs from "./components/Navigations/Tabs.jsx";
export default function App2() {
  return (
    <>
      {" "}
      <DialUp />
      <BottomNavigations />
      <Chips />
      <Avatars />
      <Links />
      <CheckboxList />
      <ListFolder />
      <Lists />
      <Papers />
      <AppBarSearches />
      <AppBarResMenu />
      <AppBarMenu />
      <BasicAppBar />
      <Box
        sx={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1760386366151-24dc4ecacd31?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
          minHeight: "100vh",
          width: "100%",
        }}
      >
        <Box sx={{ p: 4, color: "white", backgroundColor: "rgba(0,0,0,0.6)" }}>
          <Grids />
          <Boxes />
          <TransparentComponent />
          <span> app2 is mounted </span>
        </Box>
        <Box sx={{ height: "120vh", textAlign: "center", pt: 10 }}>
          <Cards />
          <Accordians />
        </Box>
      </Box>
    </>
  );
}
