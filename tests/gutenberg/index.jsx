import './setup.js';
import 'dashicons/dashicons.css';
import '@comet-core/dist/dist.css';
import '@wordpress/block-editor/build-style/style.css';
import '@wordpress/components/build-style/style.css';
import { createRoot } from '@wordpress/element';
import { App } from './app.jsx';
import './app.css';
import { createBrowserRouter, RouterProvider } from 'react-router';

function Root() {
	return <App />;
}

const router = createBrowserRouter([
	{ path: '*', Component: Root },
]);

createRoot(document.getElementById('root')).render(
	<RouterProvider router={router} />,
);
