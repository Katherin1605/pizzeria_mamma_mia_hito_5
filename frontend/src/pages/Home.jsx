
import Header from "../componentes/Header"
import CardPizza from "../componentes/CardPizza"
import { useEffect, useState } from 'react'

const Home = ({ addToCart }) => {

    const [pizzas, setPizzas] = useState([])

    async function getPizzas() {
        const response = await fetch('http://localhost:5000/api/pizzas')
        const data = await response.json()
        setPizzas(data)
    }

    useEffect(() => {
        getPizzas()
    }, [])


    return (
        <>
            <Header />
            <div className='row p-4 my-4'>
                {pizzas.map((pizza) => (
                    <div key={pizza.id} className='col-md-4 mb-4'>
                        <CardPizza 
                            id={pizza.id}
                            name={pizza.name}
                            price={pizza.price}
                            ingredients={pizza.ingredients}
                            img={pizza.img}
                            desc={pizza.desc}
                            addToCart={addToCart}
                        />
                    </div>
                ))}
            </div>
        </>
    )
}

export default Home