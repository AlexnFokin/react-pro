import { BrowserRouter } from "react-router-dom";
import { StoreProvider } from "./providers/StoreProvider";
import "./styles/index.scss";
import { AppRouter } from "./AppRouter";

function App() {
    return (
        <BrowserRouter>
            <StoreProvider>
                <AppRouter />
            </StoreProvider>
        </BrowserRouter>
    );
}

export default App;
