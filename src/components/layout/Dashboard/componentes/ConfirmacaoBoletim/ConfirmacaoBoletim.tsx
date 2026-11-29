import { MessageCircle } from 'lucide-react'
import './ConfirmacaoBoletim.css'

const ConfirmacaoBoletim = () => {
  return (
    <section className="confirmacao-boletim" aria-label="Confirmação do envio do boletim">
        <MessageCircle
          className="confirmacao-boletim__icone"
          size={20}
          aria-hidden="true"
        />
        <p className="confirmacao-boletim__mensagem">
          Boletim de hoje enviado às 07:00 para 3 números no WhatsApp
        </p>
      </section>
  )
}

export default ConfirmacaoBoletim