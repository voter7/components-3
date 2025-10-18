import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import styles from './app.module.css'

function App() {
  //состояние для текущего значения
  const [operand1, setOperand1] = useState('');
  const [operand2, setOperand2] = useState('');
  const [operator, setOperator] = useState('');
  const [displayValue, setDisplayValue] = useState(''); // отображение
  const [isResult, setIsResult] = useState(false); // новое состояние


  const NUMS = ['0','1','2','3','4','5','6','7','8','9'];

    // Обработчик для кнопок цифр
  const handleNumberClick = (num) => {
  if (isResult) {
    // Если был результат, начинаем новую операцию
    setDisplayValue(num);
    setOperand1(num);
    setOperand2('');
    setOperator('');
    setIsResult(false);
  } else {
    // Иначе добавляем цифру к текущему числу
    if (!operator) {
      setOperand1(prev => prev + num);
      setDisplayValue(prev => prev + num);
    } else {
      setOperand2(prev => prev + num);
      setDisplayValue(prev => prev + num);
    }
  }
};

const currentDisplay = () => {
  if (isResult) {
    return displayValue; // после результата показываем только его
  }
  if (operand1 && operator && operand2) {
    return `${operand1} ${operator} ${operand2}`;
  }
  if (operand1) {
    if(operator) {
        return `${operand1} ${operator}`;
    }
    return operand1;
  }
  return '0';
};

const handleOperation = (op) => {
    if (operand1 === '') return; // чтобы избежать сброса, если нет первого числа
    if (operator) return; // чтобы не менять оператор, если он уже выбран
    setOperator(op);
    setDisplayValue(`${operand1} ${op}`);
    setIsResult(false); // сброс
  };

   // Обработчик для "C" - сброс
  const handleClear = () => {
    setOperand1('');
    setOperator('');
    setOperand2('');
    setDisplayValue('');
    setIsResult(false);
  };

   const handleEqual = () => {
    const num1 = parseFloat(operand1);
    const num2 = parseFloat(operand2);
    let result = 0;

    if (isNaN(num1) || isNaN(num2) || !operator) {
      return;
    }

    if (operator === '+') {
      result = num1 + num2;
    } else if (operator === '-') {
      result = num1 - num2;
    }

    setDisplayValue(result.toString());
    setOperand1(result.toString());
    setOperand2('');
    setOperator('');
    setIsResult(true); // пометить, что сейчас результат
  };


  return (
    <div className={styles['appContainer']}>
      <div className={styles['calculator']}>
        {/* Дисплей */}
        <div className={`${styles['display']} ${isResult ? styles['result'] : ''}`}>{currentDisplay()}</div>
        {/* Кнопки */}
        <div className={styles['buttons']}>
          {/* Цифровые кнопки */}
          {NUMS.map(num => (
            <button
              key={num}
              onClick={() => handleNumberClick(num)}
            >
              {num}
            </button>
          ))}

          {/* Операции */}
          <button className={styles['operator']} onClick={() => handleOperation('+')}>+</button>
          <button className={styles['operator']} onClick={() => handleOperation('-')}>-</button>

          {/* Другие кнопки */}
          <button className={styles['blue']} onClick={handleClear}>C</button>
          <button className={styles['equals']} onClick={handleEqual}>=</button>
        </div>
      </div>
    </div>
  );
}

export default App
