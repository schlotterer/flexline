const wordpress = require('@wordpress/eslint-plugin');
const globals = require('globals');

module.exports = [
	{ ignores: ['assets/built/**', 'vendor/**', '.release-output/**'] },
	...wordpress.configs.recommended,
	{
		files: ['src/js/**/*.js'],
		languageOptions: { globals: { ...globals.browser, wp: 'readonly' } },
		settings: {
			'import/resolver': { node: { extensions: ['.js', '.jsx'] } },
		},
	},
	{
		files: ['**/test/**/*.js'],
		languageOptions: { globals: globals.jest },
	},
];
