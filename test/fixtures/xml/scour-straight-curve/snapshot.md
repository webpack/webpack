## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,97] attr[103,107|109,113|108,109|113,114]" attr[115,116|118,149|117,118|149,150]" open[97,152|98,102|150,151]/ text[152,153] close[153,159|155,158] text[159,160] end=160
```

## parses: tree

```
Document[0,160]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,159] name="svg" name[56,59] content[95,153] startTag[55,95] endTag[153,159]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,97] value="\n\t"
    childNodes[1]: Element[97,152] name="path" selfClosing name[98,102] content[152,152] startTag[97,152]
      attributes[0]: Attribute[103,114] name="fill" value="blue" name[103,107] value[109,113]
      attributes[1]: Attribute[115,150] name="d" value="M10,10c10,10,30,30,40,40l40-40z" name[115,116] value[118,149]
    childNodes[2]: Text[152,153] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
	<path fill="blue" d="M10,10c10,10,30,30,40,40l40-40z"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path fill="blue" d="M10,10c10,10,30,30,40,40l40-40z"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M10 10c10 10 30 30 40 40l40-40" fill="blue"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path fill="blue" d="M10,10c10,10,30,30,40,40l40-40z"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
	<path fill="blue" d="M10,10c10,10,30,30,40,40l40-40z"/>
</svg>

```
