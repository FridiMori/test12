import {Route, Routes} from "react-router-dom";
import AppToolbar from "./components/AppToolbar/AppToolbar.tsx";
import {Container} from "@mui/material";
import RegisterForm from "./features/User/RegisterForm.tsx";
import Login from "./features/User/LoginForm.tsx";
import RecipesList from "./features/Recipe/components/RecipesList.tsx";

const App = () => (
    <>
        <header>
            <AppToolbar />
        </header>
        <Container>
            <Routes>
                <Route path="/" element={<RecipesList/>}/>
                <Route path="/register" element={<RegisterForm />} />
                <Route path="/login" element={<Login />} />
            </Routes>
        </Container>
    </>
);

export default App
