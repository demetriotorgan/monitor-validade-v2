import { CalendarDays, Clock, ShoppingCart } from "lucide-react"
import NavCard from "../../../Elementos/NavCard/NavCard"

const BotoesDashboard = () => {
  return (
    <>
       <NavCard
        nome='Monitorar validades'
        to='/monitoramento'
        variante='primaria'
        icone={Clock}
      />

      <NavCard
        nome='Cadastrar validade'
        to="/validade"
        variante='secundaria'
        icone={CalendarDays}
      />

      <NavCard
        nome='Cadastrar produto'
        to='/produtos'
        variante='secundaria'
        icone={ShoppingCart}
      />
    </>
  )
}

export default BotoesDashboard