## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,52|48,49|52,53]" attr[54,61|63,70|62,63|70,71]" open[0,72|1,4] text[72,74] attr[80,86|88,105|87,88|105,106]" attr[107,109|111,112|110,111|112,113]" attr[114,116|118,119|117,118|119,120]" attr[121,130|132,140|131,132|140,141]" open[74,143|75,79|141,142]/ text[143,145] comment[145,218|149,215|145,149]<!-- text[218,219] close[219,225|221,224] text[225,226] end=226
```

## parses: tree

```
Document[0,226]
  childNodes: Element[0,225] name="svg" name[1,4] content[72,219] startTag[0,72] endTag[219,225]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,53] name="version" value="1.1" name[40,47] value[49,52]
    attributes[2]: Attribute[54,71] name="viewBox" value="0 0 9 9" name[54,61] value[63,70]
    childNodes[0]: Text[72,74] value="\n "
    childNodes[1]: Element[74,143] name="line" selfClosing name[75,79] content[143,143] startTag[74,143]
      attributes[0]: Attribute[80,106] name="stroke" value="rgba(255,0,0,0.5)" name[80,86] value[88,105]
      attributes[1]: Attribute[107,113] name="y1" value="9" name[107,109] value[111,112]
      attributes[2]: Attribute[114,120] name="x1" value="9" name[114,116] value[118,119]
      attributes[3]: Attribute[121,141] name="transform" value="skewY(0)" name[121,130] value[132,140]
    childNodes[2]: Text[143,145] value="\n "
    childNodes[3]: Comment[145,218] value="  skewY(0) is the identity transform, which can safely be removed "
    childNodes[4]: Text[218,219] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 9 9">
 <line stroke="rgba(255,0,0,0.5)" y1="9" x1="9" transform="skewY(0)"/>
 <!--  skewY(0) is the identity transform, which can safely be removed -->
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 9 9">
 <line stroke="rgba(255,0,0,0.5)" y1="9" x1="9" transform="skewY(0)"/>
 
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg viewBox="0 0 9 9" xmlns="http://www.w3.org/2000/svg"><path d="M9 9 0 0" stroke="rgba(255,0,0,0.5)"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 9 9">
 <line stroke="rgba(255,0,0,0.5)" y1="9" x1="9" transform="skewY(0)"/>
 
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 9 9">
 <line stroke="rgba(255,0,0,0.5)" y1="9" x1="9" transform="skewY(0)"/>
 <!--  skewY(0) is the identity transform, which can safely be removed -->
</svg>

```
