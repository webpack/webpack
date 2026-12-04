## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,51|46,50] text[51,60] attr[63,65|67,71|66,67|71,72]" open[60,73|61,62] text[73,86] attr[92,104|106,108|105,106|108,109]" attr[110,115|117,120|116,117|120,121]" attr[122,128|130,133|129,130|133,134]" open[86,136|87,91|134,135]/ text[136,145] close[145,149|147,148] text[149,154] close[154,161|156,160] text[161,166] attr[174,178|180,184|179,180|184,185]" attr[186,195|197,204|196,197|204,205]" attr[206,208|210,212|209,210|212,213]" attr[214,216|218,220|217,218|220,221]" attr[222,223|225,227|224,225|227,228]" open[166,230|167,173|228,229]/ text[230,235] attr[243,247|249,252|248,249|252,253]" attr[254,266|268,269|267,268|269,270]" attr[271,273|275,277|274,275|277,278]" attr[279,281|283,285|282,283|285,286]" attr[287,288|290,292|289,290|292,293]" open[235,295|236,242|293,294]/ text[295,300] attr[308,320|322,323|321,322|323,324]" attr[325,334|336,343|335,336|343,344]" attr[345,347|349,351|348,349|351,352]" attr[353,355|357,359|356,357|359,360]" attr[361,362|364,366|363,364|366,367]" open[300,369|301,307|367,368]/ text[369,374] attr[382,386|388,391|387,388|391,392]" attr[393,405|407,409|406,407|409,410]" attr[411,413|415,417|414,415|417,418]" attr[419,421|423,425|422,423|425,426]" attr[427,428|430,432|429,430|432,433]" open[374,435|375,381|433,434]/ text[435,440] attr[443,447|449,453|448,449|453,454]" open[440,455|441,442] text[455,464] attr[472,484|486,488|485,486|488,489]" attr[490,492|494,496|493,494|496,497]" attr[498,500|502,504|501,502|504,505]" attr[506,507|509,511|508,509|511,512]" open[464,514|465,471|512,513]/ text[514,519] close[519,523|521,522] text[523,524] close[524,530|526,529] text[530,531] end=531
```

## parses: tree

```
Document[0,531]
  childNodes: Element[0,530] name="svg" name[1,4] content[40,524] startTag[0,40] endTag[524,530]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,161] name="defs" name[46,50] content[51,154] startTag[45,51] endTag[154,161]
      childNodes[0]: Text[51,60] value="\n        "
      childNodes[1]: Element[60,149] name="g" name[61,62] content[73,145] startTag[60,73] endTag[145,149]
        attributes: Attribute[63,72] name="id" value="test" name[63,65] value[67,71]
        childNodes[0]: Text[73,86] value="\n            "
        childNodes[1]: Element[86,136] name="rect" selfClosing name[87,91] content[136,136] startTag[86,136]
          attributes[0]: Attribute[92,109] name="fill-opacity" value=".5" name[92,104] value[106,108]
          attributes[1]: Attribute[110,121] name="width" value="100" name[110,115] value[117,120]
          attributes[2]: Attribute[122,134] name="height" value="100" name[122,128] value[130,133]
        childNodes[2]: Text[136,145] value="\n        "
      childNodes[2]: Text[149,154] value="\n    "
    childNodes[2]: Text[161,166] value="\n    "
    childNodes[3]: Element[166,230] name="circle" selfClosing name[167,173] content[230,230] startTag[166,230]
      attributes[0]: Attribute[174,185] name="fill" value="none" name[174,178] value[180,184]
      attributes[1]: Attribute[186,205] name="fill-rule" value="evenodd" name[186,195] value[197,204]
      attributes[2]: Attribute[206,213] name="cx" value="60" name[206,208] value[210,212]
      attributes[3]: Attribute[214,221] name="cy" value="60" name[214,216] value[218,220]
      attributes[4]: Attribute[222,228] name="r" value="50" name[222,223] value[225,227]
    childNodes[4]: Text[230,235] value="\n    "
    childNodes[5]: Element[235,295] name="circle" selfClosing name[236,242] content[295,295] startTag[235,295]
      attributes[0]: Attribute[243,253] name="fill" value="red" name[243,247] value[249,252]
      attributes[1]: Attribute[254,270] name="fill-opacity" value="0" name[254,266] value[268,269]
      attributes[2]: Attribute[271,278] name="cx" value="90" name[271,273] value[275,277]
      attributes[3]: Attribute[279,286] name="cy" value="90" name[279,281] value[283,285]
      attributes[4]: Attribute[287,293] name="r" value="50" name[287,288] value[290,292]
    childNodes[6]: Text[295,300] value="\n    "
    childNodes[7]: Element[300,369] name="circle" selfClosing name[301,307] content[369,369] startTag[300,369]
      attributes[0]: Attribute[308,324] name="fill-opacity" value="0" name[308,320] value[322,323]
      attributes[1]: Attribute[325,344] name="fill-rule" value="evenodd" name[325,334] value[336,343]
      attributes[2]: Attribute[345,352] name="cx" value="90" name[345,347] value[349,351]
      attributes[3]: Attribute[353,360] name="cy" value="60" name[353,355] value[357,359]
      attributes[4]: Attribute[361,367] name="r" value="50" name[361,362] value[364,366]
    childNodes[8]: Text[369,374] value="\n    "
    childNodes[9]: Element[374,435] name="circle" selfClosing name[375,381] content[435,435] startTag[374,435]
      attributes[0]: Attribute[382,392] name="fill" value="red" name[382,386] value[388,391]
      attributes[1]: Attribute[393,410] name="fill-opacity" value=".5" name[393,405] value[407,409]
      attributes[2]: Attribute[411,418] name="cx" value="60" name[411,413] value[415,417]
      attributes[3]: Attribute[419,426] name="cy" value="60" name[419,421] value[423,425]
      attributes[4]: Attribute[427,433] name="r" value="50" name[427,428] value[430,432]
    childNodes[10]: Text[435,440] value="\n    "
    childNodes[11]: Element[440,523] name="g" name[441,442] content[455,519] startTag[440,455] endTag[519,523]
      attributes: Attribute[443,454] name="fill" value="none" name[443,447] value[449,453]
      childNodes[0]: Text[455,464] value="\n        "
      childNodes[1]: Element[464,514] name="circle" selfClosing name[465,471] content[514,514] startTag[464,514]
        attributes[0]: Attribute[472,489] name="fill-opacity" value=".5" name[472,484] value[486,488]
        attributes[1]: Attribute[490,497] name="cx" value="60" name[490,492] value[494,496]
        attributes[2]: Attribute[498,505] name="cy" value="60" name[498,500] value[502,504]
        attributes[3]: Attribute[506,512] name="r" value="50" name[506,507] value[509,511]
      childNodes[2]: Text[514,519] value="\n    "
    childNodes[12]: Text[523,524] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <defs>
        <g id="test">
            <rect fill-opacity=".5" width="100" height="100"/>
        </g>
    </defs>
    <circle fill="none" fill-rule="evenodd" cx="60" cy="60" r="50"/>
    <circle fill="red" fill-opacity="0" cx="90" cy="90" r="50"/>
    <circle fill-opacity="0" fill-rule="evenodd" cx="90" cy="60" r="50"/>
    <circle fill="red" fill-opacity=".5" cx="60" cy="60" r="50"/>
    <g fill="none">
        <circle fill-opacity=".5" cx="60" cy="60" r="50"/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><g id="test"><path fill-opacity=".5" d="M0 0h100v100H0z"/></g></defs><circle cx="60" cy="60" r="50" fill="none"/><circle cx="90" cy="90" r="50" fill="red" fill-opacity="0"/><circle cx="90" cy="60" r="50" fill-opacity="0" fill-rule="evenodd"/><circle cx="60" cy="60" r="50" fill="red" fill-opacity=".5"/><circle cx="60" cy="60" r="50" fill="none"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
