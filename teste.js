import { input, select } from '@inquirer/prompts';
import CrudAPI from './CrudAPI.js';

async function Criar(){
        let nome = await input({message: 'Digite o nome do paciente'})
        let idade = await input({message: 'Digite a idade'})
        const listaespecial = await select({
            message: 'Selecione uma Especialidade',
            choices: [
                {
                name: 'Clínica Médica',
                value: 100,
                },
                {
                name: 'Pediatria',
                value: 101,
                },
                {
                name: 'Traumatologia',
                value: 102,
                },

                    {
                name: 'Cardiologia',
                value: 103,
                },
                    {
                name: 'Dermatologia',
                value: 104,
                },
                    {
                name: 'Geriatria',
                value: 105,
                },
            ],
            });
                    
        const paciente = await CrudAPI.criar({paciente: nome, idade: idade, id_especialidade: listaespecial})
        const pacientes = await CrudAPI.lerTodos()
        soma = 20
        const numeropacientes = pacientes.reduce(function(acumulador,numero){
            return acumulador + numero
        })
        console.log(`Cadastro realizado com sucesso, Nova ID:${soma+1}`)
     }

    
async function ListarMenores() {
    const listar = await CrudAPI.lerTodos()
    const filtro = listar.filter((paciente) => paciente.idade < 18)
    filtro.forEach(paciente => {
        console.log(`${paciente.id} - ${paciente.paciente} - Idade: ${paciente.idade} - Especialidade: ${paciente.id_especialidade}`)
    });

}


async function RegistrosQuebrados() {
    const listar = await CrudAPI.lerTodos()
    const filtrogeriatria = listar.filter((paciente) => paciente.id_especialidade == 105 && paciente.idade < 60)
    const filtropediatria = listar.filter((paciente) => paciente.id_especialidade == 101 && paciente.idade > 18)
    filtropediatria.forEach((paciente) => {
        console.log(`Pediatria ERRO: ${paciente.id} - ${paciente.paciente} - Idade: ${paciente.idade} - Especialidade: ${paciente.id_especialidade}`)
    })
    filtrogeriatria.forEach((paciente) => {
        console.log(`Geriatria ERRO: ${paciente.id} - ${paciente.paciente} - Idade: ${paciente.idade} - Especialidade: ${paciente.id_especialidade}`)
    })

}

async function listarTodasConsultas(){

    const listarTodasConsultas = await CrudAPI.lerTodos()
    const novalista = listarTodasConsultas.map((paciente) => console.log(`${paciente.id} - ${paciente.paciente} - Idade: ${paciente.idade} - Especialidade: ${paciente.id_especialidade}`) )

}

async function BuscarPorID(){
    let id = await input({message: 'Qual ID deseja buscar?'})
    const Buscaid = await CrudAPI.lerPorId(Number(id))
    console.log(`${Buscaid.id} - ${Buscaid.paciente} - Idade: ${Buscaid.idade} - Especialidade ${Buscaid.id_especialidade}`)
}

async function BuscarPorNome(){
    let nomeinput = await input({message: 'Qual nome deseja buscar? '})
    const Listagem = await CrudAPI.lerTodos()
    const NomeFiltrado = Listagem.filter((nome)=> nome.paciente.startsWith(nomeinput))
    NomeFiltrado.forEach(paciente => {
        console.log(`${paciente.id} - ${paciente.paciente} - Idade: ${paciente.idade} - Especialidade: ${paciente.id_especialidade}`)
    });
}



let continuar = true

async function menu(){
    while(continuar){
            let answer = await select({
    message: 'Escolha uma opção',
    choices: [
    {
      name: '1 - Criar Nova Consulta',
      value: 1,
    },
    {
      name: '2 - Listar Todas as Consultas',
      value: 2,
    },
        {
      name: '3 - Buscar Consulta por ID',
      value: 3,
    },
        {
      name: '4 - Buscar Consulta por Nome do Paciente',
      value: 4,
    },
        {
      name: '5 - Buscar Consulta por Especialidade',
      value: 5,
    },
        {
      name: '6 - Listar Todas as Consultas ( com nome da especialidade )',
      value: 6,
    },
        {
      name: '7 - Menores de idade',
      value: 7,
    },
        {
      name: '8 - Sair',
      value: 8,
    },
  ],
})
    switch (answer){
        case 1:
            await Criar()
            break
        case 2:
            await listarTodasConsultas()
            break
        case 3:
            await BuscarPorID()
            break
        case 4:
            await BuscarPorNome()
            break
        case 7:
            await ListarMenores()
            break
        case 8:
            continuar = false
            break

    }

}
;}

menu().then(() => console.log('Programa finalizado'))