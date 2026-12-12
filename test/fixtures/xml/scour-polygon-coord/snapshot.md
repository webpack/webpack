## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,97] attr[106,110|112,116|111,112|116,117]" attr[118,124|126,134|125,126|134,135]" open[97,138|98,105|136,137]/ text[138,139] close[139,145|141,144] text[145,146] end=146
```

## parses: tree

```
Document[0,146]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,145] name="svg" name[56,59] content[95,139] startTag[55,95] endTag[139,145]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,97] value="\n\t"
    childNodes[1]: Element[97,138] name="polygon" selfClosing name[98,105] content[138,138] startTag[97,138]
      attributes[0]: Attribute[106,117] name="fill" value="blue" name[106,110] value[112,116]
      attributes[1]: Attribute[118,135] name="points" value="10000,50" name[118,124] value[126,134]
    childNodes[2]: Text[138,139] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
	<polygon fill="blue" points="10000,50"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<polygon fill="blue" points="10000,50"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><polygon fill="blue" points="10000,50"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<polygon fill="blue" points="10000,50"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
	<polygon fill="blue" points="10000,50" />
</svg>

```
