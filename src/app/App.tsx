import { StoreProvider } from './providers/StoreProvider';
import './styles/index.scss';
import { TaskPage } from "pages/tasks/ui/TaskPage";

function App() {
    return (
        <StoreProvider>
            <TaskPage />
        </StoreProvider>
    );
}

export default App;
