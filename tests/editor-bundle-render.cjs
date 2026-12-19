// Exercise the compiled JSX with the same React package that supplies wp.element.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');

let extendBlockEdit;
let renderedWithHostElement = false;
const wp = {
	blocks: { registerBlockVariation() {} },
	hooks: {
		addFilter(hook, name, callback) {
			if (
				hook === 'editor.BlockEdit' &&
				name === 'flexline/with-custom-controls'
			) {
				extendBlockEdit = callback;
			}
		},
	},
	compose: { createHigherOrderComponent: (callback) => callback },
	element: {
		...React,
		createElement(type, ...args) {
			if (type === OriginalBlockEdit) {
				renderedWithHostElement = true;
			}
			return React.createElement(type, ...args);
		},
	},
	i18n: { __: (text) => text },
	richText: { registerFormatType() {} },
	blockEditor: { InspectorControls: () => null },
	components: { PanelBody: () => null, ToggleControl: () => null },
	data: {},
};
const bundle = path.resolve(
	__dirname,
	'../assets/built/js/block-extensions.js'
);
vm.runInNewContext(fs.readFileSync(bundle, 'utf8'), {
	React,
	wp,
	window: { wp },
	document: {},
});
function OriginalBlockEdit() {
	return React.createElement('p', null, 'Editor ready');
}
const BlockEdit = extendBlockEdit(OriginalBlockEdit);
const output = renderToStaticMarkup(
	React.createElement(BlockEdit, {
		name: 'core/paragraph',
		clientId: 'smoke-test',
		attributes: {},
	})
);
assert.equal(output, '<p>Editor ready</p>');
assert.ok(renderedWithHostElement, 'Editor JSX must use the WordPress runtime');
