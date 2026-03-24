import test from 'ava';
import chalk, {
	// Modifiers
	reset,
	bold,
	dim,
	italic,
	underline,
	overline,
	inverse,
	hidden,
	strikethrough,
	visible,
	// Foreground colors
	black,
	red,
	green,
	yellow,
	blue,
	magenta,
	cyan,
	white,
	blackBright,
	gray,
	grey,
	redBright,
	greenBright,
	yellowBright,
	blueBright,
	magentaBright,
	cyanBright,
	whiteBright,
	// Background colors
	bgBlack,
	bgRed,
	bgGreen,
	bgYellow,
	bgBlue,
	bgMagenta,
	bgCyan,
	bgWhite,
	bgBlackBright,
	bgGray,
	bgGrey,
	bgRedBright,
	bgGreenBright,
	bgYellowBright,
	bgBlueBright,
	bgMagentaBright,
	bgCyanBright,
	bgWhiteBright,
	// Color model functions
	rgb,
	hex,
	ansi256,
	bgRgb,
	bgHex,
	bgAnsi256,
} from '../source/index.js';

chalk.level = 3;

test('named export produces same output as chalk.style', t => {
	t.is(red('foo'), chalk.red('foo'));
	t.is(bold('foo'), chalk.bold('foo'));
	t.is(bgBlue('foo'), chalk.bgBlue('foo'));
});

test('named foreground colors produce correct ANSI codes', t => {
	t.is(black('foo'), '\u001B[30mfoo\u001B[39m');
	t.is(red('foo'), '\u001B[31mfoo\u001B[39m');
	t.is(green('foo'), '\u001B[32mfoo\u001B[39m');
	t.is(yellow('foo'), '\u001B[33mfoo\u001B[39m');
	t.is(blue('foo'), '\u001B[34mfoo\u001B[39m');
	t.is(magenta('foo'), '\u001B[35mfoo\u001B[39m');
	t.is(cyan('foo'), '\u001B[36mfoo\u001B[39m');
	t.is(white('foo'), '\u001B[37mfoo\u001B[39m');
});

test('named bright foreground colors work', t => {
	t.is(blackBright('foo'), '\u001B[90mfoo\u001B[39m');
	t.is(redBright('foo'), '\u001B[91mfoo\u001B[39m');
	t.is(greenBright('foo'), '\u001B[92mfoo\u001B[39m');
	t.is(yellowBright('foo'), '\u001B[93mfoo\u001B[39m');
	t.is(blueBright('foo'), '\u001B[94mfoo\u001B[39m');
	t.is(magentaBright('foo'), '\u001B[95mfoo\u001B[39m');
	t.is(cyanBright('foo'), '\u001B[96mfoo\u001B[39m');
	t.is(whiteBright('foo'), '\u001B[97mfoo\u001B[39m');
});

test('named gray/grey aliases work', t => {
	t.is(gray('foo'), '\u001B[90mfoo\u001B[39m');
	t.is(grey('foo'), '\u001B[90mfoo\u001B[39m');
});

test('named background colors work', t => {
	t.is(bgBlack('foo'), '\u001B[40mfoo\u001B[49m');
	t.is(bgRed('foo'), '\u001B[41mfoo\u001B[49m');
	t.is(bgGreen('foo'), '\u001B[42mfoo\u001B[49m');
	t.is(bgYellow('foo'), '\u001B[43mfoo\u001B[49m');
	t.is(bgBlue('foo'), '\u001B[44mfoo\u001B[49m');
	t.is(bgMagenta('foo'), '\u001B[45mfoo\u001B[49m');
	t.is(bgCyan('foo'), '\u001B[46mfoo\u001B[49m');
	t.is(bgWhite('foo'), '\u001B[47mfoo\u001B[49m');
});

