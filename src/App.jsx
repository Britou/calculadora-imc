import './App.css'
import { useState } from 'react'

function App() {
  const [altura, setAltura] = useState("");
  const [peso, setPeso] = useState("");
  const [imc, setImc] = useState("");
  const [classificacao, setClassificacao] = useState("");

  function calcularIMC() {
    // Convertendo altura e peso para número
    const alturaNum = Number(altura);
    const pesoNum = Number(peso);

    // Calculando IMC
    const resultado = pesoNum / (alturaNum * alturaNum);
    setImc(resultado.toFixed(2));

    // Classificação
    if (resultado < 18.5) {
      setClassificacao("Abaixo do peso");
    } else if (resultado >= 18.5 && resultado <= 24.9) {
      setClassificacao("Peso normal");
    } else if (resultado >= 25 && resultado <= 29.9) {
      setClassificacao("Sobrepeso");
    } else {
      setClassificacao("Obesidade");
    }
  }

  const handleAltura = (e) => {
    let valor = e.target.value;
    if (valor.length > 2) {
      valor = valor.slice(0, valor.length - 2) + "." + valor.slice(-2);
    }
    setAltura(valor);
  }

  const handlePeso = (e) => {
    let valor = e.target.value;
    if (valor.length > 2) {
      valor = valor.slice(0, valor.length - 1) + "." + valor.slice(-1);
    }
    setPeso(valor);
  }

  return (
    <div className='container'>
      <h1>Calculadora IMC</h1>
      <input className='input-field' onChange={handleAltura} type="number" placeholder='Digite sua altura' value={altura || ""} />
      <input className='input-field' onChange={handlePeso} type="number" placeholder='Digite seu peso' value={peso || ""} />
      <button className='btn' onClick={calcularIMC}>Calcular</button>

      {imc && (
        <div className='cartão-resultado'>
          <h2>Seu IMC: {imc}</h2>
          <p>Classificação: {classificacao}</p>
        </div>
      )}
    </div>
  )
}

export default App;