## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,52|54,68|53,54|68,69]" open[45,71|46,50|69,70]/ text[71,76] attr[82,83|85,100|84,85|100,101]" open[76,103|77,81|101,102]/ text[103,108] attr[114,115|117,129|116,117|129,130]" open[108,132|109,113|130,131]/ text[132,137] attr[143,144|146,160|145,146|160,161]" open[137,163|138,142|161,162]/ text[163,168] open[168,171|169,170] text[171,180] attr[186,187|189,213|188,189|213,214]" open[180,216|181,185|214,215]/ text[216,225] attr[231,232|234,250|233,234|250,251]" open[225,253|226,230|251,252]/ text[253,262] attr[268,269|271,291|270,271|291,292]" open[262,294|263,267|292,293]/ text[294,299] close[299,303|301,302] text[303,308] open[308,311|309,310] text[311,320] attr[326,327|329,345|328,329|345,346]" open[320,348|321,325|346,347]/ text[348,357] attr[363,364|366,381|365,366|381,382]" open[357,384|358,362|382,383]/ text[384,389] close[389,393|391,392] text[393,398] open[398,401|399,400] text[401,410] attr[416,417|419,449|418,419|449,450]" open[410,452|411,415|450,451]/ text[452,461] attr[467,468|470,504|469,470|504,505]" open[461,507|462,466|505,506]/ text[507,512] close[512,516|514,515] text[516,521] open[521,524|522,523] text[524,533] attr[539,540|542,558|541,542|558,559]" open[533,561|534,538|559,560]/ text[561,570] attr[576,577|579,595|578,579|595,596]" open[570,598|571,575|596,597]/ text[598,603] close[603,607|605,606] text[607,608] close[608,614|610,613] text[614,615] end=615
```

## parses: tree

```
Document[0,615]
  childNodes: Element[0,614] name="svg" name[1,4] content[40,608] startTag[0,40] endTag[608,614]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,71] name="path" selfClosing name[46,50] content[71,71] startTag[45,71]
      attributes: Attribute[51,69] name="d" value="M30 0L0 40H60z" name[51,52] value[54,68]
    childNodes[2]: Text[71,76] value="\n    "
    childNodes[3]: Element[76,103] name="path" selfClosing name[77,81] content[103,103] startTag[76,103]
      attributes: Attribute[82,101] name="d" value="M0 10H60L30 50z" name[82,83] value[85,100]
    childNodes[4]: Text[103,108] value="\n    "
    childNodes[5]: Element[108,132] name="path" selfClosing name[109,113] content[132,132] startTag[108,132]
      attributes: Attribute[114,130] name="d" value="M0 0V50L50 0" name[114,115] value[117,129]
    childNodes[6]: Text[132,137] value="\n    "
    childNodes[7]: Element[137,163] name="path" selfClosing name[138,142] content[163,163] startTag[137,163]
      attributes: Attribute[143,161] name="d" value="M0 60L50 10V60" name[143,144] value[146,160]
    childNodes[8]: Text[163,168] value="\n    "
    childNodes[9]: Element[168,303] name="g" name[169,170] content[171,299] startTag[168,171] endTag[299,303]
      childNodes[0]: Text[171,180] value="\n        "
      childNodes[1]: Element[180,216] name="path" selfClosing name[181,185] content[216,216] startTag[180,216]
        attributes: Attribute[186,214] name="d" value="M100 0a50 50 0 0 1 0 100" name[186,187] value[189,213]
      childNodes[2]: Text[216,225] value="\n        "
      childNodes[3]: Element[225,253] name="path" selfClosing name[226,230] content[253,253] startTag[225,253]
        attributes: Attribute[231,251] name="d" value="M25 25H75V75H25z" name[231,232] value[234,250]
      childNodes[4]: Text[253,262] value="\n        "
      childNodes[5]: Element[262,294] name="path" selfClosing name[263,267] content[294,294] startTag[262,294]
        attributes: Attribute[268,292] name="d" value="M135 85H185V135H135z" name[268,269] value[271,291]
      childNodes[6]: Text[294,299] value="\n    "
    childNodes[10]: Text[303,308] value="\n    "
    childNodes[11]: Element[308,393] name="g" name[309,310] content[311,389] startTag[308,311] endTag[389,393]
      childNodes[0]: Text[311,320] value="\n        "
      childNodes[1]: Element[320,348] name="path" selfClosing name[321,325] content[348,348] startTag[320,348]
        attributes: Attribute[326,346] name="d" value="M10 14H7v1h3v-1z" name[326,327] value[329,345]
      childNodes[2]: Text[348,357] value="\n        "
      childNodes[3]: Element[357,384] name="path" selfClosing name[358,362] content[384,384] startTag[357,384]
        attributes: Attribute[363,382] name="d" value="M9 21H8v1h1v-1z" name[363,364] value[366,381]
      childNodes[4]: Text[384,389] value="\n    "
    childNodes[12]: Text[393,398] value="\n    "
    childNodes[13]: Element[398,516] name="g" name[399,400] content[401,512] startTag[398,401] endTag[512,516]
      childNodes[0]: Text[401,410] value="\n        "
      childNodes[1]: Element[410,452] name="path" selfClosing name[411,415] content[452,452] startTag[410,452]
        attributes: Attribute[416,450] name="d" value="M30 32.705V40h10.42L30 32.705z" name[416,417] value[419,449]
      childNodes[2]: Text[452,461] value="\n        "
      childNodes[3]: Element[461,507] name="path" selfClosing name[462,466] content[507,507] startTag[461,507]
        attributes: Attribute[467,505] name="d" value="M46.25 34.928V30h-7.04l7.04 4.928z" name[467,468] value[470,504]
      childNodes[4]: Text[507,512] value="\n    "
    childNodes[14]: Text[516,521] value="\n    "
    childNodes[15]: Element[521,607] name="g" name[522,523] content[524,603] startTag[521,524] endTag[603,607]
      childNodes[0]: Text[524,533] value="\n        "
      childNodes[1]: Element[533,561] name="path" selfClosing name[534,538] content[561,561] startTag[533,561]
        attributes: Attribute[539,559] name="d" value="M20 20H60L100 30" name[539,540] value[542,558]
      childNodes[2]: Text[561,570] value="\n        "
      childNodes[3]: Element[570,598] name="path" selfClosing name[571,575] content[598,598] startTag[570,598]
        attributes: Attribute[576,596] name="d" value="M20 20L50 30H100" name[576,577] value[579,595]
      childNodes[4]: Text[598,603] value="\n    "
    childNodes[16]: Text[607,608] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path d="M30 0L0 40H60z"/>
    <path d="M0 10H60L30 50z"/>
    <path d="M0 0V50L50 0"/>
    <path d="M0 60L50 10V60"/>
    <g>
        <path d="M100 0a50 50 0 0 1 0 100"/>
        <path d="M25 25H75V75H25z"/>
        <path d="M135 85H185V135H135z"/>
    </g>
    <g>
        <path d="M10 14H7v1h3v-1z"/>
        <path d="M9 21H8v1h1v-1z"/>
    </g>
    <g>
        <path d="M30 32.705V40h10.42L30 32.705z"/>
        <path d="M46.25 34.928V30h-7.04l7.04 4.928z"/>
    </g>
    <g>
        <path d="M20 20H60L100 30"/>
        <path d="M20 20L50 30H100"/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M30 0 0 40h60"/><path d="M0 10H60L30 50"/><path d="M0 0V50L50 0"/><path d="M0 60l50-50v50"/><path d="M100 0a50 50 0 010 100"/><path d="M25 25H75V75H25"/><path d="M135 85h50v50h-50"/><path d="M10 14H7v1h3"/><path d="M9 21H8v1h1"/><path d="M30 32.705V40h10.42"/><path d="M46.25 34.928V30h-7.04"/><path d="M20 20h40l40 10"/><path d="M20 20l30 10h50"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
