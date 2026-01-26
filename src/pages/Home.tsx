
import { useEffect, useState } from "react";
import type SpendingInterface from "../interfaces/SpendingInterface";
import { FetchSpending } from "../interfaces/SpendingInterface";
import './Home.css';
import Spending from "../components/atoms/Spending";
/*
 * @author: Daira
 * @date: 2026-01-22, Jan 22, 2026
 * @description: Home page que muestra la lista de gastos recientes y la visión de gastos
 */

const Home = () => {
    const [spending, setSpending] = useState<SpendingInterface[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        FetchSpending().then((data: SpendingInterface[]) => {
            setSpending(data);
        }).catch((error) => {
            console.error("Error fetching spending data:", error);
        });
    }, []);

    const renderSpending = (item: SpendingInterface, index: number) => {

        return <Spending
            key={index}
            name={item.name}
            description={item.description}
            mount={item.amount}
            category={item.category}
        />
    };

    return <div className="home-container">
        <div className="resent-spending-list">
            {spending.map(renderSpending)}
        </div>
        <div className="spending-vision">
            <div className="spending-graph">
                Visión de gastos
            </div>
            <div className="spending-marker">
                Marcador de límites
            </div>
        </div>

    </div>;
}

export default Home;