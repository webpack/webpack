## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,41|43,44|42,43|44,45]" attr[46,47|49,50|48,49|50,51]" open[0,52|1,4] text[52,57] attr[62,63|65,67|64,65|67,68]" attr[69,70|72,74|71,72|74,75]" open[57,76|58,61] text[76,85] attr[90,91|93,94|92,93|94,95]" attr[96,97|99,100|98,99|100,101]" open[85,102|86,89] text[102,115] open[115,122|116,120|120,121]/ text[122,131] close[131,137|133,136] text[137,146] attr[151,152|154,155|153,154|155,156]" attr[157,158|160,162|159,160|162,163]" open[146,164|147,150] text[164,177] open[177,184|178,182|182,183]/ text[184,193] close[193,199|195,198] text[199,208] attr[213,214|216,218|215,216|218,219]" attr[220,221|223,224|222,223|224,225]" open[208,226|209,212] text[226,239] open[239,246|240,244|244,245]/ text[246,255] close[255,261|257,260] text[261,266] close[266,272|268,271] text[272,277] attr[282,283|285,288|284,285|288,289]" attr[290,291|293,296|292,293|296,297]" open[277,298|278,281] text[298,307] open[307,314|308,312|312,313]/ text[314,319] close[319,325|321,324] text[325,326] close[326,332|328,331] text[332,333] end=333
```

## parses: tree

```
Document[0,333]
  childNodes: Element[0,332] name="svg" name[1,4] content[52,326] startTag[0,52] endTag[326,332]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,45] name="x" value="0" name[40,41] value[43,44]
    attributes[2]: Attribute[46,51] name="y" value="0" name[46,47] value[49,50]
    childNodes[0]: Text[52,57] value="\n    "
    childNodes[1]: Element[57,272] name="svg" name[58,61] content[76,266] startTag[57,76] endTag[266,272]
      attributes[0]: Attribute[62,68] name="x" value="10" name[62,63] value[65,67]
      attributes[1]: Attribute[69,75] name="y" value="10" name[69,70] value[72,74]
      childNodes[0]: Text[76,85] value="\n        "
      childNodes[1]: Element[85,137] name="svg" name[86,89] content[102,131] startTag[85,102] endTag[131,137]
        attributes[0]: Attribute[90,95] name="x" value="0" name[90,91] value[93,94]
        attributes[1]: Attribute[96,101] name="y" value="0" name[96,97] value[99,100]
        childNodes[0]: Text[102,115] value="\n            "
        childNodes[1]: Element[115,122] name="path" selfClosing name[116,120] content[122,122] startTag[115,122]
        childNodes[2]: Text[122,131] value="\n        "
      childNodes[2]: Text[137,146] value="\n        "
      childNodes[3]: Element[146,199] name="svg" name[147,150] content[164,193] startTag[146,164] endTag[193,199]
        attributes[0]: Attribute[151,156] name="x" value="0" name[151,152] value[154,155]
        attributes[1]: Attribute[157,163] name="y" value="10" name[157,158] value[160,162]
        childNodes[0]: Text[164,177] value="\n            "
        childNodes[1]: Element[177,184] name="path" selfClosing name[178,182] content[184,184] startTag[177,184]
        childNodes[2]: Text[184,193] value="\n        "
      childNodes[4]: Text[199,208] value="\n        "
      childNodes[5]: Element[208,261] name="svg" name[209,212] content[226,255] startTag[208,226] endTag[255,261]
        attributes[0]: Attribute[213,219] name="x" value="50" name[213,214] value[216,218]
        attributes[1]: Attribute[220,225] name="y" value="0" name[220,221] value[223,224]
        childNodes[0]: Text[226,239] value="\n            "
        childNodes[1]: Element[239,246] name="path" selfClosing name[240,244] content[246,246] startTag[239,246]
        childNodes[2]: Text[246,255] value="\n        "
      childNodes[6]: Text[261,266] value="\n    "
    childNodes[2]: Text[272,277] value="\n    "
    childNodes[3]: Element[277,325] name="svg" name[278,281] content[298,319] startTag[277,298] endTag[319,325]
      attributes[0]: Attribute[282,289] name="x" value="100" name[282,283] value[285,288]
      attributes[1]: Attribute[290,297] name="y" value="100" name[290,291] value[293,296]
      childNodes[0]: Text[298,307] value="\n        "
      childNodes[1]: Element[307,314] name="path" selfClosing name[308,312] content[314,314] startTag[307,314]
      childNodes[2]: Text[314,319] value="\n    "
    childNodes[4]: Text[325,326] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" x="0" y="0">
    <svg x="10" y="10">
        <svg x="0" y="0">
            <path/>
        </svg>
        <svg x="0" y="10">
            <path/>
        </svg>
        <svg x="50" y="0">
            <path/>
        </svg>
    </svg>
    <svg x="100" y="100">
        <path/>
    </svg>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><svg x="10" y="10"><svg><path/></svg><svg y="10"><path/></svg><svg x="50"><path/></svg></svg><svg x="100" y="100"><path/></svg></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
