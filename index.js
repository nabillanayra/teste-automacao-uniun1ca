async function verificarFuncionamento() {
    const agora = new Date(); 
    const diaSemana = agora.getDay(); // 0: Dom, 1: Seg, 2: Ter, 3: Qua, 4: Qui, 5: Sex, 6: Sáb
    const hora = agora.getHours();
    const minutos = agora.getMinutes();
    const horarioDecimal = hora + minutos / 60;
    const dataHoje = agora.toISOString().split('T')[0];

    try {
        // Busca feriados de 2026 via BrasilAPI [cite: 45, 46]
        const response = await fetch('https://brasilapi.com.br/api/feriados/v1/2026');
        const feriados = await response.json();
        const eFeriado = feriados.some(f => f.date === dataHoje);

        // Validação de Feriado e Finais de Semana [cite: 33]
        if (eFeriado) return "FECHADO: Hoje é feriado.";
        if (diaSemana === 0 || diaSemana === 6) return "FECHADO: Final de semana.";

        // Regra Segunda a Quinta: 08:00 às 20:00 [cite: 35]
        if (diaSemana >= 1 && diaSemana <= 4) {
            return (horarioDecimal >= 8 && horarioDecimal < 20) 
                ? "ABERTO: Dentro do horário (Seg-Qui)." 
                : "FECHADO: Fora do horário (Seg-Qui).";
        }

        // Regra Sexta-feira: 08:00 às 19:00 [cite: 35]
        if (diaSemana === 5) {
            return (horarioDecimal >= 8 && horarioDecimal < 19) 
                ? "ABERTO: Dentro do horário (Sexta)." 
                : "FECHADO: Fora do horário (Sexta).";
        }

    } catch (error) {
        return "Erro ao consultar feriados: " + error.message;
    }
}

// Executa e exibe o resultado interpretável [cite: 36, 37]
verificarFuncionamento().then(console.log);
