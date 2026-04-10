import LoginForm from "./LoginForm";
import TitleSection from "./TitleSection";



const AuthPage = () => {

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "28px",
      }}
    >
      <TitleSection />
      <LoginForm  />
    </div>
  );
};

export default AuthPage;
