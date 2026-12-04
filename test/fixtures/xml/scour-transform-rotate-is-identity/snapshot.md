## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,52|48,49|52,53]" attr[54,61|63,70|62,63|70,71]" open[0,72|1,4] text[72,74] attr[80,89|91,115|90,91|115,116]" attr[117,123|125,128|124,125|128,129]" attr[130,132|134,135|133,134|135,136]" attr[137,139|141,142|140,141|142,143]" open[74,145|75,79|143,144]/ text[145,146] close[146,152|148,151] text[152,153] end=153
```

## parses: tree

```
Document[0,153]
  childNodes: Element[0,152] name="svg" name[1,4] content[72,146] startTag[0,72] endTag[146,152]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,53] name="version" value="1.1" name[40,47] value[49,52]
    attributes[2]: Attribute[54,71] name="viewBox" value="0 0 9 9" name[54,61] value[63,70]
    childNodes[0]: Text[72,74] value="\n "
    childNodes[1]: Element[74,145] name="line" selfClosing name[75,79] content[145,145] startTag[74,145]
      attributes[0]: Attribute[80,116] name="transform" value="rotate(-300) rotate(-60)" name[80,89] value[91,115]
      attributes[1]: Attribute[117,129] name="stroke" value="red" name[117,123] value[125,128]
      attributes[2]: Attribute[130,136] name="y1" value="9" name[130,132] value[134,135]
      attributes[3]: Attribute[137,143] name="x1" value="9" name[137,139] value[141,142]
    childNodes[2]: Text[145,146] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 9 9">
 <line transform="rotate(-300) rotate(-60)" stroke="red" y1="9" x1="9"/>
</svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 9 9">
 <line transform="rotate(-300) rotate(-60)" stroke="red" y1="9" x1="9"/>
</svg>
```

## prints {"xml":true,"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg viewBox="0 0 9 9" xmlns="http://www.w3.org/2000/svg"><path d="M9 9 0 0" stroke="red" transform="rotate(-300) rotate(-60)"/></svg>
```
