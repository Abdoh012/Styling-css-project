import { useState } from "react";
import { ContainerDiv } from "./Style.jsx";
import Button from "./Button.jsx";
import CustomInput from "./Input.jsx";

export default function AuthInputs() {
  const [enteredEmail, setEnteredEmail] = useState("");
  const [enteredPassword, setEnteredPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleInputChange(identifier, value) {
    if (identifier === "email") {
      setEnteredEmail(value);
    } else {
      setEnteredPassword(value);
    }
  }

  function handleLogin() {
    setSubmitted(true);
  }

  const emailNotValid = submitted && !enteredEmail.includes("@");
  const passwordNotValid = submitted && enteredPassword.trim().length < 6;

  return (
    <ContainerDiv>
      <div className="controls">
        {/* Custom input component */}
        <CustomInput
          label="Email"
          type="email"
          invalid={emailNotValid}
          onChange={(event) => handleInputChange("email", event.target.value)}
        />
        {/* Custom input component */}
        <CustomInput
          label="Password"
          type="password"
          invalid={passwordNotValid}
          onChange={(event) =>
            handleInputChange("password", event.target.value)
          }
        />
      </div>
      {/* Inline Styling */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          gap: "1rem",
        }}
      >
        {/* Custom input component */}
        <Button bg="transparent" textColor="text-amber-400" hover="hover:text-amber-700" type="button">
          Create a new account
        </Button>
        {/* Custom input component */}
        <Button bg="bg-amber-400" textColor="text-stone-900" hover="hover:bg-amber-500" onClick={handleLogin}>Sign In</Button>
      </div>
    </ContainerDiv>
  );
}
