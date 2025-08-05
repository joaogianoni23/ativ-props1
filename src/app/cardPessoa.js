import react from "react";

export default function CardPessoa({ nome, email, idade})
{
    const nomeExibido = nome ? nome: "Não informado";
    const emailExibido = email ? email: "Não informado";
    const idadeExibida = nome ? `${idade} anos de idade` : "Não informado";
return (
        <div>
            <h4>{nomeExibido}</h4>
            <p>{emailExibido}</p>
            <p>{idadeExibida}       </p>
            <hr />
        </div>
    );
}