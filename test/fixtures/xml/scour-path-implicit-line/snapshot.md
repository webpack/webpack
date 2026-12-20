## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,97] attr[103,109|111,115|110,111|115,116]" attr[117,118|120,170|119,120|170,171]" attr[172,176|178,182|177,178|182,183]" open[97,185|98,102|183,184]/ text[185,186] close[186,192|188,191] text[192,193] end=193
```

## parses: tree

```
Document[0,193]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,192] name="svg" name[56,59] content[95,186] startTag[55,95] endTag[186,192]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,97] value="\n "
    childNodes[1]: Element[97,185] name="path" selfClosing name[98,102] content[185,185] startTag[97,185]
      attributes[0]: Attribute[103,116] name="stroke" value="#000" name[103,109] value[111,115]
      attributes[1]: Attribute[117,171] name="d" value="M100,100,100,200 M300,100,100,100 M300,200,300,100" name[117,118] value[120,170]
      attributes[2]: Attribute[172,183] name="fill" value="none" name[172,176] value[178,182]
    childNodes[2]: Text[185,186] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
 <path
  stroke="#000" d="M100,100,100,200 M300,100,100,100 M300,200,300,100"
  fill="none"
/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
 <path stroke="#000" d="M100,100,100,200 M300,100,100,100 M300,200,300,100" fill="none"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M100 100v100m200-100h-200m200 100v-100" fill="none" stroke="#000"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
 <path stroke="#000" d="M100,100,100,200 M300,100,100,100 M300,200,300,100" fill="none"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
 <path stroke="#000" d="M100,100,100,200 M300,100,100,100 M300,200,300,100" fill="none"/>
</svg>

```
