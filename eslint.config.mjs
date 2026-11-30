import ci from '@jlbelanger/ci/eslint';
import { defineConfig } from 'eslint/config';
import react from '@jlbelanger/ci/eslint-react';

export default defineConfig([
	{
		ignores: ['build/**/*'],
	},
	...ci,
	...react,
	{
		files: ['**/*.jsx'],
		rules: {
			'@eslint-react/purity': 0,
			'@eslint-react/use-state': 0,
			'@eslint-react/web-api-no-leaked-event-listener': 0,
			'@eslint-react/web-api-no-leaked-timeout': 0,
			'no-warning-comments': 0,
		},
	},
]);
