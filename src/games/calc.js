import readlineSync from 'readline-sync';

const ROUNDS = 3;
const OPERATIONS = ['+', '-', '*'];

const getRandomNumber = () => Math.floor(Math.random() * 100);

const getRandomOperation = () => {
	const index = Math.floor(Math.random() * OPERATIONS.length);
	switch (index) {
		case 0:
			return '+';
		case 1:
			return '-';
		default:
			return '*';
	}
};

const calculate = (first, second, operator) => {
	switch (operator) {
		case '+':
			return first + second;
		case '-':
			return first - second;
		default:
			return first * second;
	}
};

const run = () => {
	console.log('¡Bienvenido a Brain Games! ');
	const name = readlineSync.question('¿Cuál es tu nombre? ');
	console.log(`¡Hola, ${name}!`);
	console.log('¿Cuál es el resultado de la expresión?');

	for (let round = 0; round < ROUNDS; round += 1) {
		const first = getRandomNumber();
		const second = getRandomNumber();
		const operator = getRandomOperation();
		const expected = calculate(first, second, operator);

		console.log(`Pregunta: ${first} ${operator} ${second}`);
		const answer = readlineSync.question('Tu respuesta: ');

		if (answer !== String(expected)) {
			console.log(`'${answer}' es una respuesta incorrecta ;(. La respuesta correcta era '${expected}'.`);
			console.log(`¡Intentémoslo de nuevo, ${name}!`);
			return;
		}

		console.log('¡Correcto!');
	}

	console.log(`¡Felicidades, ${name}!`);
};

export default run;
export { calculate, getRandomNumber, getRandomOperation };
