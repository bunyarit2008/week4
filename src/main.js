import { Adminpage } from "./pages/admin";
import { HomePage } from "./pages/home";
import { About } from "./pages/about";
import { Contact } from "./pages/contact";

const routes = {
    '/': HomePage,
    '/admin': Adminpage,
    '/about': About,
    '/contact': Contact,
};

function render(){ 
    const path = location.hash.slice(1) || '/'
    const page = routes[path] || HomePage
    document.querySelector('#app').innerHTML = page()

}
window.addEventListener('hashchange',render)
render()