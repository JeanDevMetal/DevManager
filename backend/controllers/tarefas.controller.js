const tarefas = require("../data/tarefas");

function listarTarefas(req, res) {
    res.json(tarefas);
}




function buscarTarefa(req, res, next) {
    const id = Number(req.params.id);
     if (Number.isNaN(id)) {
        const error = new Error("O ID informado deve ser um número válido.");
        error.status = 400;
        return next(error);
}
    const tarefa = tarefas.find(t => t.id === id);
   

    if (!tarefa) {
        const error = new Error("Tarefa não encontrada.");
        error.status = 404;
        return next(error);
    }
     

    return res.json(tarefa);
}
    

function criarTarefa(req, res,next) {
    const { titulo } = req.body ?? {};

    if (!titulo || typeof titulo !== "string" || !titulo.trim()) {
        const error = new Error("O título é obrigatório.");
        error.status = 400;
        return next(error);
    }


    const novaTarefa = {
        id: Date.now(),
        titulo: titulo.trim(),
        concluida: false
    };

    tarefas.push(novaTarefa);

    res.status(201).json(novaTarefa);
}

function atualizarTarefa(req, res,next) {
    const id = Number(req.params.id);
    const { titulo, concluida } = req.body ?? {};

    if (Number.isNaN(id)) {
    const error = new Error("O ID informado deve ser um número válido.");
    error.status = 400;
    return next(error);
}

    const index = tarefas.findIndex(t => t.id === id);

    if (index === -1) {
        const error = new Error("Tarefa não encontrada.");
        error.status = 404;
        return next(error);
    }

    if (typeof titulo !== "string" || !titulo.trim()) {
        const error = new Error("O título é obrigatório.");
        error.status = 400;
        return next(error);
}

    if (typeof concluida !== "boolean") {
        const error = new Error("O campo concluida deve ser booleano.");
        error.status = 400;
        return next(error);
    }

    tarefas[index] = {
        id: id,
        titulo: titulo.trim(),
        concluida: concluida
    };

    res.status(200).json(tarefas[index]);
}

function atualizarParcialmente(req, res,next) {
    const id = Number(req.params.id);
    const { titulo, concluida } = req.body ?? {};

    if (Number.isNaN(id)) {
    const error = new Error("O ID informado deve ser um número válido.");
    error.status = 400;
    return next(error);
}
    const tarefa = tarefas.find(t => t.id === id);

    if (!tarefa) {
         const error = new Error("Tarefa não encontrada.");
         error.status = 404;
        return next(error);
    }

    if (titulo === undefined && concluida === undefined) {
        const error = new Error("Informe um campo para atualizar.");
        error.status = 400;
        return next(error);
        
    }

    if (titulo !== undefined) {
        if(typeof titulo !== "string" || !titulo.trim()){
         const error = new Error("Título inválido.");
         error.status = 400;
         return next(error);
        }
    }

    if (concluida !== undefined) {
        if (typeof concluida !== "boolean") {
            const error = new Error("O campo concluida deve ser booleano.");
            error.status = 400;
            return next(error);
        }
    }

    if (titulo !== undefined) {
        tarefa.titulo = titulo.trim();
    }

    if (concluida !== undefined) {
        tarefa.concluida = concluida;
    }

    res.status(200).json(tarefa);
}



function excluirTarefa(req, res,next){
    
    const id = Number(req.params.id);
      
        if (Number.isNaN(id)) {
    const error = new Error("O ID informado deve ser um número válido.");
    error.status = 400;
    return next(error);
}
    const index = tarefas.findIndex(t => t.id === id);
        if (index === -1) 
    {
            const error = new Error("Tarefa não encontrada.");
            error.status = 404;
    
        return next(error);
        
    }

    tarefas.splice(index, 1);

    res.status(200).json({
        mensagem: "Tarefa excluída com sucesso."
    });
}


module.exports = {
    listarTarefas,
    buscarTarefa,
    criarTarefa,
    atualizarTarefa,
    atualizarParcialmente,
    excluirTarefa,
};