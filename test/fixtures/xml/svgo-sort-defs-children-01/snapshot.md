## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,51|46,50] text[51,60] attr[66,68|70,71|69,70|71,72]" open[60,73|61,65] text[73,110] close[110,117|112,116] text[117,126] attr[132,134|136,137|135,136|137,138]" attr[139,140|142,195|141,142|195,196]" open[126,198|127,131|196,197]/ text[198,207] attr[213,215|217,218|216,217|218,219]" open[207,220|208,212] text[220,257] close[257,264|259,263] text[264,273] attr[279,281|283,284|282,283|284,285]" attr[286,287|289,298|288,289|298,299]" open[273,301|274,278|299,300]/ text[301,310] attr[318,320|322,323|321,322|323,324]" attr[325,329|331,335|330,331|335,336]" attr[337,346|348,355|347,348|355,356]" attr[357,359|361,363|360,361|363,364]" attr[365,367|369,371|368,369|371,372]" attr[373,374|376,378|375,376|378,379]" open[310,381|311,317|379,380]/ text[381,390] attr[398,400|402,403|401,402|403,404]" attr[405,409|411,415|410,411|415,416]" attr[417,426|428,435|427,428|435,436]" attr[437,439|441,443|440,441|443,444]" attr[445,447|449,451|448,449|451,452]" attr[453,454|456,458|455,456|458,459]" open[390,461|391,397|459,460]/ text[461,466] close[466,473|468,472] text[473,474] close[474,480|476,479] text[480,481] end=481
```

## parses: tree

```
Document[0,481]
  childNodes: Element[0,480] name="svg" name[1,4] content[40,474] startTag[0,40] endTag[474,480]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,473] name="defs" name[46,50] content[51,466] startTag[45,51] endTag[466,473]
      childNodes[0]: Text[51,60] value="\n        "
      childNodes[1]: Element[60,117] name="text" name[61,65] content[73,110] startTag[60,73] endTag[110,117]
        attributes: Attribute[66,72] name="id" value="a" name[66,68] value[70,71]
        childNodes: Text[73,110] value="\n            referenced text\n        "
      childNodes[2]: Text[117,126] value="\n        "
      childNodes[3]: Element[126,198] name="path" selfClosing name[127,131] content[198,198] startTag[126,198]
        attributes[0]: Attribute[132,138] name="id" value="b" name[132,134] value[136,137]
        attributes[1]: Attribute[139,196] name="d" value="M0 0zM10 10zM20 20l10 10M30 0c10 0 20 10 20 20M30 30z" name[139,140] value[142,195]
      childNodes[4]: Text[198,207] value="\n        "
      childNodes[5]: Element[207,264] name="text" name[208,212] content[220,257] startTag[207,220] endTag[257,264]
        attributes: Attribute[213,219] name="id" value="c" name[213,215] value[217,218]
        childNodes: Text[220,257] value="\n            referenced text\n        "
      childNodes[6]: Text[264,273] value="\n        "
      childNodes[7]: Element[273,301] name="path" selfClosing name[274,278] content[301,301] startTag[273,301]
        attributes[0]: Attribute[279,285] name="id" value="d" name[279,281] value[283,284]
        attributes[1]: Attribute[286,299] name="d" value="M 30,30 z" name[286,287] value[289,298]
      childNodes[8]: Text[301,310] value="\n        "
      childNodes[9]: Element[310,381] name="circle" selfClosing name[311,317] content[381,381] startTag[310,381]
        attributes[0]: Attribute[318,324] name="id" value="e" name[318,320] value[322,323]
        attributes[1]: Attribute[325,336] name="fill" value="none" name[325,329] value[331,335]
        attributes[2]: Attribute[337,356] name="fill-rule" value="evenodd" name[337,346] value[348,355]
        attributes[3]: Attribute[357,364] name="cx" value="60" name[357,359] value[361,363]
        attributes[4]: Attribute[365,372] name="cy" value="60" name[365,367] value[369,371]
        attributes[5]: Attribute[373,379] name="r" value="50" name[373,374] value[376,378]
      childNodes[10]: Text[381,390] value="\n        "
      childNodes[11]: Element[390,461] name="circle" selfClosing name[391,397] content[461,461] startTag[390,461]
        attributes[0]: Attribute[398,404] name="id" value="f" name[398,400] value[402,403]
        attributes[1]: Attribute[405,416] name="fill" value="none" name[405,409] value[411,415]
        attributes[2]: Attribute[417,436] name="fill-rule" value="evenodd" name[417,426] value[428,435]
        attributes[3]: Attribute[437,444] name="cx" value="60" name[437,439] value[441,443]
        attributes[4]: Attribute[445,452] name="cy" value="60" name[445,447] value[449,451]
        attributes[5]: Attribute[453,459] name="r" value="50" name[453,454] value[456,458]
      childNodes[12]: Text[461,466] value="\n    "
    childNodes[2]: Text[473,474] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <defs>
        <text id="a">
            referenced text
        </text>
        <path id="b" d="M0 0zM10 10zM20 20l10 10M30 0c10 0 20 10 20 20M30 30z"/>
        <text id="c">
            referenced text
        </text>
        <path id="d" d="M 30,30 z"/>
        <circle id="e" fill="none" fill-rule="evenodd" cx="60" cy="60" r="50"/>
        <circle id="f" fill="none" fill-rule="evenodd" cx="60" cy="60" r="50"/>
    </defs>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><text id="a">
            referenced text
        </text><path id="b" d="M0 0zM10 10zM20 20l10 10M30 0c10 0 20 10 20 20M30 30z"/><text id="c">
            referenced text
        </text><path id="d" d="M30 30z"/><circle id="e" cx="60" cy="60" fill="none" fill-rule="evenodd" r="50"/><circle id="f" cx="60" cy="60" fill="none" fill-rule="evenodd" r="50"/></defs></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
