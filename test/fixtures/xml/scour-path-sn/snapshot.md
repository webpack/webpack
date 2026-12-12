## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,102|104,117|103,104|117,118]" open[55,119|56,59] text[119,122] attr[128,129|131,148|130,131|148,149]" open[122,151|123,127|149,150]/ text[151,152] close[152,158|154,157] text[158,159] end=159
```

## parses: tree

```
Document[0,159]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,158] name="svg" name[56,59] content[119,152] startTag[55,119] endTag[152,158]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,118] name="viewBox" value="0 0 1781 1142" name[95,102] value[104,117]
    childNodes[0]: Text[119,122] value="\n  "
    childNodes[1]: Element[122,151] name="path" selfClosing name[123,127] content[151,151] startTag[122,151]
      attributes: Attribute[128,149] name="d" value="m 0,0 l 2.e-4,0 z" name[128,129] value[131,148]
    childNodes[2]: Text[151,152] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1781 1142">
  <path d="m 0,0 l 2.e-4,0 z"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1781 1142">
  <path d="m 0,0 l 2.e-4,0 z"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg viewBox="0 0 1781 1142" xmlns="http://www.w3.org/2000/svg"><path d="m 0,0 l 2.e-4,0 z"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1781 1142">
  <path d="m 0,0 l 2.e-4,0 z"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1781 1142">
  <path d="m 0,0 l 2.e-4,0 z"/>
</svg>

```
