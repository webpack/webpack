## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] attr[44,53|55,68|54,55|68,69]" open[41,70|42,43] attr[76,85|87,103|86,87|103,104]" attr[105,106|108,114|107,108|114,115]" open[70,117|71,75|115,116]/ attr[123,132|134,150|133,134|150,151]" attr[152,153|155,161|154,155|161,162]" open[117,164|118,122|162,163]/ close[164,168|166,167] text[168,169] attr[172,181|183,198|182,183|198,199]" open[169,200|170,171] attr[206,215|217,229|216,217|229,230]" attr[231,232|234,240|233,234|240,241]" open[200,243|201,205|241,242]/ attr[249,258|260,272|259,260|272,273]" attr[274,275|277,283|276,277|283,284]" open[243,286|244,248|284,285]/ close[286,290|288,289] text[290,291] attr[294,303|305,318|304,305|318,319]" open[291,320|292,293] attr[326,335|337,352|336,337|352,353]" attr[354,355|357,363|356,357|363,364]" open[320,366|321,325|364,365]/ attr[372,381|383,398|382,383|398,399]" attr[400,401|403,409|402,403|409,410]" open[366,412|367,371|410,411]/ close[412,416|414,415] text[416,417] attr[420,429|431,444|430,431|444,445]" open[417,446|418,419] attr[452,461|463,479|462,463|479,480]" attr[481,482|484,490|483,484|490,491]" open[446,493|447,451|491,492]/ close[493,497|495,496] text[497,498] attr[501,510|512,528|511,512|528,529]" open[498,530|499,500] attr[536,545|547,559|546,547|559,560]" attr[561,562|564,570|563,564|570,571]" open[530,573|531,535|571,572]/ close[573,577|575,576] text[577,578] attr[581,590|592,605|591,592|605,606]" open[578,607|579,580] attr[613,622|624,639|623,624|639,640]" attr[641,642|644,650|643,644|650,651]" open[607,653|608,612|651,652]/ close[653,657|655,656] text[657,658] close[658,664|660,663] text[664,665] end=665
```

## parses: tree

```
Document[0,665]
  childNodes: Element[0,664] name="svg" name[1,4] content[40,658] startTag[0,40] endTag[658,664]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="\n"
    childNodes[1]: Element[41,168] name="g" name[42,43] content[70,164] startTag[41,70] endTag[164,168]
      attributes: Attribute[44,69] name="transform" value="translate(10)" name[44,53] value[55,68]
      childNodes[0]: Element[70,117] name="path" selfClosing name[71,75] content[117,117] startTag[70,117]
        attributes[0]: Attribute[76,104] name="transform" value="translate(0e999)" name[76,85] value[87,103]
        attributes[1]: Attribute[105,115] name="d" value="M0 0h1" name[105,106] value[108,114]
      childNodes[1]: Element[117,164] name="path" selfClosing name[118,122] content[164,164] startTag[117,164]
        attributes[0]: Attribute[123,151] name="transform" value="translate(0e999)" name[123,132] value[134,150]
        attributes[1]: Attribute[152,162] name="d" value="M0 0h2" name[152,153] value[155,161]
    childNodes[2]: Text[168,169] value="\n"
    childNodes[3]: Element[169,290] name="g" name[170,171] content[200,286] startTag[169,200] endTag[286,290]
      attributes: Attribute[172,199] name="transform" value="translate(4e38)" name[172,181] value[183,198]
      childNodes[0]: Element[200,243] name="path" selfClosing name[201,205] content[243,243] startTag[200,243]
        attributes[0]: Attribute[206,230] name="transform" value="translate(1)" name[206,215] value[217,229]
        attributes[1]: Attribute[231,241] name="d" value="M0 0h1" name[231,232] value[234,240]
      childNodes[1]: Element[243,286] name="path" selfClosing name[244,248] content[286,286] startTag[243,286]
        attributes[0]: Attribute[249,273] name="transform" value="translate(1)" name[249,258] value[260,272]
        attributes[1]: Attribute[274,284] name="d" value="M0 0h2" name[274,275] value[277,283]
    childNodes[4]: Text[290,291] value="\n"
    childNodes[5]: Element[291,416] name="g" name[292,293] content[320,412] startTag[291,320] endTag[412,416]
      attributes: Attribute[294,319] name="transform" value="translate(10)" name[294,303] value[305,318]
      childNodes[0]: Element[320,366] name="path" selfClosing name[321,325] content[366,366] startTag[320,366]
        attributes[0]: Attribute[326,353] name="transform" value="translate(1e38)" name[326,335] value[337,352]
        attributes[1]: Attribute[354,364] name="d" value="M0 0h1" name[354,355] value[357,363]
      childNodes[1]: Element[366,412] name="path" selfClosing name[367,371] content[412,412] startTag[366,412]
        attributes[0]: Attribute[372,399] name="transform" value="translate(1e38)" name[372,381] value[383,398]
        attributes[1]: Attribute[400,410] name="d" value="M0 0h2" name[400,401] value[403,409]
    childNodes[6]: Text[416,417] value="\n"
    childNodes[7]: Element[417,497] name="g" name[418,419] content[446,493] startTag[417,446] endTag[493,497]
      attributes: Attribute[420,445] name="transform" value="translate(10)" name[420,429] value[431,444]
      childNodes: Element[446,493] name="path" selfClosing name[447,451] content[493,493] startTag[446,493]
        attributes[0]: Attribute[452,480] name="transform" value="translate(0e999)" name[452,461] value[463,479]
        attributes[1]: Attribute[481,491] name="d" value="M0 0h1" name[481,482] value[484,490]
    childNodes[8]: Text[497,498] value="\n"
    childNodes[9]: Element[498,577] name="g" name[499,500] content[530,573] startTag[498,530] endTag[573,577]
      attributes: Attribute[501,529] name="transform" value="translate(0e999)" name[501,510] value[512,528]
      childNodes: Element[530,573] name="path" selfClosing name[531,535] content[573,573] startTag[530,573]
        attributes[0]: Attribute[536,560] name="transform" value="translate(1)" name[536,545] value[547,559]
        attributes[1]: Attribute[561,571] name="d" value="M0 0h1" name[561,562] value[564,570]
    childNodes[10]: Text[577,578] value="\n"
    childNodes[11]: Element[578,657] name="g" name[579,580] content[607,653] startTag[578,607] endTag[653,657]
      attributes: Attribute[581,606] name="transform" value="translate(10)" name[581,590] value[592,605]
      childNodes: Element[607,653] name="path" selfClosing name[608,612] content[653,653] startTag[607,653]
        attributes[0]: Attribute[613,640] name="transform" value="translate(1e38)" name[613,622] value[624,639]
        attributes[1]: Attribute[641,651] name="d" value="M0 0h1" name[641,642] value[644,650]
    childNodes[12]: Text[657,658] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g transform="translate(10)"><path transform="translate(0e999)" d="M0 0h1"/><path transform="translate(0e999)" d="M0 0h2"/></g>
