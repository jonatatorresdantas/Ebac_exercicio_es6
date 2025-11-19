// Array de objetos com alunos e suas notas
const alunos = [
  { nome: "João", nota: 8.5 },
  { nome: "Maria", nota: 5.0 },
  { nome: "Pedro", nota: 7.2 },
  { nome: "Ana", nota: 4.5 },
  { nome: "Carlos", nota: 9.0 },
  { nome: "Julia", nota: 6.0 },
  { nome: "Fernando", nota: 5.8 },
  { nome: "Beatriz", nota: 10.0 }
];

// Função que retorna apenas alunos com nota >= 6
function alunosAprovados(arrayAlunos) {
  return arrayAlunos.filter(aluno => aluno.nota >= 6);
}

// Testando a função
const aprovados = alunosAprovados(alunos);

console.log("Alunos aprovados (nota >= 6):");
console.log(aprovados);

// Exibindo de forma mais legível
console.log("\n--- Lista de Aprovados ---");
aprovados.forEach(aluno => {
  console.log(`${aluno.nome}: ${aluno.nota}`);
});