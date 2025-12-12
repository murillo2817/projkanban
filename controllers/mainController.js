const mostraPaginaKanban = (req, res) => {
    console.log('mainController.js', 'mostraPaginaKanban()')

    dados = {
        titulo: "Pagina Kanban",
        tarefas: [
        {
            id: 1,
            titulo: "comprar doces",
            prioridade: "normal",
            abertoPor: "José das Dores",
            responsável: "José Manfred",
            status: "não iniciada"
        },
        {
            id: 2,
            titulo: "Lavar louça",
            prioridade: "alta",
            abertoPor: "Janete Claudete",
            responsável: "Claudio Claudete",
            status: "em andamento"
        },
    ],
};
    res.render('kanban', { dados: dados })

}

module.exports = {
    mostraPaginaKanban
}
