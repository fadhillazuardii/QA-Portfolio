// kalkulator-cli.js
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Masukkan angka pertama: ', (angka1) => {
  rl.question('Masukkan operator (+, -, *, /): ', (operator) => {
    rl.question('Masukkan angka kedua: ', (angka2) => {
      const a = parseFloat(angka1);
      const b = parseFloat(angka2);
      let hasil;

      switch (operator) {
        case '+':
          hasil = a + b;
          break;
        case '-':
          hasil = a - b;
          break;
        case '*':
          hasil = a * b;
          break;
        case '/':
          hasil = b !== 0 ? a / b : 'Error: Pembagi nol';
          break;
        default:
          hasil = 'Operator tidak valid';
      }

      console.log(`Hasil: ${hasil}`);
      rl.close();
    });
  });
});
