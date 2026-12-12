## tokenizes: tokens

```
comment[0,38|2,36|0,2]<? text[38,39] attr[45,50|52,78|51,52|78,79]" attr[80,91|93,121|92,93|121,122]" attr[123,128|130,132|129,130|132,133]" attr[134,140|142,144|141,142|144,145]" attr[148,155|157,175|156,157|175,176]" attr[177,186|188,196|187,188|196,197]" open[39,198|40,43] text[198,200] attr[203,205|207,217|206,207|217,218]" open[200,219|201,202] text[219,222] attr[228,229|231,398|230,231|398,399]" open[222,401|223,227|399,400]/ text[401,403] close[403,407|405,406] text[407,408] close[408,414|410,413] text[414,415] end=415
```

## parses: tree

```
Document[0,415]
  childNodes[0]: ProcessingInstruction[0,38] name="xml" value="version=\"1.0\" encoding=\"utf-8\""
  childNodes[1]: Element[39,414] name="svg" name[40,43] content[198,408] startTag[39,198] endTag[408,414]
    attributes[0]: Attribute[45,79] name="xmlns" value="http://www.w3.org/2000/svg" name[45,50] value[52,78]
    attributes[1]: Attribute[80,122] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[80,91] value[93,121]
    attributes[2]: Attribute[123,133] name="width" value="48" name[123,128] value[130,132]
    attributes[3]: Attribute[134,145] name="height" value="48" name[134,140] value[142,144]
    attributes[4]: Attribute[148,176] name="viewBox" value="0.1 -0.333 125 125" name[148,155] value[157,175]
    attributes[5]: Attribute[177,197] name="xml:space" value="preserve" name[177,186] value[188,196]
    childNodes[0]: Text[198,200] value="\n\t"
    childNodes[1]: Element[200,407] name="g" name[201,202] content[219,403] startTag[200,219] endTag[403,407]
      attributes: Attribute[203,218] name="id" value="Layer_1_2_" name[203,205] value[207,217]
      childNodes[0]: Text[219,222] value="\n\t\t"
      childNodes[1]: Element[222,401] name="path" selfClosing name[223,227] content[401,401] startTag[222,401]
        attributes: Attribute[228,399] name="d" value="M24.599,16.542v27.584l-4.994-1.033L0,60.671l52.687,63.612l51.361-40.729l20.844-18.664c0,0-23.527-4.871-27.404-5.673    c0-4.4,0-47.951,0-47.951L43.071,0L24.599,16.542z" name[228,229] value[231,398]
      childNodes[2]: Text[401,403] value="\n\t"
    childNodes[2]: Text[407,408] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="utf-8"?><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
  width="48" height="48" viewBox="0.1 -0.333 125 125" xml:space="preserve"
>
	<g id="Layer_1_2_">
		<path
  d="M24.599,16.542v27.584l-4.994-1.033L0,60.671l52.687,63.612l51.361-40.729l20.844-18.664c0,0-23.527-4.871-27.404-5.673
			c0-4.4,0-47.951,0-47.951L43.071,0L24.599,16.542z"
/>
	</g>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="48" height="48" viewBox="0.1 -0.333 125 125" xml:space="preserve">
	<g id="Layer_1_2_">
		<path d="M24.599,16.542v27.584l-4.994-1.033L0,60.671l52.687,63.612l51.361-40.729l20.844-18.664c0,0-23.527-4.871-27.404-5.673    c0-4.4,0-47.951,0-47.951L43.071,0L24.599,16.542z"/>
	</g>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg height="48" viewBox=".1 -.333 125 125" width="48" xml:space="preserve" xmlns="http://www.w3.org/2000/svg"><g id="Layer_1_2_"><path d="M24.599 16.542v27.584l-4.994-1.033L0 60.671l52.687 63.612 51.361-40.729 20.844-18.664s-23.527-4.871-27.404-5.673c0-4.4 0-47.951 0-47.951L43.071 0 24.599 16.542z"/></g></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="48" height="48" viewBox="0.1 -0.333 125 125" xml:space="preserve">
	<g id="Layer_1_2_">
		<path d="M24.599,16.542v27.584l-4.994-1.033L0,60.671l52.687,63.612l51.361-40.729l20.844-18.664c0,0-23.527-4.871-27.404-5.673    c0-4.4,0-47.951,0-47.951L43.071,0L24.599,16.542z"/>
	</g>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="utf-8"?>
<svg  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="48" height="48"
	 viewBox="0.1 -0.333 125 125" xml:space="preserve">
	<g id="Layer_1_2_">
		<path d="M24.599,16.542v27.584l-4.994-1.033L0,60.671l52.687,63.612l51.361-40.729l20.844-18.664c0,0-23.527-4.871-27.404-5.673
			c0-4.4,0-47.951,0-47.951L43.071,0L24.599,16.542z"/>
	</g>
</svg>

```
