## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,67|69,72|68,69|72,73]" attr[74,81|83,94|82,83|94,95]" attr[96,101|103,129|102,103|129,130]" open[55,131|56,59] text[131,134] attr[140,141|143,174|142,143|174,175]" attr[176,180|182,186|181,182|186,187]" attr[188,194|196,200|195,196|200,201]" attr[202,214|216,217|215,216|217,218]" open[134,220|135,139|218,219]/ text[220,221] close[221,227|223,226] text[227,228] end=228
```

## parses: tree

```
Document[0,228]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,227] name="svg" name[56,59] content[131,221] startTag[55,131] endTag[221,227]
    attributes[0]: Attribute[60,73] name="version" value="1.1" name[60,67] value[69,72]
    attributes[1]: Attribute[74,95] name="viewBox" value="0 0 400 400" name[74,81] value[83,94]
    attributes[2]: Attribute[96,130] name="xmlns" value="http://www.w3.org/2000/svg" name[96,101] value[103,129]
    childNodes[0]: Text[131,134] value="\n  "
    childNodes[1]: Element[134,220] name="path" selfClosing name[135,139] content[220,220] startTag[134,220]
      attributes[0]: Attribute[140,175] name="d" value="m10,100q50-50,100,0,50,50,100,0" name[140,141] value[143,174]
      attributes[1]: Attribute[176,187] name="fill" value="none" name[176,180] value[182,186]
      attributes[2]: Attribute[188,201] name="stroke" value="blue" name[188,194] value[196,200]
      attributes[3]: Attribute[202,218] name="stroke-width" value="5" name[202,214] value[216,217]
    childNodes[2]: Text[220,221] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg version="1.1" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
  <path
  d="m10,100q50-50,100,0,50,50,100,0" fill="none" stroke="blue" stroke-width="5"
/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg version="1.1" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
  <path d="m10,100q50-50,100,0,50,50,100,0" fill="none" stroke="blue" stroke-width="5"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg"><path d="m10 100q50-50 100 0t100 0" fill="none" stroke="blue" stroke-width="5"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg version="1.1" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
  <path d="m10,100q50-50,100,0,50,50,100,0" fill="none" stroke="blue" stroke-width="5"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg version="1.1" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
  <path d="m10,100q50-50,100,0,50,50,100,0" fill="none" stroke="blue" stroke-width="5"/>
</svg>

```
