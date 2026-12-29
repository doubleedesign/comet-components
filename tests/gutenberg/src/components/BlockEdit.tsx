import { CometBlockControls } from '@doubleedesign/comet-gutenberg-controls';
import { useState, useEffect } from '@wordpress/element';

/**
 * A basic implementation of the BlockEdit component used for rendering a block in Gutenberg,
 * with some custom stuff for rendering the server-side preview using mock data.
 * @param param0
 * @param param0.name
 * @param param0.attributes
 * @param param0.setAttributes
 * @constructor
 */
export function BlockEdit({ name, attributes, setAttributes }) {
	const [previewHtml, setPreviewHtml] = useState('');

	useEffect(() => {
		fetch('http://localhost:7000/render', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				name,
				attributes
			}),
		})
			.then(res => res.text())
			.then(setPreviewHtml);
	}, [attributes]);

	return (
		<CometBlockControls
			BlockEdit={() => (
				<div dangerouslySetInnerHTML={{ __html: previewHtml }} />
			)}
			name={name}
			attributes={attributes}
			setAttributes={setAttributes}
		/>
	);
}
