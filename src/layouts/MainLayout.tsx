import React from 'react';
import './MainLayout.css';
import ButtonAdd from '../components/atoms/ButtonAdd';
import Modal from '../components/Modal';
import { useState } from 'react';
/*
 * @author: Daira
 * @date: 2026-01-16, Jan 16, 2026
 * @description: Layout principal de la aplicación
 */

interface MainLayoutProps {
    children: React.ReactNode;
}

//const MainLayout = ({children}:MainLayoutProps) => {
const MainLayout = (props: any) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    return <div className="app-container">
        <header className='header'>
            <h1>Control de gastos </h1>
        </header>

        <div className="main-layout"> {/* CONTENEDOR FLEX */}
            <aside className='asidebar'> Barra</aside>

            <main className="main-content" >
                {props.children}
            </main>
            <div className='button-add'>
                <ButtonAdd onClick={() => setIsModalOpen(true)} />
            </div>
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </div>

    </div>;
}

export default MainLayout;