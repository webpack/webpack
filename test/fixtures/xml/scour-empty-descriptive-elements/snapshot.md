## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,43] open[43,50|44,49] close[50,58|52,57] text[58,61] open[61,67|62,66] close[67,74|69,73] text[74,77] open[77,87|78,86] close[87,98|89,97] text[98,99] close[99,105|101,104] text[105,106] end=106
```

## parses: tree

```
Document[0,106]
  childNodes: Element[0,105] name="svg" name[1,4] content[40,99] startTag[0,40] endTag[99,105]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,43] value="\n  "
    childNodes[1]: Element[43,58] name="title" name[44,49] content[50,50] startTag[43,50] endTag[50,58]
    childNodes[2]: Text[58,61] value="\n  "
    childNodes[3]: Element[61,74] name="desc" name[62,66] content[67,67] startTag[61,67] endTag[67,74]
    childNodes[4]: Text[74,77] value="\n  "
    childNodes[5]: Element[77,98] name="metadata" name[78,86] content[87,87] startTag[77,87] endTag[87,98]
    childNodes[6]: Text[98,99] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <title></title>
  <desc></desc>
  <metadata></metadata>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <title/>
  <desc/>
  <metadata/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><title/><desc/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <title/>
  <desc/>
  <metadata/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <title></title>
  <desc></desc>
  <metadata></metadata>
</svg>

```
