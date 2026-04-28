import { CardsContainer } from "./components/cards-container"
import {Cart} from "./components/cart"

function App() {

  return (
    <>
    <main className="flex justify-center">
      <section className="w-[327px]">
        <h1 className="text-[2.5rem] font-bold mb-[30px]">Desserts</h1>
        <CardsContainer />
        <Cart />
      </section>
      </main>
    </>
  )
}

export default App


/* minuto 43:43 */
