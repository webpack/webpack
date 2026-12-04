## tokenizes: tokens

```
comment[0,60|2,58|0,2]<? text[60,61] attr[66,71|73,99|72,73|99,100]" open[61,101|62,65] text[101,103] open[103,109|104,108] text[109,124] close[124,131|126,130] text[131,132] close[132,138|134,137] text[138,139] end=139
```

## parses: tree

```
Document[0,139]
  childNodes[0]: ProcessingInstruction[0,60] name="xml" value="version=\"1.0\" encoding=\"ISO-8859-15\" standalone=\"no\""
  childNodes[1]: Element[61,138] name="svg" name[62,65] content[101,132] startTag[61,101] endTag[132,138]
    attributes: Attribute[66,100] name="xmlns" value="http://www.w3.org/2000/svg" name[66,71] value[73,99]
    childNodes[0]: Text[101,103] value="\n "
    childNodes[1]: Element[103,131] name="desc" name[104,108] content[109,124] startTag[103,109] endTag[124,131]
      childNodes: Text[109,124] value="áèîäöüß€ŠšŽžŒœŸ"
    childNodes[2]: Text[131,132] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<?xml version="1.0" encoding="ISO-8859-15" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
 <desc>áèîäöüß€ŠšŽžŒœŸ</desc>
</svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<?xml version="1.0" encoding="ISO-8859-15" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
 <desc>áèîäöüß€ŠšŽžŒœŸ</desc>
</svg>
```

## prints {"xml":true,"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<?xml version="1.0" encoding="ISO-8859-15" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg"><desc>áèîäöüß€ŠšŽžŒœŸ</desc></svg>
```
