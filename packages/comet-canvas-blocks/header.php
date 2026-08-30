<?php
if (!class_exists('Doubleedesign\Comet\Core\Config')) {
    wp_die('Cannot load the page because a required plugin is not active, or is missing dependencies.');
}

use Doubleedesign\Comet\Core\{Config, Group, Menu, PreprocessedHTML, SiteHeader};
use Doubleedesign\CometCanvas\NavMenus;

$globalBackground = Config::getInstance()->get('global_background')->value;
?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo('charset'); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<link rel="profile" href="https://gmpg.org/xfn/11">
	<script type="text/javascript">
		// Ensure body is made visible after a short delay to avoid flash of unstyled content (inline style sets it to 0 initially)
		// and to avoid showing content before animations kick in (if they are present)
		// This is done here in case anything goes wrong with other JS files
		// - so the content will always become visible even if animation JS breaks for example
		document.addEventListener('DOMContentLoaded', function () {
			setTimeout(function () {
				document.body.style.opacity = "1";
			}, 100);
		});
	</script>
	<?php wp_head(); ?>
</head>

<?php // Opacity 0 on initial load so we don't get a flash of content before the animations, if present?>
<body <?php body_class('frontend'); ?>
		data-global-background="<?php echo $globalBackground; ?>"
		style="opacity:0; container-type: inline-size; container-name: body; --global-background: <?php echo $globalBackground; ?>;"
>
<?php wp_body_open(); ?>

<?php
$header_attributes = Config::getInstance()->get_component_defaults('site-header') ?? [];
$menu_attributes = Config::getInstance()->get_component_defaults('menu') ?? [];

$logoId = get_option('options_logo');
$logoUrl = wp_get_attachment_image_url($logoId, 'full');

$menuItems = NavMenus::get_simplified_nav_menu_items_by_location('primary');
$menuComponent = new Menu($menu_attributes, $menuItems);

$showContactDetails = apply_filters('comet_canvas_show_contact_details_in_header', false);
$showContactDetailsInOverlay = apply_filters('comet_canvas_show_contact_details_in_header_menu_overlay', false);
$overlayMode = isset($header_attributes['responsiveStyle']) && $header_attributes['responsiveStyle'] === 'overlay';
$offCanvasMode = isset($header_attributes['responsiveStyle']) && $header_attributes['responsiveStyle'] === 'off-canvas';
$basicMode = !$overlayMode && !$offCanvasMode;

$showSocials = apply_filters('comet_canvas_show_social_links_in_header', false);
$showSocialsInOverlay = apply_filters('comet_canvas_show_social_links_in_header_menu_overlay', false);

ob_start();
get_template_part('template-parts/contact-details');
$contactBlockHtml = ob_get_clean();
$contactBlock = new PreprocessedHTML([], $contactBlockHtml);
$contactBlock = new Group(['shortName' => 'contact'], [$contactBlock]);

ob_start();
get_template_part('template-parts/social-links', null, ['context' => 'site-header__top']);
$socials = new PreprocessedHTML([], ob_get_clean());

$headerComponent = new SiteHeader(
    ['logoUrl' => $logoUrl, ...$header_attributes],
    [
        'menuComponent'  => $menuComponent,
        'alwaysShow'     => [
            ...($showContactDetails ? [$contactBlock] : []),
            ...($showSocials ? [$socials] : [])
        ],
        'showInOverlays' => [
            ...($showContactDetailsInOverlay ? [$contactBlock] : []),
            ...($showSocialsInOverlay ? [$socials] : []),
        ],
    ]
);

$headerComponent->render();
?>

<!--<a class="skip-link screen-reader-text" href="#primary">-->
<?php // esc_html_e('Skip to content', 'comet');?><!--</a>-->
<main class="site-content">
