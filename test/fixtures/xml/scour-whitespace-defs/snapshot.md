## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,98] attr[104,106|108,123|107,108|123,124]" open[98,125|99,103] text[125,128] close[128,135|130,134] text[135,138] attr[144,146|148,158|147,148|158,159]" open[138,161|139,143|159,160]/ text[161,162] close[162,168|164,167] text[168,169] end=169
```

## parses: tree

```
Document[0,169]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,168] name="svg" name[56,59] content[95,162] startTag[55,95] endTag[162,168]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,98] value="\n  "
    childNodes[1]: Element[98,135] name="defs" name[99,103] content[125,128] startTag[98,125] endTag[128,135]
      attributes: Attribute[104,124] name="id" value="defs_whitespace" name[104,106] value[108,123]
      childNodes: Text[125,128] value="\n  "
    childNodes[2]: Text[135,138] value="\n  "
    childNodes[3]: Element[138,161] name="defs" selfClosing name[139,143] content[161,161] startTag[138,161]
      attributes: Attribute[144,159] name="id" value="defs_empty" name[144,146] value[148,158]
    childNodes[4]: Text[161,162] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
  <defs id="defs_whitespace">
  </defs>
  <defs id="defs_empty"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <defs id="defs_whitespace">
  </defs>
  <defs id="defs_empty"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs id="defs_whitespace"/><defs id="defs_empty"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <defs id="defs_whitespace">
  </defs>
  <defs id="defs_empty"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
  <defs id="defs_whitespace">
  </defs>
  <defs id="defs_empty"/>
</svg>

```
