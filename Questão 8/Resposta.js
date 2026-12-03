/*
Prompt utilizado na IA:
"8. Um mini backend de tarefas (crie a classe TarefaService com a lista privada)
const tarefas = [];
let proximoId = 1;
function criarTarefa(titulo) {
const tarefa = { id: proximoId++, titulo: titulo, feita: false };
tarefas.push(tarefa);
return tarefa;
}
function concluirTarefa(id) {
const tarefa = tarefas.find((t) => t.id === id);
if (tarefa) tarefa.feita = true;
}
function listarPendentes() {
return tarefas.filter((t) => !t.feita);
}
Atividade: Do Objeto à Classe (Aula 08)

Page 3 of 4

criarTarefa("Estudar classes");
criarTarefa("Fazer a atividade");
concluirTarefa(1);
console.log(listarPendentes());"
*/

class TarefaService {
  #tarefas = [];
  #proximoId = 1;

  criarTarefa(titulo) {
    const tarefa = { id: this.#proximoId++, titulo: titulo, feita: false };
    this.#tarefas.push(tarefa);
    return tarefa;
  }

  concluirTarefa(id) {
    const tarefa = this.#tarefas.find((t) => t.id === id);
    if (tarefa) tarefa.feita = true;
  }

  listarPendentes() {
    return this.#tarefas.filter((t) => !t.feita);
  }
}

const tarefaService = new TarefaService();
tarefaService.criarTarefa("Estudar classes");
tarefaService.criarTarefa("Fazer a atividade");
tarefaService.concluirTarefa(1);
console.log(tarefaService.listarPendentes());