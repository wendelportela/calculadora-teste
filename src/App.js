
import Input from "./Components/Input/index.js";
import Button from "./Components/Button/index.js";


import { Container, Content, Row} from "./styles.js";
import { useState } from "react";



const App = () => {

  const [currentNumber, setCurrentNumber] = useState('0'); 
  const [firstNumber, setFirstNumber] = useState('0');
  const [operation, setOperation] = useState('');

  const handleOnClear = () => {
    setCurrentNumber('');
    setFirstNumber('0');   
    setOperation('');
  }

  const handleAddNumber = (num) => {
    setCurrentNumber(prev => `${prev === '0' ? '' : prev}${num}`)
  }


  const HandleSumNumbers = () => {
    if(firstNumber === '0') {
      setFirstNumber(String(currentNumber));
      setCurrentNumber('0')
      setOperation('+')
    }  else {
      const sum = Number(firstNumber) + Number(currentNumber);
      setCurrentNumber(String(sum));
      setOperation('')
    }
  } 

    const HandleSubNumbers = () => {
    if(firstNumber === '0') {
      setFirstNumber(String(currentNumber));
      setCurrentNumber('0')
      setOperation('-')
    }  else {
      const sum = Number(firstNumber) - Number(currentNumber);
      setCurrentNumber(String(sum));
      setOperation('')
    }
  } 

      const HandleMultiplicacaoNumbers = () => {
    if(firstNumber === '0') {
      setFirstNumber(String(currentNumber));
      setCurrentNumber('0')
      setOperation('x')
    }  else {
      const sum = Number(firstNumber) * Number(currentNumber);
      setCurrentNumber(String(sum));
      setOperation('')
    }
  } 


    const HandleDivisaoNumbers = () => {
    if(firstNumber === '0') {
      setFirstNumber(String(currentNumber));
      setCurrentNumber('0')
      setOperation('/')
    }  else {
      const sum = Number(firstNumber) / Number(currentNumber);
      setCurrentNumber(String(sum));
      setOperation('')
    }
  } 

    const HandleEquals = () => {
      console.log(firstNumber, operation, currentNumber);
    if(firstNumber !== '0' && operation !== '' && currentNumber !== '0') {
      switch(operation) {
        case '+':
          HandleSumNumbers();
          break;
        case '-':
          HandleSubNumbers();
          break;
        case 'x':
          HandleMultiplicacaoNumbers();
          break;
        case '/':
          HandleDivisaoNumbers();
          break;
          default: 
          break;
      }
    }  
  } 

  return (
    <Container>
      <Content>
      <Input value={currentNumber}/>
      <Row>
            
          <Button label="x" onClick={HandleMultiplicacaoNumbers}/>
          <Button label="/" onClick={HandleDivisaoNumbers}/>
          <Button label="c" onClick={handleOnClear}/>
          <Button label="."/>

      </Row>

      <Row>
            
          <Button label="7" onClick={() => handleAddNumber("7")}/>
          <Button label="8" onClick={() => handleAddNumber("8")}/>
          <Button label="9" onClick={() => handleAddNumber("9")}/>
          <Button label="-" onClick={HandleSubNumbers}/>

      </Row>

      <Row>
            
          <Button label="4" onClick={() => handleAddNumber("4")}/>
          <Button label="5" onClick={() => handleAddNumber("5")}/>
          <Button label="6" onClick={() => handleAddNumber("6")}/>
          <Button label="+" onClick={HandleSumNumbers}/>

      </Row>

      <Row>
            
          <Button label="1" onClick={() => handleAddNumber("1")}/>
          <Button label="2" onClick={() => handleAddNumber("2")}/>
          <Button label="3" onClick={() => handleAddNumber("3")}/>
          <Button label="="  onClick={HandleEquals}/>

      </Row>

      </Content>
    </Container>
  );
}

export default App;
