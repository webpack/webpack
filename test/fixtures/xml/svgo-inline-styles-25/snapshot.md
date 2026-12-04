## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,58|48,49|58,59]" open[0,60|1,4] text[60,63] open[63,70|64,69] text[70,158] close[158,166|160,165] text[166,169] attr[175,180|182,183|181,182|183,184]" attr[185,186|188,197|187,188|197,198]" attr[199,205|207,210|206,207|210,211]" open[169,213|170,174|211,212]/ text[213,216] attr[222,223|225,234|224,225|234,235]" open[216,237|217,221|235,236]/ text[237,240] attr[246,247|249,258|248,249|258,259]" attr[260,266|268,274|267,268|274,275]" open[240,277|241,245|275,276]/ text[277,280] attr[286,287|289,298|288,289|298,299]" open[280,301|281,285|299,300]/ text[301,302] close[302,308|304,307] text[308,309] end=309
```

## parses: tree

```
Document[0,309]
  childNodes: Element[0,308] name="svg" name[1,4] content[60,302] startTag[0,60] endTag[302,308]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,59] name="viewBox" value="0 0 50 50" name[40,47] value[49,58]
    childNodes[0]: Text[60,63] value="\n  "
    childNodes[1]: Element[63,166] name="style" name[64,69] content[70,158] startTag[63,70] endTag[158,166]
      childNodes: Text[70,158] value="\n    .a {\n      stroke: red;\n    }\n\n    [stroke] + path {\n      stroke: purple;\n    }\n  "
    childNodes[2]: Text[166,169] value="\n  "
    childNodes[3]: Element[169,213] name="path" selfClosing name[170,174] content[213,213] startTag[169,213]
      attributes[0]: Attribute[175,184] name="class" value="a" name[175,180] value[182,183]
      attributes[1]: Attribute[185,198] name="d" value="M10 10h20" name[185,186] value[188,197]
      attributes[2]: Attribute[199,211] name="stroke" value="red" name[199,205] value[207,210]
    childNodes[4]: Text[213,216] value="\n  "
    childNodes[5]: Element[216,237] name="path" selfClosing name[217,221] content[237,237] startTag[216,237]
      attributes: Attribute[222,235] name="d" value="M10 20h20" name[222,223] value[225,234]
    childNodes[6]: Text[237,240] value="\n  "
    childNodes[7]: Element[240,277] name="path" selfClosing name[241,245] content[277,277] startTag[240,277]
      attributes[0]: Attribute[246,259] name="d" value="M10 30h20" name[246,247] value[249,258]
      attributes[1]: Attribute[260,275] name="stroke" value="yellow" name[260,266] value[268,274]
    childNodes[8]: Text[277,280] value="\n  "
    childNodes[9]: Element[280,301] name="path" selfClosing name[281,285] content[301,301] startTag[280,301]
      attributes: Attribute[286,299] name="d" value="M10 40h20" name[286,287] value[289,298]
    childNodes[10]: Text[301,302] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50">
  <style>
    .a {
      stroke: red;
    }

    [stroke] + path {
      stroke: purple;
    }
  </style>
  <path class="a" d="M10 10h20" stroke="red"/>
  <path d="M10 20h20"/>
  <path d="M10 30h20" stroke="yellow"/>
  <path d="M10 40h20"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg"><style>.a{stroke:red}[stroke]+path{stroke:purple}</style><path d="M10 10h20" stroke="red" class="a"/><path d="M10 20h20"/><path d="M10 30h20" stroke="yellow"/><path d="M10 40h20"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
