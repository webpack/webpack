## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,102|104,111|103,104|111,112]" open[55,113|56,59] text[113,116] attr[122,128|130,134|129,130|134,135]" attr[136,148|150,154|149,150|154,155]" attr[156,160|162,166|161,162|166,167]" attr[168,169|171,187|170,171|187,188]" open[116,191|117,121|189,190]/ text[191,192] close[192,198|194,197] text[198,199] end=199
```

## parses: tree

```
Document[0,199]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,198] name="svg" name[56,59] content[113,192] startTag[55,113] endTag[192,198]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,112] name="viewBox" value="5 0 3 3" name[95,102] value[104,111]
    childNodes[0]: Text[113,116] value="\n  "
    childNodes[1]: Element[116,191] name="path" selfClosing name[117,121] content[191,191] startTag[116,191]
      attributes[0]: Attribute[122,135] name="stroke" value="blue" name[122,128] value[130,134]
      attributes[1]: Attribute[136,155] name="stroke-width" value="0.01" name[136,148] value[150,154]
      attributes[2]: Attribute[156,167] name="fill" value="none" name[156,160] value[162,166]
      attributes[3]: Attribute[168,188] name="d" value="M5.81,0 H5.91000" name[168,169] value[171,187]
    childNodes[2]: Text[191,192] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg" viewBox="5 0 3 3">
  <path stroke="blue" stroke-width="0.01" fill="none" d="M5.81,0 H5.91000"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="5 0 3 3">
  <path stroke="blue" stroke-width="0.01" fill="none" d="M5.81,0 H5.91000"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg viewBox="5 0 3 3" xmlns="http://www.w3.org/2000/svg"><path d="M5.81 0h.1" fill="none" stroke="blue" stroke-width=".01"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="5 0 3 3">
  <path stroke="blue" stroke-width="0.01" fill="none" d="M5.81,0 H5.91000"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="5 0 3 3">
  <path stroke="blue" stroke-width="0.01" fill="none" d="M5.81,0 H5.91000" />
</svg>

```
