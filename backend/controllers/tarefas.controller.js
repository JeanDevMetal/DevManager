const pool = require("../config/database");

/* function listarTarefas(req, res) {
    res.json(tarefas);
} */

    async function listarTarefas(req, res) {
    const [tarefas] = await pool.query("SELECT * FROM tarefas");

    res.json(tarefas);
}

async function buscarTarefa(req, res, next) {
    const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        const error = new Error("O ID informado deve ser um número válido.");
        error.status = 400;
        return next(error);
}
    const [resultado] = await pool.query(
    "SELECT * FROM tarefas WHERE id = ?",
    [id]
);
    if (resultado.length === 0) {
        const error = new Error("Tarefa não encontrada.");
        error.status = 404;
        return next(error);
    }

    return res.json(resultado[0]);
}



/* function buscarTarefa(req, res, next) {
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
    */

 async function criarTarefa(req, res, next) {
     const { titulo } = req.body ?? {};

    if (!titulo || typeof titulo !== "string" || !titulo.trim()) {
        const error = new Error("O título é obrigatório.");
        error.status = 400;
        return next(error);
    }
    const [resultado] = await pool.query(
    "INSERT INTO tarefas (titulo) VALUES (?)",
    [titulo]
    );

    const [novaTarefa] = await pool.query(
     "SELECT * FROM tarefas WHERE id =?",
     [resultado.insertId]

    );


    res.status(201).json(novaTarefa[0]);

 }


/*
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
*/

async function atualizarTarefa(req, res, next) {
      const id = Number(req.params.id);
    const { titulo, concluida } = req.body ?? {};

    if (Number.isNaN(id)) {
    const error = new Error("O ID informado deve ser um número válido.");
    error.status = 400;
    return next(error);
}
    const [resultado] = await pool.query(
    "SELECT * FROM tarefas WHERE id = ?",
    [id]
);
    if (resultado.length === 0) {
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

         await pool.query(
        "UPDATE tarefas SET titulo = ?, concluida = ? WHERE id = ?",
        [titulo, concluida, id]
    );

        const [result] = await pool.query(
       "SELECT * FROM tarefas WHERE id =?",
       [id]
    );

    res.status(200).json(result[0]);


}




/*function atualizarTarefa(req, res,next) {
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
*/


async function atualizarParcialmente(req, res, next) {
    const id = Number(req.params.id);
    const { titulo, concluida } = req.body ?? {};
        if (Number.isNaN(id)) {
            const error = new Error("O ID informado deve ser um número válido.");
            error.status = 400;
            return next(error);
}
        const [resultado] = await pool.query(
        "SELECT * FROM tarefas WHERE id = ?",
        [id]
);
        if (resultado.length === 0) {
            const error = new Error("Tarefa não encontrada.");
            error.status = 404;
            return next(error);
    }
        if (titulo === undefined && concluida === undefined){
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
            const campos = [];
            const valores = [];
         if (titulo !== undefined) {
            campos.push("titulo = ?");
            valores.push(titulo.trim());
}
        if (concluida !== undefined) {
            campos.push("concluida = ?");
            valores.push(concluida);
        }
            valores.push(id);

            await pool.query(
            `UPDATE tarefas SET ${campos.join(", ")} WHERE id = ?`,
            valores
);
            const [tarefaAtualizada] = await pool.query(
            "SELECT * FROM tarefas WHERE id = ?",
            [id]
            );

            res.status(200).json(tarefaAtualizada[0]);


}



/*function atualizarParcialmente(req, res,next) {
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
*/



async function excluirTarefa(req, res, next){
 const id = Number(req.params.id);

        if (Number.isNaN(id)) {
    const error = new Error("O ID informado deve ser um número válido.");
    error.status = 400;
    return next(error);
}
        const [resultado] = await pool.query(
              "DELETE FROM tarefas WHERE id = ?",
              [id]
);
        if (resultado.affectedRows === 0)
    {
            const error = new Error("Tarefa não encontrada.");
            error.status = 404;

        return next(error);

    }


    res.status(200).json({
        mensagem: "Tarefa excluída com sucesso."
    });

}


/*function excluirTarefa(req, res,next){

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
*/

module.exports = {
    listarTarefas,
    buscarTarefa,
    criarTarefa,
    atualizarTarefa,
    atualizarParcialmente,
    excluirTarefa,
};