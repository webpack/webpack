## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,96] attr[112,114|116,133|115,116|133,134]" open[96,135|97,111] text[135,138] attr[144,150|152,155|151,152|155,156]" attr[157,167|169,173|168,169|173,174]" open[138,177|139,143|175,176]/ text[177,178] close[178,195|180,194] text[195,196] close[196,202|198,201] text[202,203] end=203
```

## parses: tree

```
Document[0,203]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,202] name="svg" name[56,59] content[95,196] startTag[55,95] endTag[196,202]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,96] value="\n"
    childNodes[1]: Element[96,195] name="radialGradient" name[97,111] content[135,178] startTag[96,135] endTag[178,195]
      attributes: Attribute[112,134] name="id" value="Polka_Dot_Pattern" name[112,114] value[116,133]
      childNodes[0]: Text[135,138] value="\n  "
      childNodes[1]: Element[138,177] name="stop" selfClosing name[139,143] content[177,177] startTag[138,177]
        attributes[0]: Attribute[144,156] name="offset" value="0.5" name[144,150] value[152,155]
        attributes[1]: Attribute[157,174] name="stop-color" value="blue" name[157,167] value[169,173]
      childNodes[2]: Text[177,178] value="\n"
    childNodes[2]: Text[195,196] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
<radialGradient id="Polka_Dot_Pattern">
  <stop offset="0.5" stop-color="blue"/>
</radialGradient>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<radialGradient id="Polka_Dot_Pattern">
  <stop offset="0.5" stop-color="blue"/>
</radialGradient>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"/>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<radialGradient id="Polka_Dot_Pattern">
  <stop offset="0.5" stop-color="blue"/>
</radialGradient>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
<radialGradient id="Polka_Dot_Pattern">
  <stop offset="0.5" stop-color="blue" />
</radialGradient>
</svg>

```
