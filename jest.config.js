module.exports = {
	preset: '@wordpress/jest-preset-default',
	// @wordpress/blocks loads these ESM-only packages from its CommonJS build.
	transformIgnorePatterns: ['node_modules/(?!uuid/|marked/)'],
	transform: {
		'^.+\\.[jt]sx?$': ['babel-jest', { presets: ['@babel/preset-env'] }],
	},
};
