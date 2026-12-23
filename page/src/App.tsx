import cls from "./App.module.scss";
import Footer from "./components/Footer";
import Header from "./components/Header";
import PageHome from "./pages/Home";
import Tools from "./pages/tools/Tools";

function App() {
    const isToolsPage = /^\/tools(?:\/|$)/.test(window.location.pathname);

    return (
        <div className={cls.Layout}>
            <Header />
            <div className={cls.Container}>
                {isToolsPage ? <Tools /> : <PageHome />}
            </div>
            <Footer />
        </div>
    )
}

export default App
