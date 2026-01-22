/*
 * @author: Daira
 * @date: 2026-01-16, Jan 16, 2026
 * @description: Interfaz para representar un gasto
 */

export default interface SpendingInterface {
    id: string;
    name: string;
    description: string;
    amount: number;
    category: string;
}

/*
 * @description: Función para transformar datos de una API a la interfaz SpendingInterface
 */
const SpendigFromAPI = (data: any) => {
    const gastos: SpendingInterface[] = data.map((item: any) => ({
        id: item.id,
        name: item.name,
        description: item.email,
        amount: item.phone.length, // Usando la longitud del teléfono como monto de ejemplo
        category: item.website,
    }));
    return gastos;
}

/*
 * @description: Función para obtener gastos desde una API
 */
const FetchSpending = async (): Promise<SpendingInterface[]> => {

    return new Promise(async(resolve,reject) => {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/users');
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            const spendings = await response.json();
            const jsonData = SpendigFromAPI(spendings);
            resolve(jsonData);
        } catch (error) 
        {
            reject(error);
        }
    });

};



export { FetchSpending };
