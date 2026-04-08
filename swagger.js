//importa a biblioteca
//Ela serve para ler os comentarios do tipo @swagger no codigo

import swaggerJSDoc from "swagger-jsdoc"

const options = {

    definition: {
        // Define a versao da especificaçao OPENAI usada pelo swagger
        // OPENAI é o padrao usado para documentar APIs
        openapi: "3.0.0",

        info:{
            //titulo da API que vai aparecer no SWAGGER
            title: "API em NODEJS com express",
            //versao da API 
            version: "1.0.0",
            //Pequena descrição
            describe: "Documentação de API com SWAGGER"
        },

        servers: [{
            //url base da API 
            url: "http://localhost:5000"
            }
        ]
    },

    //APIS define em quais arquivos o SWAGGER deve procurar
    //os comentarios com @swagger

    apis:["./server.js", "./routes/usuarios.js"]

};

//Aqui o swagger.jsdoc le as configuraçoes do objeto "options"
// e gera a documentaçao da API em JSON
const swaggerSpec = swaggerJSDoc(options);

//Exporta a documentaçao pronta
//para que ela possa ser usada em outro arquivo, como no server.js
export default swaggerSpec;