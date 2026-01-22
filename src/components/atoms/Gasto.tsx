import "./Gasto.css";

interface GastoProps {
    name: string;
    description: string;
    mount: number;
    category: string;
}
const Gasto = ({ name, description, mount, category }: GastoProps) => {
    return <div className="sobre-wrapper">
        <div className="hoja-extra">
            <div className="texto-hoja">
                <span>{name} </span><span>{category}</span>
                {/* <p>{description}</p> */}
            </div>
        </div>

        {/* EL SOBRE (Tu tarjeta pequeña) */}
        <div className="tarjeta-sobre">
            <h3>${mount}</h3>
        </div>
    </div>
};
export default Gasto;