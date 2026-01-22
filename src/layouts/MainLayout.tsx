import React from 'react';
import './MainLayout.css';
/*
 * @author: Daira
 * @date: 2026-01-16, Jan 16, 2026
 * @description: Layout principal de la aplicación
 */

interface MainLayoutProps {
    children: React.ReactNode;
}

//const MainLayout = ({children}:MainLayoutProps) => {
const MainLayout = (props:any) => {

    return <div className="app-container">
        <header className='header'>
            <h1>Principal Layout</h1>
        </header>

        <div className="main-layout"> {/* CONTENEDOR FLEX */}
            <aside className="sidebar">
                sidebar
            </aside>

            <main  className="content" >
          
                {props.children}
            </main>
        </div>

        <footer> {/* Pie de página */} </footer>
    </div>;
}

export default MainLayout;