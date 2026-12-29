import { createContext, useContext, useEffect, useMemo, useState } from '@wordpress/element';
import { type ReactNode } from 'react';
import { registerBlocks } from '../fixtures.tsx';
import type { BlockType } from '@wordpress/blocks/src/types.ts';
import { createBlock } from '@wordpress/blocks';

type CometBlocksContextType = {
	blocks: BlockType[];
};

const CometBlocksContext = createContext<CometBlocksContextType>(undefined);

interface CometBlocksProviderProps {
	children: ReactNode;
}

export function CometBlocksProvider({ children }: CometBlocksProviderProps) {
	const blocks = registerBlocks();

	return (
		<CometBlocksContext.Provider value={{ blocks }}>
			{children}
		</CometBlocksContext.Provider>
	);
}

export function useCometBlocks() {
	const context = useContext(CometBlocksContext);

	if (context === undefined) {
		throw new Error('useCometBlocks must be used within a CometBlocksProvider');
	}

	return context.blocks;
}

export function useCometBlock(blockName: string) {
	const context = useContext(CometBlocksContext);

	if (context === undefined) {
		throw new Error('useMockBlock must be used within a CometBlocksProvider');
	}

	// Get the block.json definition
	const blockDef = useMemo(() => {
		return context.blocks.find((b) => b.name === `comet/${blockName}`);
	}, [context, blockName]);

	if(!blockDef) return null;

	// Create the block instance using its default attribute values
	return createBlock(blockDef.name, Object.entries(blockDef.attributes).reduce((acc, [key, attr]) => {
		if(attr.default !== undefined) {
			acc[key] = attr.default;
		}

		return acc;
	}, {}));
}
