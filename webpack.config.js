const path = require('node:path');
const autoprefixer = require('autoprefixer');
const cssnano = require('cssnano');
const TerserPlugin = require('terser-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const RemoveEmptyScriptsPlugin = require('webpack-remove-empty-scripts');
const { WebpackManifestPlugin } = require('webpack-manifest-plugin');

// Keep rule order identical in the full stylesheet and the independently built components.
const minifyOptions = { options: { merge: { rules: false } } };

const scripts = [
	'blocks/block-extensions',
	'modal',
	'component-loader',
	'horizontal-scroll',
	'slider',
	'slidein',
	'headroom',
	'load-early',
	'template-pattern-inserter',
	'visibility-toggle',
];
const styles = [
	'app',
	'base',
	'button-compat',
	'app-conditional',
	'component-horizontal-scroll',
	'component-slider',
	'component-tail',
	'editor',
	'modal',
];
const entry = Object.fromEntries([
	...scripts.map((name) => [
		`js/${path.basename(name)}`,
		`./src/js/${name}.js`,
	]),
	...styles.map((name) => [`css/${name}`, `./src/scss/${name}.scss`]),
]);

module.exports = (env, { mode }) => ({
	entry,
	output: {
		path: path.resolve(__dirname, 'assets/built'),
		filename: '[name].js',
		publicPath: '/',
	},
	devtool: false,
	optimization: {
		minimizer: [
			new TerserPlugin({
				terserOptions: { compress: true, format: { comments: false } },
			}),
		],
	},
	externals: {
		react: 'React',
		'react-dom': 'ReactDOM',
		'@wordpress/blocks': ['wp', 'blocks'],
		'@wordpress/i18n': ['wp', 'i18n'],
		'@wordpress/element': ['wp', 'element'],
		'@wordpress/components': ['wp', 'components'],
		'@wordpress/block-editor': ['wp', 'blockEditor'],
		'@wordpress/data': ['wp', 'data'],
		'@wordpress/hooks': ['wp', 'hooks'],
		'@wordpress/plugins': ['wp', 'plugins'],
		'@wordpress/edit-post': ['wp', 'editPost'],
		'@wordpress/compose': ['wp', 'compose'],
		'@wordpress/api-fetch': ['wp', 'apiFetch'],
	},
	module: {
		rules: [
			{
				test: /\.jsx?$/,
				include: path.resolve(__dirname, 'src/js'),
				use: {
					loader: 'babel-loader',
					options: {
						// Use the webpack mode for Babel in both local and release builds.
						envName: mode,
						presets: [
							[
								'@babel/preset-env',
								{ modules: false, forceAllTransforms: true },
							],
						],
					},
				},
			},
			{
				test: /\.scss$/,
				use: [
					MiniCssExtractPlugin.loader,
					{
						loader: 'css-loader',
						options: { url: false, importLoaders: 1 },
					},
					{
						loader: 'postcss-loader',
						options: {
							postcssOptions: {
								plugins: [
									autoprefixer({ grid: true }),
									...(mode === 'production'
										? [cssnano(minifyOptions)]
										: []),
								],
							},
						},
					},
					{
						loader: 'sass-loader',
						options: {
							sassOptions: { silenceDeprecations: ['import'] },
						},
					},
				],
			},
		],
	},
	plugins: [
		new RemoveEmptyScriptsPlugin(),
		new MiniCssExtractPlugin({ filename: '[name].css' }),
		new CopyPlugin({ patterns: [{ from: 'src/images', to: 'images' }] }),
		// Preserve the asset-path manifest included in previous theme ZIPs.
		new WebpackManifestPlugin({
			fileName: 'mix-manifest.json',
			filter: ({ path: asset }) =>
				!asset.endsWith('.LICENSE.txt') &&
				!asset.match(/^\/?css\/.*\.js$/),
			generate: (seed, files) =>
				Object.fromEntries(
					files.map(({ path: asset }) => [asset, asset])
				),
		}),
	],
});
