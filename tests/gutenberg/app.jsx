import { BlockEditorProvider, BlockCanvas, BlockInspector, store } from '@wordpress/block-editor';
import { useDispatch, useSelect } from '@wordpress/data';
import { useEffect, useState } from '@wordpress/element';
import { CometBlocksProvider, useCometBlock } from './src/controllers/CometBlocksContext';
import { NavBar } from './src/components/NavBar';
import '@doubleedesign/comet-gutenberg-controls/style.css';
import 'dashicons/dashicons.css';
import { useLocation } from 'react-router';

export function App() {
	const location = useLocation();

	return (
		<CometBlocksProvider>
			<NavBar/>
			{(location.pathname === '/' || location.pathname === '') ? null : <AppInner/>}
		</CometBlocksProvider>
	);
}

function AppInner() {
	const location = useLocation();
	const blockName = location.pathname.replace('/', '') || '';
	const block = useCometBlock(blockName);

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
