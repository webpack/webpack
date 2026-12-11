## tokenizes: tokens

```
comment[0,38|2,36|0,2]<? text[38,39] attr[44,49|51,77|50,51|77,78]" attr[79,84|86,93|85,86|93,94]" attr[95,101|103,110|102,103|110,111]" open[39,112|40,43] text[112,113] close[113,119|115,118] text[119,120] end=120
```

## parses: tree

```
Document[0,120]
  childNodes[0]: ProcessingInstruction[0,38] name="xml" value="version=\"1.0\" encoding=\"UTF-8\""
  childNodes[1]: Element[39,119] name="svg" name[40,43] content[112,113] startTag[39,112] endTag[113,119]
    attributes[0]: Attribute[44,78] name="xmlns" value="http://www.w3.org/2000/svg" name[44,49] value[51,77]
    attributes[1]: Attribute[79,94] name="width" value="123.456" name[79,84] value[86,93]
    attributes[2]: Attribute[95,111] name="height" value="654.321" name[95,101] value[103,110]
    childNodes: Text[112,113] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" width="123.456" height="654.321">
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="123.456" height="654.321">
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg height="654.321" width="123.456" xmlns="http://www.w3.org/2000/svg"/>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="123.456" height="654.321">
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="123.456" height="654.321">
</svg>

```
