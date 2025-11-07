import ComboBox from "./components/ComboBox";
import { Button, Slider } from "@mui/material";
import styled, { css } from "styled-components";
import "./App.css";
import StyledCustomization from "./components/Reusable";
import Toggle from "./components/Toggle.jsx";
import GroupButton from "./components/GroupButton";
import TextFields from "./components/TextFields";
import MUISelect from "./components/MUISelect.jsx";
import RadioButtons from "./components/RadioButtons.jsx";
import CheckBox from "./components/CheckBox";
import Switches from "./components/Switches";
import Ratings from "./components/Ratings.jsx";
import HoverRating2 from "./components/HoverRating2.tsx";

import RatingEmoji from "./components/RatingEmoji.tsx";

const StyledSlider = styled(Slider, {
  shouldForwardProp: (prop) => prop !== "success",
})(({ success, theme }) => ({ ...(success && {}) }));

const Button4 = styled.button``;

const Styled2Button = styled.button`
  background: transparent;
  border-radius: 3px;
  border: 2px solid #bf4f74;
  color: #bf4f74;
  margin: 0 1em;
  padding: 0.25em 1em;
  cursor: pointer;

  /* Apply styles if the $primary prop is true */
  ${(props) =>
    props.$primary &&
    css`
      background: #bf4f74;
      color: white;
    `};
`;
const Container1 = styled.div`
  text-align: center;
`;

const Styled3Button = styled.button`
    background: transparent; 
    border-radius: 3px ; ;
    border: 2px solid #bf4f74 ; 
    color: #bf4f74; 
    margin: 0 1em ; 
    padding 0.25em 1em ; 
    cursor: pointer ; 

    ${(props) => {
      if (props.$primary) {
        return css`
          background: #bf4f74;
          color: white;
        `;
      }

      if (props.$secondary) {
        return css`
          background: blue;
          color: white;
        `;
      }
    }}
`;

const StyledButton = styled.button`
  background: transparent;
  border-radius: 3px;
  border: 2px solid #bf4f74;
  color: #bf4f74;
  margin: 0 1em;
  padding: 0.25em 1em;
`;
function App() {
  return (
    <div className="App">
      <Container1>
        <RatingEmoji />
        <HoverRating2 />
        <Ratings />
        <Switches />
        <CheckBox />
        <RadioButtons />
        <MUISelect />
        <TextFields />
        <Toggle />
        <GroupButton />
        <StyledSlider defaultValue={30} />
        <StyledCustomization color="primary" />
        <Button4 className="Button"> className button</Button4>
        <Button4 className="Button" disabled>
          {" "}
          Disabled button{" "}
        </Button4>
        <ComboBox />
        <Button className="Button"> sign In </Button>
        <Button className="Button" variant="contained" disabled>
          {" "}
          Disabled Button{" "}
        </Button>

        <StyledButton className="Button"> sign In </StyledButton>
        <Styled2Button className="Button" $primary>
          {" "}
          sign In{" "}
        </Styled2Button>
        <Styled3Button className="Button" $primary>
          Primary third Button
        </Styled3Button>
        <Styled3Button className="Button" $secondary>
          Secondary third Button
        </Styled3Button>
        <Slider
          defaultValue={30}
          sx={{
            width: 300,
            height: 10,
            color: "success.main",
            "& .MuiSlider-thumb": { borderRadius: "4px" },
          }}
        />
        <footer> App is mounted </footer>
      </Container1>
    </div>
  );
}
export default App;
