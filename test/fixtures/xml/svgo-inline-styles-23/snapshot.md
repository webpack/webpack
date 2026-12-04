## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,58|48,49|58,59]" open[0,60|1,4] text[60,63] open[63,70|64,69] text[70,83] close[83,91|85,90] text[91,94] attr[97,102|104,105|103,104|105,106]" open[94,107|95,96] text[107,112] attr[120,125|127,128|126,127|128,129]" attr[130,132|134,139|133,134|139,140]" attr[141,143|145,150|144,145|150,151]" attr[152,153|155,159|154,155|159,160]" open[112,162|113,119|160,161]/ text[162,165] close[165,169|167,168] text[169,170] close[170,176|172,175] text[176,177] end=177
```

## parses: tree

```
Document[0,177]
  childNodes: Element[0,176] name="svg" name[1,4] content[60,170] startTag[0,60] endTag[170,176]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,59] name="viewBox" value="0 0 45 35" name[40,47] value[49,58]
    childNodes[0]: Text[60,63] value="\n  "
    childNodes[1]: Element[63,91] name="style" name[64,69] content[70,83] startTag[63,70] endTag[83,91]
      childNodes: Text[70,83] value="\n    .a {}\n  "
    childNodes[2]: Text[91,94] value="\n  "
    childNodes[3]: Element[94,169] name="g" name[95,96] content[107,165] startTag[94,107] endTag[165,169]
      attributes: Attribute[97,106] name="class" value="a" name[97,102] value[104,105]
      childNodes[0]: Text[107,112] value="\n    "
      childNodes[1]: Element[112,162] name="circle" selfClosing name[113,119] content[162,162] startTag[112,162]
        attributes[0]: Attribute[120,129] name="class" value="b" name[120,125] value[127,128]
        attributes[1]: Attribute[130,140] name="cx" value="42.97" name[130,132] value[134,139]
        attributes[2]: Attribute[141,151] name="cy" value="24.92" name[141,143] value[145,150]
        attributes[3]: Attribute[152,160] name="r" value="1.14" name[152,153] value[155,159]
      childNodes[2]: Text[162,165] value="\n  "
    childNodes[4]: Text[169,170] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 35">
  <style>
    .a {}
  </style>
  <g class="a">
    <circle class="b" cx="42.97" cy="24.92" r="1.14"/>
  </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 45 35" xmlns="http://www.w3.org/2000/svg"><style/><g class="a"><circle class="b" cx="42.97" cy="24.92" r="1.14"/></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