<g transform="translate(4e38)"><path transform="translate(1)" d="M0 0h1"/><path transform="translate(1)" d="M0 0h2"/></g>
<g transform="translate(10)"><path transform="translate(1e38)" d="M0 0h1"/><path transform="translate(1e38)" d="M0 0h2"/></g>
<g transform="translate(10)"><path transform="translate(0e999)" d="M0 0h1"/></g>
<g transform="translate(0e999)"><path transform="translate(1)" d="M0 0h1"/></g>
<g transform="translate(10)"><path transform="translate(1e38)" d="M0 0h1"/></g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g transform="translate(10)"><path transform="translate(0e999)" d="M0 0h1"/><path transform="translate(0e999)" d="M0 0h2"/></g><g transform="translate(4e38)"><path transform="translate(1)" d="M0 0h1"/><path transform="translate(1)" d="M0 0h2"/></g><g transform="translate(10) translate(1e38)"><path d="M0 0h1"/><path d="M0 0h2"/></g><g transform="translate(10)"><path transform="translate(0e999)" d="M0 0h1"/></g><g transform="translate(0e999)"><path transform="translate(1)" d="M0 0h1"/></g><path transform="translate(10) translate(1e38)" d="M0 0h1"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g transform="translate(10)"><path transform="translate(0e999)" d="M0 0h1"/><path transform="translate(0e999)" d="M0 0h2"/></g><g transform="translate(4e38)"><path transform="translate(1)" d="M0 0h1"/><path transform="translate(1)" d="M0 0h2"/></g><g transform="translate(10) translate(1e38)"><path d="M0 0h1"/><path d="M0 0h2"/></g><g transform="translate(10)"><path transform="translate(0e999)" d="M0 0h1"/></g><g transform="translate(0e999)"><path transform="translate(1)" d="M0 0h1"/></g><path transform="translate(10) translate(1e38)" d="M0 0h1"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g transform="translate(10)"><path transform="translate(0e999)" d="M0 0h1"/><path transform="translate(0e999)" d="M0 0h2"/></g>
<g transform="translate(4e38)"><path transform="translate(1)" d="M0 0h1"/><path transform="translate(1)" d="M0 0h2"/></g>
<g transform="translate(10)"><path transform="translate(1e38)" d="M0 0h1"/><path transform="translate(1e38)" d="M0 0h2"/></g>
<g transform="translate(10)"><path transform="translate(0e999)" d="M0 0h1"/></g>
<g transform="translate(0e999)"><path transform="translate(1)" d="M0 0h1"/></g>
<g transform="translate(10)"><path transform="translate(1e38)" d="M0 0h1"/></g>
</svg>

```
