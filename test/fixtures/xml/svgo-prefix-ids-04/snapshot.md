## tokenizes: tokens

```
attr[5,10|12,15|11,12|15,16]" attr[17,23|25,28|24,25|28,29]" attr[30,35|37,63|36,37|63,64]" open[0,65|1,4] text[65,70] open[70,77|71,76] text[77,215] close[215,223|217,222] text[223,228] attr[234,235|237,239|236,237|239,240]" attr[241,242|244,246|243,244|246,247]" attr[248,253|255,258|254,255|258,259]" attr[260,266|268,271|267,268|271,272]" open[228,274|229,233|272,273]/ text[274,279] attr[285,286|288,290|287,288|290,291]" attr[292,293|295,297|294,295|297,298]" attr[299,304|306,309|305,306|309,310]" attr[311,317|319,322|318,319|322,323]" open[279,325|280,284|323,324]/ text[325,326] close[326,332|328,331] text[332,333] end=333
```

## parses: tree

```
Document[0,333]
  childNodes: Element[0,332] name="svg" name[1,4] content[65,326] startTag[0,65] endTag[326,332]
    attributes[0]: Attribute[5,16] name="width" value="120" name[5,10] value[12,15]
    attributes[1]: Attribute[17,29] name="height" value="120" name[17,23] value[25,28]
    attributes[2]: Attribute[30,64] name="xmlns" value="http://www.w3.org/2000/svg" name[30,35] value[37,63]
    childNodes[0]: Text[65,70] value="\n    "
    childNodes[1]: Element[70,223] name="style" name[71,76] content[77,215] startTag[70,77] endTag[215,223]
      childNodes: Text[77,215] value="\n        rect {\n            cursor: pointer;\n            shape-rendering: crispEdges;\n            fill:url(\"#MyGradient\");\n        }\n\n    "
    childNodes[2]: Text[223,228] value="\n    "
    childNodes[3]: Element[228,274] name="rect" selfClosing name[229,233] content[274,274] startTag[228,274]
      attributes[0]: Attribute[234,240] name="x" value="10" name[234,235] value[237,239]
      attributes[1]: Attribute[241,247] name="y" value="10" name[241,242] value[244,246]
      attributes[2]: Attribute[248,259] name="width" value="100" name[248,253] value[255,258]
      attributes[3]: Attribute[260,272] name="height" value="100" name[260,266] value[268,271]
    childNodes[4]: Text[274,279] value="\n    "
    childNodes[5]: Element[279,325] name="rect" selfClosing name[280,284] content[325,325] startTag[279,325]
      attributes[0]: Attribute[285,291] name="x" value="10" name[285,286] value[288,290]
      attributes[1]: Attribute[292,298] name="y" value="10" name[292,293] value[295,297]
      attributes[2]: Attribute[299,310] name="width" value="100" name[299,304] value[306,309]
      attributes[3]: Attribute[311,323] name="height" value="100" name[311,317] value[319,322]
    childNodes[6]: Text[325,326] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg width="120" height="120" xmlns="http://www.w3.org/2000/svg">
    <style>
        rect {
            cursor: pointer;
            shape-rendering: crispEdges;
            fill:url("#MyGradient");
        }

    </style>
    <rect x="10" y="10" width="100" height="100"/>
    <rect x="10" y="10" width="100" height="100"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="120" width="120" xmlns="http://www.w3.org/2000/svg"><style>rect{cursor:pointer;shape-rendering:crispedges;fill:url(#MyGradient)}</style><rect height="100" width="100" x="10" y="10"/><rect height="100" width="100" x="10" y="10"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
