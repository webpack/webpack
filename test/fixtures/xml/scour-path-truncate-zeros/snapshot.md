## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,102|104,107|103,104|107,108]" open[55,109|56,59] text[109,112] attr[118,119|121,140|120,121|140,141]" attr[142,146|148,151|147,148|151,152]" open[112,155|113,117|153,154]/ text[155,156] close[156,162|158,161] text[162,163] end=163
```

## parses: tree

```
Document[0,163]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,162] name="svg" name[56,59] content[109,156] startTag[55,109] endTag[156,162]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,108] name="version" value="1.1" name[95,102] value[104,107]
    childNodes[0]: Text[109,112] value="\n  "
    childNodes[1]: Element[112,155] name="path" selfClosing name[113,117] content[155,155] startTag[112,155]
      attributes[0]: Attribute[118,141] name="d" value="M300.0000, -100.1 z" name[118,119] value[121,140]
      attributes[1]: Attribute[142,152] name="fill" value="red" name[142,146] value[148,151]
    childNodes[2]: Text[155,156] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg" version="1.1">
  <path d="M300.0000, -100.1 z" fill="red"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1">
  <path d="M300.0000, -100.1 z" fill="red"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M300-100.1" fill="red"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1">
  <path d="M300.0000, -100.1 z" fill="red"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" version="1.1">
  <path d="M300.0000, -100.1 z" fill="red" />
</svg>

```
