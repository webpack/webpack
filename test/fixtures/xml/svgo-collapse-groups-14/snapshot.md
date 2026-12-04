## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,53|46,52] text[53,62] attr[65,67|69,70|68,69|70,71]" open[62,72|63,64] text[72,85] attr[88,93|95,96|94,95|96,97]" open[85,99|86,87|97,98]/ text[99,108] close[108,112|110,111] text[112,121] attr[124,126|128,129|127,128|129,130]" attr[131,136|138,139|137,138|139,140]" open[121,141|122,123] text[141,154] attr[157,162|164,165|163,164|165,166]" open[154,168|155,156|166,167]/ text[168,177] close[177,181|179,180] text[181,190] open[190,193|191,192] text[193,206] open[206,210|207,208|208,209]/ text[210,219] close[219,223|221,222] text[223,228] close[228,237|230,236] text[237,239] close[239,245|241,244] text[245,246] end=246
```

## parses: tree

```
Document[0,246]
  childNodes: Element[0,245] name="svg" name[1,4] content[40,239] startTag[0,40] endTag[239,245]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,237] name="switch" name[46,52] content[53,228] startTag[45,53] endTag[228,237]
      childNodes[0]: Text[53,62] value="\n        "
      childNodes[1]: Element[62,112] name="g" name[63,64] content[72,108] startTag[62,72] endTag[108,112]
        attributes: Attribute[65,71] name="id" value="a" name[65,67] value[69,70]
        childNodes[0]: Text[72,85] value="\n            "
        childNodes[1]: Element[85,99] name="g" selfClosing name[86,87] content[99,99] startTag[85,99]
          attributes: Attribute[88,97] name="class" value="i" name[88,93] value[95,96]
        childNodes[2]: Text[99,108] value="\n        "
      childNodes[2]: Text[112,121] value="\n        "
      childNodes[3]: Element[121,181] name="g" name[122,123] content[141,177] startTag[121,141] endTag[177,181]
        attributes[0]: Attribute[124,130] name="id" value="b" name[124,126] value[128,129]
        attributes[1]: Attribute[131,140] name="class" value="n" name[131,136] value[138,139]
        childNodes[0]: Text[141,154] value="\n            "
        childNodes[1]: Element[154,168] name="g" selfClosing name[155,156] content[168,168] startTag[154,168]
          attributes: Attribute[157,166] name="class" value="i" name[157,162] value[164,165]
        childNodes[2]: Text[168,177] value="\n        "
      childNodes[4]: Text[181,190] value="\n        "
      childNodes[5]: Element[190,223] name="g" name[191,192] content[193,219] startTag[190,193] endTag[219,223]
        childNodes[0]: Text[193,206] value="\n            "
        childNodes[1]: Element[206,210] name="g" selfClosing name[207,208] content[210,210] startTag[206,210]
        childNodes[2]: Text[210,219] value="\n        "
      childNodes[6]: Text[223,228] value="\n    "
    childNodes[2]: Text[237,239] value="\n\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <switch>
        <g id="a">
            <g class="i"/>
        </g>
        <g id="b" class="n">
            <g class="i"/>
        </g>
        <g>
            <g/>
        </g>
    </switch>

</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><switch>
        <g id="a">
            <g class="i"/>
        </g>
        <g class="n" id="b">
            <g class="i"/>
        </g>
        <g>
            
        </g>
    </switch></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
