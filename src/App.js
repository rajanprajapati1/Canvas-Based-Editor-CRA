import { Routes, Route } from "react-router-dom";
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import Edtor from "./editor";

const App = () => {

  const theme = createTheme({
    typography: {
      fontFamily: "Poppins , sans-serif !important",
    },
    palette: {
      mode: "light",
    },
  });

  return (
    <>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Routes>
          <Route
            path="/"
            element={
              <div
                style={{
                  fontFamily: "Poppins , sans-serif !important",
                }}
              >
                <Edtor />
              </div>
            }
          />
        </Routes>
      </ThemeProvider>
    </>
  );
};

export default App;
