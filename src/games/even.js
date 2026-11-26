import readlineSync from 'readline-sync';

const NEEDED_STREAK = 3;
const QUESTION_HINT = 'Responde "yes" si el número es par, de lo contrario responde "no".';

const isEven = (number) => number % 2 === 0;

const getRandomNumber = () => Math.floor(Math.random() * 100);

const run = () => {
	console.log('¡Bienvenido a Brain Games! ');
	const name = readlineSync.question('¿Cuál es tu nombre? ');
	console.log(`¡Hola, ${name}!`);
	console.log(QUESTION_HINT);

	let streak = 0;
	while (streak < NEEDED_STREAK) {
		const number = getRandomNumber();
		console.log(`Pregunta: ${number}`);
		const answer = readlineSync.question('Tu respuesta: ');
		const expected = isEven(number) ? 'yes' : 'no';

		if (answer === expected) {
			console.log('¡Correcto!');
			streak += 1;
		} else {
			console.log(`'${answer}' es una respuesta incorrecta ;(. La respuesta correcta era '${expected}'.`);
			console.log(`¡Intentémoslo de nuevo, ${name}!`);
		}
	}

	console.log(`¡Felicidades, ${name}!`);
};

export default run;
export { isEven, getRandomNumber };
