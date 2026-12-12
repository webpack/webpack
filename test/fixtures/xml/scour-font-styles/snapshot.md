## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,98] attr[104,109|111,125|110,111|125,126]" attr[127,132|134,137|133,134|137,138]" attr[139,145|147,150|146,147|150,151]" open[98,154|99,103|152,153]/ text[154,155] close[155,161|157,160] text[161,162] end=162
```

## parses: tree

```
Document[0,162]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,161] name="svg" name[56,59] content[95,155] startTag[55,95] endTag[155,161]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,98] value="\n  "
    childNodes[1]: Element[98,154] name="rect" selfClosing name[99,103] content[154,154] startTag[98,154]
      attributes[0]: Attribute[104,126] name="style" value="font-size:20px" name[104,109] value[111,125]
      attributes[1]: Attribute[127,138] name="width" value="100" name[127,132] value[134,137]
      attributes[2]: Attribute[139,151] name="height" value="100" name[139,145] value[147,150]
    childNodes[2]: Text[154,155] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
  <rect style="font-size:20px" width="100" height="100"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <rect style="font-size:20px" width="100" height="100"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0h100v100H0" font-size="20"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <rect style="font-size:20px" width="100" height="100"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
  <rect style="font-size:20px" width="100" height="100" />
</svg>

```
