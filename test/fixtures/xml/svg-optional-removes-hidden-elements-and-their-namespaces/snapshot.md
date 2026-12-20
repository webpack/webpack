## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,54|48,49|54,55]" attr[56,63|65,70|64,65|70,71]" open[0,72|1,4] text[72,74] attr[77,84|86,90|85,86|90,91]" attr[92,98|100,101|99,100|101,102]" open[74,103|75,76] open[103,112|104,110|110,111]/ close[112,116|114,115] text[116,118] attr[124,129|131,132|130,131|132,133]" attr[134,140|142,143|141,142|143,144]" attr[145,151|153,154|152,153|154,155]" open[118,157|119,123|155,156]/ text[157,158] close[158,164|160,163] text[164,165] end=165
```

## parses: tree

```
Document[0,165]
  childNodes: Element[0,164] name="svg" name[1,4] content[72,158] startTag[0,72] endTag[158,164]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,55] name="xmlns:x" value="urn:x" name[40,47] value[49,54]
    attributes[2]: Attribute[56,71] name="xmlns:y" value="urn:y" name[56,63] value[65,70]
    childNodes[0]: Text[72,74] value="\n\t"
    childNodes[1]: Element[74,116] name="g" name[75,76] content[103,112] startTag[74,103] endTag[112,116]
      attributes[0]: Attribute[77,91] name="display" value="none" name[77,84] value[86,90]
      attributes[1]: Attribute[92,102] name="x:note" value="1" name[92,98] value[100,101]
      childNodes: Element[103,112] name="x:data" selfClosing name[104,110] content[112,112] startTag[103,112]
    childNodes[2]: Text[116,118] value="\n\t"
    childNodes[3]: Element[118,157] name="rect" selfClosing name[119,123] content[157,157] startTag[118,157]
      attributes[0]: Attribute[124,133] name="width" value="1" name[124,129] value[131,132]
      attributes[1]: Attribute[134,144] name="height" value="1" name[134,140] value[142,143]
      attributes[2]: Attribute[145,155] name="y:note" value="2" name[145,151] value[153,154]
    childNodes[4]: Text[157,158] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:x="urn:x" xmlns:y="urn:y">
	<g display="none" x:note="1"><x:data/></g>
	<rect width="1" height="1" y:note="2"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeHiddenSvgElements":true,"removeUnusedSvgNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:y="urn:y"><rect width="1" height="1" y:note="2"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:x="urn:x" xmlns:y="urn:y">
	<g display="none" x:note="1"><x:data/></g>
	<rect width="1" height="1" y:note="2"/>
</svg>

```
