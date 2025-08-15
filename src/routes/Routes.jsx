import {BrowserRouter, Route, Routes} from "react-router-dom";
import HomePage from "../pages/HomePage/HomePage";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import Uslugi from "../pages/Uslugi/Uslugi";
import Proekti from "../pages/Proekti/Proekti";

export default function Router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<HomePage/>}/>
                <Route path="/Uslugi" element={<Uslugi/>}/>
                <Route path="/Proekti" element={<Proekti/>}/>
                <Route path="*" element={<ErrorPage/>}/>

            </Routes>
        </BrowserRouter>
    );
}
