## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,102|104,111|103,104|111,112]" open[55,113|56,59] text[113,116] attr[122,123|125,133|124,125|133,134]" open[116,137|117,121|135,136]/ text[137,138] close[138,144|140,143] text[144,145] end=145
```

## parses: tree

```
Document[0,145]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,144] name="svg" name[56,59] content[113,138] startTag[55,113] endTag[138,144]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,112] name="viewBox" value="5 0 3 3" name[95,102] value[104,111]
    childNodes[0]: Text[113,116] value="\n  "
    childNodes[1]: Element[116,137] name="path" selfClosing name[117,121] content[137,137] startTag[116,137]
      attributes: Attribute[122,134] name="d" value="M10000,0" name[122,123] value[125,133]
    childNodes[2]: Text[137,138] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg" viewBox="5 0 3 3">
  <path d="M10000,0"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="5 0 3 3">
  <path d="M10000,0"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg viewBox="5 0 3 3" xmlns="http://www.w3.org/2000/svg"><path d="M10000 0"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="5 0 3 3">
  <path d="M10000,0"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="5 0 3 3">
  <path d="M10000,0" />
</svg>

```
