## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,56|48,49|56,57]" open[0,58|1,4] text[58,63] attr[71,73|75,76|74,75|76,77]" attr[78,84|86,89|85,86|89,90]" attr[91,98|100,107|99,100|107,108]" open[63,109|64,70] text[109,118] attr[126,128|130,131|129,130|131,132]" attr[133,135|137,138|136,137|138,139]" attr[140,141|143,144|142,143|144,145]" open[118,147|119,125|145,146]/ text[147,152] close[152,161|154,160] text[161,166] attr[174,176|178,179|177,178|179,180]" attr[181,187|189,194|188,189|194,195]" attr[196,203|205,212|204,205|212,213]" open[166,214|167,173] text[214,223] attr[231,233|235,236|234,235|236,237]" attr[238,240|242,243|241,242|243,244]" attr[245,246|248,251|247,248|251,252]" open[223,254|224,230|252,253]/ text[254,259] close[259,268|261,267] text[268,273] attr[279,291|293,300|292,293|300,301]" attr[302,303|305,311|304,305|311,312]" open[273,314|274,278|312,313]/ text[314,319] attr[325,337|339,346|338,339|346,347]" attr[348,349|351,355|350,351|355,356]" open[319,358|320,324|356,357]/ text[358,359] close[359,365|361,364] text[365,366] end=366
```

## parses: tree

```
Document[0,366]
  childNodes: Element[0,365] name="svg" name[1,4] content[58,359] startTag[0,58] endTag[359,365]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,57] name="viewBox" value="0 0 9 9" name[40,47] value[49,56]
    childNodes[0]: Text[58,63] value="\n    "
    childNodes[1]: Element[63,161] name="marker" name[64,70] content[109,152] startTag[63,109] endTag[152,161]
      attributes[0]: Attribute[71,77] name="id" value="a" name[71,73] value[75,76]
      attributes[1]: Attribute[78,90] name="stroke" value="red" name[78,84] value[86,89]
      attributes[2]: Attribute[91,108] name="viewBox" value="0 0 5 5" name[91,98] value[100,107]
      childNodes[0]: Text[109,118] value="\n        "
      childNodes[1]: Element[118,147] name="circle" selfClosing name[119,125] content[147,147] startTag[118,147]
        attributes[0]: Attribute[126,132] name="cx" value="2" name[126,128] value[130,131]
        attributes[1]: Attribute[133,139] name="cy" value="2" name[133,135] value[137,138]
        attributes[2]: Attribute[140,145] name="r" value="1" name[140,141] value[143,144]
      childNodes[2]: Text[147,152] value="\n    "
    childNodes[2]: Text[161,166] value="\n    "
    childNodes[3]: Element[166,268] name="marker" name[167,173] content[214,259] startTag[166,214] endTag[259,268]
      attributes[0]: Attribute[174,180] name="id" value="b" name[174,176] value[178,179]
      attributes[1]: Attribute[181,195] name="stroke" value="green" name[181,187] value[189,194]
      attributes[2]: Attribute[196,213] name="viewBox" value="0 0 5 5" name[196,203] value[205,212]
      childNodes[0]: Text[214,223] value="\n        "
      childNodes[1]: Element[223,254] name="circle" selfClosing name[224,230] content[254,254] startTag[223,254]
        attributes[0]: Attribute[231,237] name="cx" value="2" name[231,233] value[235,236]
        attributes[1]: Attribute[238,244] name="cy" value="2" name[238,240] value[242,243]
        attributes[2]: Attribute[245,252] name="r" value="0.5" name[245,246] value[248,251]
      childNodes[2]: Text[254,259] value="\n    "
    childNodes[4]: Text[268,273] value="\n    "
    childNodes[5]: Element[273,314] name="path" selfClosing name[274,278] content[314,314] startTag[273,314]
      attributes[0]: Attribute[279,301] name="marker-start" value="url(#a)" name[279,291] value[293,300]
      attributes[1]: Attribute[302,312] name="d" value="M5 5h0" name[302,303] value[305,311]
    childNodes[6]: Text[314,319] value="\n    "
    childNodes[7]: Element[319,358] name="path" selfClosing name[320,324] content[358,358] startTag[319,358]
      attributes[0]: Attribute[325,347] name="marker-start" value="url(#b)" name[325,337] value[339,346]
      attributes[1]: Attribute[348,356] name="d" value="M5 5" name[348,349] value[351,355]
    childNodes[8]: Text[358,359] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9">
    <marker id="a" stroke="red" viewBox="0 0 5 5">
        <circle cx="2" cy="2" r="1"/>
    </marker>
    <marker id="b" stroke="green" viewBox="0 0 5 5">
        <circle cx="2" cy="2" r="0.5"/>
    </marker>
    <path marker-start="url(#a)" d="M5 5h0"/>
    <path marker-start="url(#b)" d="M5 5"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 9 9" xmlns="http://www.w3.org/2000/svg"><marker viewBox="0 0 5 5" id="a" stroke="red"><circle cx="2" cy="2" r="1"/></marker><marker viewBox="0 0 5 5" id="b" stroke="green"><circle cx="2" cy="2" r=".5"/></marker><path d="M5 5h0" marker-start="url(#a)"/><path d="M5 5" marker-start="url(#b)"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
