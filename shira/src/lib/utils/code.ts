export const getErrorMarker = (
	code: string,
	line: number,
	pos: number,
	range: number = 3
): string => {
	if (line === -1) return '';

	const codeLines = code.split('\n');
	const start = Math.max(0, line - range);
	const end = line + range + 1;

	let response = codeLines.slice(start, line).join('\n').trimStart();
	response += '\n' + ' '.repeat(pos - 1) + '^\n';
	response += codeLines.slice(line, end).join('\n');

	console.log(response);

	return response;
};
