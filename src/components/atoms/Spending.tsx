import "./Spending.css";
import React from "react";

interface SpendingProps {
    name: string;
    description: string;
    mount: number;
    category: string;
}
const Spending = ({ name, description, mount, category }: SpendingProps) => {
    const [isExpanded, setIsExpanded] = React.useState(false);
    return <div className={
        `spending-container ${isExpanded ? 'expanded' : ''}`}
        onClick={() => setIsExpanded(!isExpanded)}
    >
        <div className="spending-amount">
            <div>{name}</div> <div> ${mount}</div>
        </div>

        <div className="spending-details">
            <p className="spending-category">{category}</p>
            <p className="spending-description">{description}</p>
        </div>

    </div>
};
export default Spending;