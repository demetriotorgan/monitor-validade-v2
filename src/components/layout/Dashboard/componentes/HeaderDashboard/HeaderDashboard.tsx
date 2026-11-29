import { formatarDataIso } from '../../../../../utils/datas/formatarData'
import './HeaderDashboard.css'

const HeaderDashboard = () => {
    const hoje = new Date()

    const ano = hoje.getFullYear()
    const mes = String(hoje.getMonth() + 1).padStart(2, '0')
    const dia = String(hoje.getDate()).padStart(2, '0')
    const dataFormatada = formatarDataIso(`${ano}-${mes}-${dia}`)

    const diaDaSemana = new Intl.DateTimeFormat('pt-BR', {
        weekday: 'long',
    }).format(hoje)

    const diaDaSemanaCapitalizado =
        diaDaSemana.charAt(0).toUpperCase() + diaDaSemana.slice(1)

    return (
        <div className='header-dashboard'>
            <h3>Bom dia</h3>
            <p>{diaDaSemanaCapitalizado}, {dataFormatada} - Resumo do dia</p>
        </div>
    )
}

export default HeaderDashboard