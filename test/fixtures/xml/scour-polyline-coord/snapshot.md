## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,97] attr[107,111|113,117|112,113|117,118]" attr[119,125|127,135|126,127|135,136]" open[97,139|98,106|137,138]/ text[139,140] close[140,146|142,145] text[146,147] end=147
```

## parses: tree

```
Document[0,147]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,146] name="svg" name[56,59] content[95,140] startTag[55,95] endTag[140,146]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,97] value="\n\t"
    childNodes[1]: Element[97,139] name="polyline" selfClosing name[98,106] content[139,139] startTag[97,139]
      attributes[0]: Attribute[107,118] name="fill" value="blue" name[107,111] value[113,117]
      attributes[1]: Attribute[119,136] name="points" value="10000,50" name[119,125] value[127,135]
    childNodes[2]: Text[139,140] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
	<polyline fill="blue" points="10000,50"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<polyline fill="blue" points="10000,50"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><polyline fill="blue" points="10000,50"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<polyline fill="blue" points="10000,50"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
	<polyline fill="blue" points="10000,50" />
</svg>

```
