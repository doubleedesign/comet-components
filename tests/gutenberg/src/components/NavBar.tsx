import { useCometBlocks } from '../controllers/CometBlocksContext.tsx';
import Select from 'react-select';
import { useState, useEffect } from '@wordpress/element';
import { Icon } from '@wordpress/components';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router';

async function getIcon(icon: string): Promise<ReactNode> {
	if (!icon) return <></>;

	// If the icon is an inline SVG, return it
	if (icon.startsWith('<svg')) {
		return <span dangerouslySetInnerHTML={{ __html: icon }}/>;
	}

	// is this icon available in the WP icons package?
	const importedIcon = await import(`../../node_modules/@wordpress/icons/build-module/library/${icon}.js`).then(module => {
		return module.default;
	}).catch((e) => {
		//console.log(e);
		return null;
	});

	if (importedIcon) {
		return <Icon icon={importedIcon}/>;
	}

	// Otherwise, assume it's a dashicon
	return <span className={`dashicons dashicons-${icon}`}></span>;
}

const Item = ({ label, icon }) => {
	const [iconNode, setIconNode] = useState<ReactNode>(null);

	useEffect(() => {
		getIcon(icon).then((node) => {
			setIconNode(node);
		});
	}, [icon]);

	return (
		<div className="app-nav__item">
			<span className="app-nav__item__icon">{iconNode}</span>
			<span className="app-nav__item__label">{label}</span>
		</div>
	);
};

const CustomOption = ({ innerRef, label, innerProps, data }) => {
	return (
		<div ref={innerRef} className="app-nav__item app-nav__item--option" {...innerProps}>
			<Item label={label} icon={data.icon} />
		</div>
	);
};

const CustomValue = ({ children, ...props }) => {
	return (
		<div className="app-nav__item app-nav__item--value">
			<Item label={children} icon={props.data.icon} />
		</div>
	);
};

export function NavBar() {
	const blocks = useCometBlocks();
	let navigate = useNavigate();

	const options = blocks.map((block) => ({
		value: block.name.replace('comet/', ''),
		label: block.title,
		icon: block.icon.src
	}));

	const handleChange = (selectedOption) => {
		navigate('/' + selectedOption.value);
	};

	return (
		<nav className="app-nav">
			<Select
				id="block-selector"
				options={options}
				onChange={handleChange}
				components={{ Option: CustomOption, SingleValue: CustomValue }}
				isClearable={false}
				isSearchable={false}
				isDisabled={false}
				isLoading={false}
			/>
		</nav>
	);
}
