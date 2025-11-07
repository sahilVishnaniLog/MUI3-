import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/700.css";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/500.css";
// import App3 from "./App3.jsx";
// import App from "./App.jsx";
// import App4 from "./App4.jsx";
// import SignUpPage from "./components/Auth/signUpPage.jsx";
// import Modals from "./components/Modals.jsx";
// import Popover from "./components/utils/popover.jsx";
// import Poppers from "./components/utils/popper.jsx";
// // import TransferLists from "./components/Inputs/TransferLists.jsx";
// import CustomList from "./components/Inputs/CustomList.jsx";
// // import Grids from "./components/layout/Grids";
// import ImageLists from "./components/Layout/ImageLists";
import AppAuth from "./AppAuth.jsx";
import AppServ from "./AppServ.jsx";
import App5 from "./App5.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <TransferLists />
    <ImageLists />
    <CustomList items={items} />
    <FrontPage /> 
     <Poppers />
    <Popover />
    <Modals />
    <SignUpPage />
    <App4 />
    <App3 />
    <App />
    <Grids /> 
    <ImageLists />
  <AppAuth />
    <AppServ /> */}
    <App5 />
  </StrictMode>
);
