import {Route, Routes} from "react-router-dom";
import AppToolbar from "./components/AppToolbar/AppToolbar.tsx";
import {Container} from "@mui/material";
import RegisterForm from "./features/User/RegisterForm.tsx";
import Login from "./features/User/LoginForm.tsx";
import RecipesList from "./features/Recipe/components/RecipesList.tsx";
import RecipeDetails from "./features/Recipe/components/RecipeDetails.tsx";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute.tsx";
import RecipeForm from "./features/Recipe/components/RecipeForm.tsx";
import UserRecipes from "./features/Recipe/components/UserResipes.tsx";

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
                <Route path="/recipes/:id" element={<RecipeDetails />} />
                <Route path="/users/:userId" element={<UserRecipes />} />


                <Route
                    path="/recipes/new"
                    element={
                        <ProtectedRoute>
                            <RecipeForm />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/recipes/:id/edit"
                    element={
                        <ProtectedRoute>
                            <RecipeForm />
                        </ProtectedRoute>
                    }
                />
                <Route path="/recipes/:id" element={<RecipeDetails />} />
            </Routes>
        </Container>
    </>
);

export default App
