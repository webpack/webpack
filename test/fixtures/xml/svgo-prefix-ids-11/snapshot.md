## tokenizes: tokens

```
attr[5,10|12,15|11,12|15,16]" attr[17,23|25,28|24,25|28,29]" attr[30,35|37,63|36,37|63,64]" open[0,65|1,4] text[65,70] open[70,76|71,75] text[76,85] attr[101,103|105,109|104,105|109,110]" open[85,112|86,100|110,111]/ text[112,121] attr[137,139|141,147|140,141|147,148]" open[121,150|122,136|148,149]/ text[150,155] close[155,162|157,161] text[162,167] attr[173,178|180,217|179,180|217,218]" attr[219,220|222,224|221,222|224,225]" attr[226,227|229,231|228,229|231,232]" attr[233,238|240,243|239,240|243,244]" attr[245,251|253,256|252,253|256,257]" open[167,259|168,172|257,258]/ text[259,260] close[260,266|262,265] text[266,267] end=267
```

## parses: tree

```
Document[0,267]
  childNodes: Element[0,266] name="svg" name[1,4] content[65,260] startTag[0,65] endTag[260,266]
    attributes[0]: Attribute[5,16] name="width" value="120" name[5,10] value[12,15]
    attributes[1]: Attribute[17,29] name="height" value="120" name[17,23] value[25,28]
    attributes[2]: Attribute[30,64] name="xmlns" value="http://www.w3.org/2000/svg" name[30,35] value[37,63]
    childNodes[0]: Text[65,70] value="\n    "
    childNodes[1]: Element[70,162] name="defs" name[71,75] content[76,155] startTag[70,76] endTag[155,162]
      childNodes[0]: Text[76,85] value="\n        "
      childNodes[1]: Element[85,112] name="linearGradient" selfClosing name[86,100] content[112,112] startTag[85,112]
        attributes: Attribute[101,110] name="id" value="fill" name[101,103] value[105,109]
      childNodes[2]: Text[112,121] value="\n        "
      childNodes[3]: Element[121,150] name="linearGradient" selfClosing name[122,136] content[150,150] startTag[121,150]
        attributes: Attribute[137,148] name="id" value="stroke" name[137,139] value[141,147]
      childNodes[4]: Text[150,155] value="\n    "
    childNodes[2]: Text[162,167] value="\n    "
    childNodes[3]: Element[167,259] name="rect" selfClosing name[168,172] content[259,259] startTag[167,259]
      attributes[0]: Attribute[173,218] name="style" value="fill:url(#fill); stroke: url(#stroke)" name[173,178] value[180,217]
      attributes[1]: Attribute[219,225] name="x" value="10" name[219,220] value[222,224]
      attributes[2]: Attribute[226,232] name="y" value="10" name[226,227] value[229,231]
      attributes[3]: Attribute[233,244] name="width" value="100" name[233,238] value[240,243]
      attributes[4]: Attribute[245,257] name="height" value="100" name[245,251] value[253,256]
    childNodes[4]: Text[259,260] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg width="120" height="120" xmlns="http://www.w3.org/2000/svg">
    <defs>
        <linearGradient id="fill"/>
        <linearGradient id="stroke"/>
    </defs>
    <rect style="fill:url(#fill); stroke: url(#stroke)" x="10" y="10" width="100" height="100"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="120" width="120" xmlns="http://www.w3.org/2000/svg"><linearGradient id="fill"/><linearGradient id="stroke"/><rect height="100" width="100" fill="url(#fill)" stroke="url(#stroke)" x="10" y="10"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
