
import { useEffect, useState } from "react";
import Gasto from "../components/atoms/Gasto";
import type SpendingInterface from "../interfaces/SpendingInterface";
import { FetchSpending } from "../interfaces/SpendingInterface";


const Home = () => {
    const [spending, setSpending] = useState<SpendingInterface[]>([]);

    useEffect(() => {
        FetchSpending().then((data: SpendingInterface[]) => {
            setSpending(data);
        }).catch((error) => {
            console.error("Error fetching spending data:", error);
        });
    }, []);

    const renderSpending = (item: SpendingInterface, index: number) => {

        return <Gasto
            key={index}
            name={item.name}
            description={item.description}
            mount={item.amount}
            category={item.category}
        />
    };

    return <div>
        {spending.map(renderSpending)}
    </div>;
}

export default Home;