import { BlockEditorProvider, BlockCanvas, BlockInspector, store } from '@wordpress/block-editor';
import { useDispatch, useSelect } from '@wordpress/data';
import { useEffect } from '@wordpress/element';
import '@doubleedesign/comet-gutenberg-controls/style.css';
import { CometBlocksProvider, useCometBlock } from './src/controllers/CometBlocksContext';

export function App() {
	return (
		<CometBlocksProvider>
			<AppInner/>
		</CometBlocksProvider>
	);
}

function AppInner() {
	const block = useCometBlock('call-to-action');

	return (
		<BlockEditorProvider
			value={[block]}
			onInput={() => {}}
			onChange={() => {}}
			settings={{}}
		>
			<EditorContent />
		</BlockEditorProvider>
	);
}

function EditorContent() {
	const { selectBlock } = useDispatch('core/block-editor');

	// Get all blocks in the current instance of the editor (as set in the wrapping BlockEditorProvider)
	const blocks = useSelect((select) => {
		return select(store).getBlocks();
	}, []);

	useEffect(() => {
		// Select the first block after mount
		selectBlock(blocks?.[0]?.clientId);
	}, [blocks]);

	return (
		<div className="mock-block-editor">
			<div className="mock-block-editor__canvas">
				<BlockCanvas />
			</div>
			<div className="mock-block-editor__inspector">
				<BlockInspector />
			</div>
		</div>
	);
}
