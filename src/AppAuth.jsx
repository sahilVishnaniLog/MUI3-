import Authentication from "./components/Auth/Authentications.jsx";
import signUpPage from "./components/Auth/signUpPage.jsx";
import FireBaseUI from "./components/Auth/firebaseTofirestore/FireBaseUI.jsx";
import FirebaseFirestore from "./components/Auth/firebaseTofirestore/FirebaseFirestore.jsx";

export default function AppAuth() {
  return (
    <>
      <FireBaseUI />
      <FirebaseFirestore />
    </>
  );
}
