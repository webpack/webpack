## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,52|48,49|52,53]" attr[54,61|63,72|62,63|72,73]" open[0,74|1,4] text[74,76] attr[82,88|90,107|89,90|107,108]" attr[109,111|113,114|112,113|114,115]" attr[116,118|120,121|119,120|121,122]" attr[123,132|134,153|133,134|153,154]" open[76,156|77,81|154,155]/ text[156,157] close[157,163|159,162] text[163,164] end=164
```

## parses: tree

```
Document[0,164]
  childNodes: Element[0,163] name="svg" name[1,4] content[74,157] startTag[0,74] endTag[157,163]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,53] name="version" value="1.1" name[40,47] value[49,52]
    attributes[2]: Attribute[54,73] name="viewBox" value="0 0 18 27" name[54,61] value[63,72]
    childNodes[0]: Text[74,76] value="\n "
    childNodes[1]: Element[76,156] name="line" selfClosing name[77,81] content[156,156] startTag[76,156]
      attributes[0]: Attribute[82,108] name="stroke" value="rgba(255,0,0,0.5)" name[82,88] value[90,107]
      attributes[1]: Attribute[109,115] name="y1" value="9" name[109,111] value[113,114]
      attributes[2]: Attribute[116,122] name="x1" value="9" name[116,118] value[120,121]
      attributes[3]: Attribute[123,154] name="transform" value="matrix(2 0 0 3 0 0)" name[123,132] value[134,153]
    childNodes[2]: Text[156,157] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 18 27">
 <line stroke="rgba(255,0,0,0.5)" y1="9" x1="9" transform="matrix(2 0 0 3 0 0)"/>
</svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 18 27">
 <line stroke="rgba(255,0,0,0.5)" y1="9" x1="9" transform="matrix(2 0 0 3 0 0)"/>
</svg>
```

## prints {"xml":true,"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg viewBox="0 0 18 27" xmlns="http://www.w3.org/2000/svg"><path d="M9 9 0 0" stroke="rgba(255,0,0,0.5)" transform="scale(2 3)"/></svg>
```
