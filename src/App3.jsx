import Alerts from "./components/Feedback/Alerts";
import Backdrops from "./components/Feedback/Backdrops";
import Dialogs from "./components/Feedback/Dialogs.jsx";
import Progresses from "./components/Feedback/Progress";
import FloatingActionButton from "./components/Feedback/FloatingActionButton";
import SnackBar from "./components/Feedback/SnackBar.jsx";
import Skeletons from "./components/Feedback/Skeletons";
import Boxes from "./components/Layout/Boxes.jsx";

export default function App3() {
  return (
    <>
      {" "}
      <Skeletons />
      <SnackBar />
      <FloatingActionButton />
      <Progresses />
      <Dialogs />
      <Backdrops />
      <Alerts />{" "}
    </>
  );
}
