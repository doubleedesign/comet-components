<?php
function comet_get_attribute_keys_from_json_doc(string $componentName): array {
    $docFile = __DIR__ . "/../../packages/core/src/components/{$componentName}/__docs__/{$componentName}.json";
	dump(realpath($docFile));
    if (!file_exists($docFile)) {
        throw new Exception("Documentation file not found for component: {$componentName}");
    }

    $doc = file_get_contents($docFile);
    $parsedDoc = json_decode($doc, true);

    return array_keys($parsedDoc['attributes'] ?? []);
}