test('named bright background colors work', t => {
	t.is(bgBlackBright('foo'), '\u001B[100mfoo\u001B[49m');
	t.is(bgGray('foo'), '\u001B[100mfoo\u001B[49m');
	t.is(bgGrey('foo'), '\u001B[100mfoo\u001B[49m');
	t.is(bgRedBright('foo'), '\u001B[101mfoo\u001B[49m');
	t.is(bgGreenBright('foo'), '\u001B[102mfoo\u001B[49m');
	t.is(bgYellowBright('foo'), '\u001B[103mfoo\u001B[49m');
	t.is(bgBlueBright('foo'), '\u001B[104mfoo\u001B[49m');
	t.is(bgMagentaBright('foo'), '\u001B[105mfoo\u001B[49m');
	t.is(bgCyanBright('foo'), '\u001B[106mfoo\u001B[49m');
	t.is(bgWhiteBright('foo'), '\u001B[107mfoo\u001B[49m');
});

test('named modifiers work', t => {
	t.is(reset('foo'), '\u001B[0mfoo\u001B[0m');
	t.is(bold('foo'), '\u001B[1mfoo\u001B[22m');
	t.is(dim('foo'), '\u001B[2mfoo\u001B[22m');
	t.is(italic('foo'), '\u001B[3mfoo\u001B[23m');
	t.is(underline('foo'), '\u001B[4mfoo\u001B[24m');
	t.is(overline('foo'), '\u001B[53mfoo\u001B[55m');
	t.is(inverse('foo'), '\u001B[7mfoo\u001B[27m');
	t.is(hidden('foo'), '\u001B[8mfoo\u001B[28m');
	t.is(strikethrough('foo'), '\u001B[9mfoo\u001B[29m');
});

test('named exports support chaining', t => {
	t.is(red.bold('foo'), chalk.red.bold('foo'));
	t.is(bold.red.bgGreen('foo'), chalk.bold.red.bgGreen('foo'));
	t.is(underline.italic('foo'), chalk.underline.italic('foo'));
});

test('named exports support nesting', t => {
	t.is(
		red('outer ' + blue('inner') + ' outer'),
		chalk.red('outer ' + chalk.blue('inner') + ' outer'),
	);
});

test('named color model functions work', t => {
	t.is(rgb(255, 0, 0)('foo'), chalk.rgb(255, 0, 0)('foo'));
	t.is(hex('#FF0000')('foo'), chalk.hex('#FF0000')('foo'));
	t.is(ansi256(196)('foo'), chalk.ansi256(196)('foo'));
	t.is(bgRgb(255, 0, 0)('foo'), chalk.bgRgb(255, 0, 0)('foo'));
	t.is(bgHex('#FF0000')('foo'), chalk.bgHex('#FF0000')('foo'));
	t.is(bgAnsi256(196)('foo'), chalk.bgAnsi256(196)('foo'));
});

test('named color model functions support chaining', t => {
	t.is(rgb(255, 0, 0).bold('foo'), chalk.rgb(255, 0, 0).bold('foo'));
	t.is(hex('#FF0000').underline('foo'), chalk.hex('#FF0000').underline('foo'));
});

test('named exports respect chalk.level changes', t => {
	const originalLevel = chalk.level;
	chalk.level = 0;
	t.is(red('foo'), 'foo');
	t.is(bold('foo'), 'foo');
	chalk.level = originalLevel;
	t.is(red('foo'), '\u001B[31mfoo\u001B[39m');
});

test('visible named export works with level 0', t => {
	const originalLevel = chalk.level;
	chalk.level = 0;
	t.is(visible('foo'), '');
	chalk.level = 1;
	t.is(visible('foo'), 'foo');
	chalk.level = originalLevel;
});

test('named exports handle empty input', t => {
	t.is(red(), '');
	t.is(bold(), '');
	t.is(bgBlue(), '');
});

test('named exports handle multiple arguments', t => {
	t.is(red('hello', 'world'), '\u001B[31mhello world\u001B[39m');
});
