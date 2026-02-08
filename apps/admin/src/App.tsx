import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import Toast from './components/Toast';
import './styles/global.css';

function App() {
    return (
        <>
            <RouterProvider router={router} />
            <Toast />
        </>
    );
}

export default App;
