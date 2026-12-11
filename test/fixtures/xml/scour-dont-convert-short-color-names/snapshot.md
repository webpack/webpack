## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,97] attr[103,107|109,112|108,109|112,113]" attr[114,119|121,124|120,121|124,125]" attr[126,132|134,137|133,134|137,138]" open[97,141|98,102|139,140]/ text[141,142] close[142,148|144,147] text[148,149] end=149
```

## parses: tree

```
Document[0,149]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,148] name="svg" name[56,59] content[95,142] startTag[55,95] endTag[142,148]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,97] value="\n\t"
    childNodes[1]: Element[97,141] name="rect" selfClosing name[98,102] content[141,141] startTag[97,141]
      attributes[0]: Attribute[103,113] name="fill" value="red" name[103,107] value[109,112]
      attributes[1]: Attribute[114,125] name="width" value="100" name[114,119] value[121,124]
      attributes[2]: Attribute[126,138] name="height" value="100" name[126,132] value[134,137]
    childNodes[2]: Text[141,142] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
	<rect fill="red" width="100" height="100"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<rect fill="red" width="100" height="100"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0h100v100H0" fill="red"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<rect fill="red" width="100" height="100"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
	<rect fill="red" width="100" height="100" />
</svg>

```
