## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,97|99,104|98,99|104,105]' open[55,106|56,59] text[106,107] attr[123,125|127,144|126,127|144,145]" open[107,146|108,122] text[146,149] attr[155,161|163,166|162,163|166,167]" attr[168,178|180,184|179,180|184,185]" open[149,188|150,154|186,187]/ text[188,189] close[189,206|191,205] text[206,207] close[207,213|209,212] text[213,214] end=214
```

## parses: tree

```
Document[0,214]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,213] name="svg" name[56,59] content[106,207] startTag[55,106] endTag[207,213]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,105] name="id" value="fooey" name[95,97] value[99,104]
    childNodes[0]: Text[106,107] value="\n"
    childNodes[1]: Element[107,206] name="linearGradient" name[108,122] content[146,189] startTag[107,146] endTag[189,206]
      attributes: Attribute[123,145] name="id" value="Polka_Dot_Pattern" name[123,125] value[127,144]
      childNodes[0]: Text[146,149] value="\n  "
      childNodes[1]: Element[149,188] name="stop" selfClosing name[150,154] content[188,188] startTag[149,188]
        attributes[0]: Attribute[155,167] name="offset" value="0.5" name[155,161] value[163,166]
        attributes[1]: Attribute[168,185] name="stop-color" value="blue" name[168,178] value[180,184]
      childNodes[2]: Text[188,189] value="\n"
    childNodes[2]: Text[206,207] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg" id='fooey'>
<linearGradient id="Polka_Dot_Pattern">
  <stop offset="0.5" stop-color="blue"/>
</linearGradient>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" id="fooey">
<linearGradient id="Polka_Dot_Pattern">
  <stop offset="0.5" stop-color="blue"/>
</linearGradient>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg id="fooey" xmlns="http://www.w3.org/2000/svg"/>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" id="fooey">
<linearGradient id="Polka_Dot_Pattern">
  <stop offset="0.5" stop-color="blue"/>
</linearGradient>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" id='fooey'>
<linearGradient id="Polka_Dot_Pattern">
  <stop offset="0.5" stop-color="blue" />
</linearGradient>
</svg>

```
