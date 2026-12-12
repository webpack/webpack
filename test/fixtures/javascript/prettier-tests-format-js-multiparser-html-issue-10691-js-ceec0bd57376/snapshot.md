## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] name[24,42] ([42,43] name[45,61] =[62,63] string[64,77|65,76]=".my-gallery" )[78,79] {[80,81] return[83,89] comment[90,100|92,98|90,92]/* `[101,102] template[102,182] ${[182,184] name[184,200] }[200,201] template[201,221] `[221,222] ;[222,223] }[224,225] end=226
```

## parses: tree

```
Program[0,226] sourceType="module"
  body: ExportDefaultDeclaration[0,225]
    declaration: FunctionDeclaration[15,225]
      id: Identifier[24,42] name="include_photoswipe"
      params: AssignmentPattern[45,77]
        left: Identifier[45,61] name="gallery_selector"
        right: Literal[64,77] value=".my-gallery" raw="\".my-gallery\""
      body: BlockStatement[80,225]
        body: ReturnStatement[83,223]
          argument: TemplateLiteral[101,222]
            quasis[0]: TemplateElement[102,182] value={"raw":"\n\t\t<script>\n\t\t\twindow.addEventListener(\"load\", () =>\n\t\t\t\tinitPhotoSwipeFromDOM(\"","cooked":"\n\t\t<script>\n\t\t\twindow.addEventListener(\"load\", () =>\n\t\t\t\tinitPhotoSwipeFromDOM(\""}
            quasis[1]: TemplateElement[201,221] value={"raw":"\")\n\t\t\t);\n\t\t</script>","cooked":"\")\n\t\t\t);\n\t\t</script>"} tail
            expressions: Identifier[184,200] name="gallery_selector"
```

## prints {"mode":"beautify"}: code

```
export default function include_photoswipe(gallery_selector = ".my-gallery") {
  return `\n\t\t<script>\n\t\t\twindow.addEventListener("load", () =>\n\t\t\t\tinitPhotoSwipeFromDOM("${gallery_selector}")\n\t\t\t);\n\t\t<\/script>`;
}
```

## prints {"mode":"minify"}: code

```
export default function include_photoswipe(gallery_selector=".my-gallery"){return`\n\t\t<script>\n\t\t\twindow.addEventListener("load", () =>\n\t\t\t\tinitPhotoSwipeFromDOM("${gallery_selector}")\n\t\t\t);\n\t\t<\/script>`}
```

## prints {"mode":"copy"}: code

```
export default function include_photoswipe(
	gallery_selector = ".my-gallery"
) {
	return /* HTML */ `
		<script>
			window.addEventListener("load", () =>
				initPhotoSwipeFromDOM("${gallery_selector}")
			);
		</script>`;
}

```
