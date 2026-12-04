## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,48|46,47] text[48,57] attr[60,65|67,71|66,67|71,72]" open[57,73|58,59] text[73,86] attr[92,93|95,98|94,95|98,99]" open[86,101|87,91|99,100]/ text[101,110] close[110,114|112,113] text[114,119] close[119,123|121,122] text[123,128] attr[131,136|138,142|137,138|142,143]" open[128,144|129,130] text[144,153] attr[156,161|163,167|162,163|167,168]" open[153,169|154,155] text[169,182] attr[188,189|191,194|190,191|194,195]" open[182,197|183,187|195,196]/ text[197,206] close[206,210|208,209] text[210,215] close[215,219|217,218] text[219,224] attr[227,232|234,238|233,234|238,239]" open[224,240|225,226] text[240,249] open[249,252|250,251] text[252,265] attr[271,272|274,277|273,274|277,278]" open[265,280|266,270|278,279]/ text[280,289] close[289,293|291,292] text[293,302] attr[308,309|311,314|310,311|314,315]" open[302,317|303,307|315,316]/ text[317,322] close[322,326|324,325] text[326,331] attr[334,339|341,345|340,341|345,346]" open[331,347|332,333] text[347,356] attr[359,364|366,370|365,366|370,371]" open[356,372|357,358] text[372,385] attr[391,392|394,397|393,394|397,398]" open[385,400|386,390|398,399]/ text[400,409] close[409,413|411,412] text[413,422] attr[428,429|431,434|430,431|434,435]" open[422,437|423,427|435,436]/ text[437,442] close[442,446|444,445] text[446,447] close[447,453|449,452] text[453,454] end=454
```

## parses: tree

```
Document[0,454]
  childNodes: Element[0,453] name="svg" name[1,4] content[40,447] startTag[0,40] endTag[447,453]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,123] name="g" name[46,47] content[48,119] startTag[45,48] endTag[119,123]
      childNodes[0]: Text[48,57] value="\n        "
      childNodes[1]: Element[57,114] name="g" name[58,59] content[73,110] startTag[57,73] endTag[110,114]
        attributes: Attribute[60,72] name="attr1" value="val1" name[60,65] value[67,71]
        childNodes[0]: Text[73,86] value="\n            "
        childNodes[1]: Element[86,101] name="path" selfClosing name[87,91] content[101,101] startTag[86,101]
          attributes: Attribute[92,99] name="d" value="..." name[92,93] value[95,98]
        childNodes[2]: Text[101,110] value="\n        "
      childNodes[2]: Text[114,119] value="\n    "
    childNodes[2]: Text[123,128] value="\n    "
    childNodes[3]: Element[128,219] name="g" name[129,130] content[144,215] startTag[128,144] endTag[215,219]
      attributes: Attribute[131,143] name="attr1" value="val1" name[131,136] value[138,142]
      childNodes[0]: Text[144,153] value="\n        "
      childNodes[1]: Element[153,210] name="g" name[154,155] content[169,206] startTag[153,169] endTag[206,210]
        attributes: Attribute[156,168] name="attr2" value="val2" name[156,161] value[163,167]
        childNodes[0]: Text[169,182] value="\n            "
        childNodes[1]: Element[182,197] name="path" selfClosing name[183,187] content[197,197] startTag[182,197]
          attributes: Attribute[188,195] name="d" value="..." name[188,189] value[191,194]
        childNodes[2]: Text[197,206] value="\n        "
      childNodes[2]: Text[210,215] value="\n    "
    childNodes[4]: Text[219,224] value="\n    "
    childNodes[5]: Element[224,326] name="g" name[225,226] content[240,322] startTag[224,240] endTag[322,326]
      attributes: Attribute[227,239] name="attr1" value="val1" name[227,232] value[234,238]
      childNodes[0]: Text[240,249] value="\n        "
      childNodes[1]: Element[249,293] name="g" name[250,251] content[252,289] startTag[249,252] endTag[289,293]
        childNodes[0]: Text[252,265] value="\n            "
        childNodes[1]: Element[265,280] name="path" selfClosing name[266,270] content[280,280] startTag[265,280]
          attributes: Attribute[271,278] name="d" value="..." name[271,272] value[274,277]
        childNodes[2]: Text[280,289] value="\n        "
      childNodes[2]: Text[293,302] value="\n        "
      childNodes[3]: Element[302,317] name="path" selfClosing name[303,307] content[317,317] startTag[302,317]
        attributes: Attribute[308,315] name="d" value="..." name[308,309] value[311,314]
      childNodes[4]: Text[317,322] value="\n    "
    childNodes[6]: Text[326,331] value="\n    "
    childNodes[7]: Element[331,446] name="g" name[332,333] content[347,442] startTag[331,347] endTag[442,446]
      attributes: Attribute[334,346] name="attr1" value="val1" name[334,339] value[341,345]
      childNodes[0]: Text[347,356] value="\n        "
      childNodes[1]: Element[356,413] name="g" name[357,358] content[372,409] startTag[356,372] endTag[409,413]
        attributes: Attribute[359,371] name="attr2" value="val2" name[359,364] value[366,370]
        childNodes[0]: Text[372,385] value="\n            "
        childNodes[1]: Element[385,400] name="path" selfClosing name[386,390] content[400,400] startTag[385,400]
          attributes: Attribute[391,398] name="d" value="..." name[391,392] value[394,397]
        childNodes[2]: Text[400,409] value="\n        "
      childNodes[2]: Text[413,422] value="\n        "
      childNodes[3]: Element[422,437] name="path" selfClosing name[423,427] content[437,437] startTag[422,437]
        attributes: Attribute[428,435] name="d" value="..." name[428,429] value[431,434]
      childNodes[4]: Text[437,442] value="\n    "
    childNodes[8]: Text[446,447] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g>
        <g attr1="val1">
            <path d="..."/>
        </g>
    </g>
    <g attr1="val1">
        <g attr2="val2">
            <path d="..."/>
        </g>
    </g>
    <g attr1="val1">
        <g>
            <path d="..."/>
        </g>
        <path d="..."/>
    </g>
    <g attr1="val1">
        <g attr2="val2">
            <path d="..."/>
        </g>
        <path d="..."/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g attr1="val1"><path d="..."/></g><g attr1="val1"><g attr2="val2"><path d="..."/></g></g><g attr1="val1"><path d="..."/><path d="..."/></g><g attr1="val1"><g attr2="val2"><path d="..."/></g><path d="..."/></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
