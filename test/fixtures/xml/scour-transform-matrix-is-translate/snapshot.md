## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,52|48,49|52,53]" attr[54,61|63,70|62,63|70,71]" open[0,72|1,4] text[72,74] attr[80,86|88,105|87,88|105,106]" attr[107,109|111,112|110,111|112,113]" attr[114,116|118,119|117,118|119,120]" attr[121,130|132,151|131,132|151,152]" open[74,154|75,79|152,153]/ text[154,155] close[155,161|157,160] text[161,162] end=162
```

## parses: tree

```
Document[0,162]
  childNodes: Element[0,161] name="svg" name[1,4] content[72,155] startTag[0,72] endTag[155,161]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,53] name="version" value="1.1" name[40,47] value[49,52]
    attributes[2]: Attribute[54,71] name="viewBox" value="2 3 9 9" name[54,61] value[63,70]
    childNodes[0]: Text[72,74] value="\n "
    childNodes[1]: Element[74,154] name="line" selfClosing name[75,79] content[154,154] startTag[74,154]
      attributes[0]: Attribute[80,106] name="stroke" value="rgba(255,0,0,0.5)" name[80,86] value[88,105]
      attributes[1]: Attribute[107,113] name="y1" value="9" name[107,109] value[111,112]
      attributes[2]: Attribute[114,120] name="x1" value="9" name[114,116] value[118,119]
      attributes[3]: Attribute[121,152] name="transform" value="matrix(1 0 0 1 2 3)" name[121,130] value[132,151]
    childNodes[2]: Text[154,155] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="2 3 9 9">
 <line stroke="rgba(255,0,0,0.5)" y1="9" x1="9" transform="matrix(1 0 0 1 2 3)"/>
</svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="2 3 9 9">
 <line stroke="rgba(255,0,0,0.5)" y1="9" x1="9" transform="matrix(1 0 0 1 2 3)"/>
</svg>
```

## prints {"xml":true,"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg viewBox="2 3 9 9" xmlns="http://www.w3.org/2000/svg"><path d="M9 9 0 0" stroke="rgba(255,0,0,0.5)" transform="translate(2 3)"/></svg>
```
