import { registerBlockType, type BlockConfiguration, getBlockTypes } from '@wordpress/blocks';
import { BlockEdit } from './components/BlockEdit';

/**
 * Dynamically fetch all block.json files from the @comet-plugin-blocks package
 * and register them with the current block editor instance.
 */
export function registerBlocks() {
	const blockJsons = import.meta.glob('@comet-plugin-blocks/blocks/**/block.json', { eager: true });

	Object.values(blockJsons).forEach((blockJson: BlockConfiguration) => {
		registerBlockType(blockJson, { edit: BlockEdit, save: () => null });
	});

	return getBlockTypes();
}
