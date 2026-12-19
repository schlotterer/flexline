const defaults = require('@wordpress/scripts/config/jest-unit.config');

module.exports = {
	...defaults,
	// @wordpress/blocks loads these ESM-only packages from its CommonJS build.
	transformIgnorePatterns: ['node_modules/(?!uuid/|marked/)'],
	transform: {
		'^.+\\.[jt]sx?$': ['babel-jest', { presets: ['@babel/preset-env'] }],
	},
};
