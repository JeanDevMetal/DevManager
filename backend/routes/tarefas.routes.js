const express = require("express");

const tarefasController = require("../controllers/tarefas.controller");

const router = express.Router();

router.get("/", tarefasController.listarTarefas);

router.get("/:id", tarefasController.buscarTarefa);

router.post("/", tarefasController.criarTarefa);

router.put("/:id", tarefasController.atualizarTarefa);

router.patch("/:id", tarefasController.atualizarParcialmente);

router.delete("/:id", tarefasController.excluirTarefa);

module.exports = router;