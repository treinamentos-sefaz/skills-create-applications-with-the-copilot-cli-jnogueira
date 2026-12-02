#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   - add / +        : adição (addition)
 *   - subtract / -   : subtração (subtraction)
 *   - multiply / x   : multiplicação (multiplication)
 *   - divide / /     : divisão (division)
 *
 * Uso:
 *   node src/calculator.js <operação> <número1> <número2>
 *
 * Exemplos:
 *   node src/calculator.js add 2 3        # 5
 *   node src/calculator.js subtract 5 2   # 3
 *   node src/calculator.js multiply 4 3   # 12
 *   node src/calculator.js divide 10 2    # 5
 */

// Adição
function add(a, b) {
  return a + b;
}

// Subtração
function subtract(a, b) {
  return a - b;
}

// Multiplicação
function multiply(a, b) {
  return a * b;
}

// Divisão (não permite divisão por zero)
function divide(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

// Módulo (resto da divisão; não permite divisão por zero)
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Módulo por zero não é permitido.');
  }
  return a % b;
}

// Potência
function power(base, exponent) {
  return Math.pow(base, exponent);
}

// Raiz quadrada (não permite números negativos)
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Não é possível calcular a raiz quadrada de um número negativo.');
  }
  return Math.sqrt(n);
}

const operations = {
  add,
  '+': add,
  subtract,
  '-': subtract,
  multiply,
  x: multiply,
  divide,
  '/': divide,
};

function calculate(operation, a, b) {
  const fn = operations[operation];
  if (!fn) {
    throw new Error(`Operação desconhecida: "${operation}". Use add, subtract, multiply ou divide.`);
  }
  if (Number.isNaN(a) || Number.isNaN(b)) {
    throw new Error('Os operandos devem ser números válidos.');
  }
  return fn(a, b);
}

function main() {
  const [operation, rawA, rawB] = process.argv.slice(2);

  if (!operation || rawA === undefined || rawB === undefined) {
    console.error('Uso: node src/calculator.js <add|subtract|multiply|divide> <número1> <número2>');
    process.exit(1);
  }

  try {
    console.log(calculate(operation, Number(rawA), Number(rawB)));
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { add, subtract, multiply, divide, modulo, power, squareRoot, calculate };
