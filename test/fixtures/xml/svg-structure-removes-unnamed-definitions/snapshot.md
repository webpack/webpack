## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] open[42,58|43,57] attr[64,70|72,73|71,72|73,74]" attr[75,85|87,90|86,87|90,91]" open[58,93|59,63|91,92]/ attr[99,105|107,108|106,107|108,109]" open[93,111|94,98|109,110]/ close[111,128|113,127] text[128,130] open[130,146|131,145] open[146,153|147,151|151,152]/ close[153,170|155,169] text[170,172] open[172,181|173,180] attr[187,192|194,195|193,194|195,196]" attr[197,203|205,206|204,205|206,207]" open[181,209|182,186|207,208]/ close[209,219|211,218] text[219,221] open[221,231|222,230] attr[237,238|240,249|239,240|249,250]" open[231,252|232,236|250,251]/ close[252,263|254,262] text[263,265] open[265,271|266,270] attr[277,282|284,285|283,284|285,286]" attr[287,293|295,296|294,295|296,297]" open[271,299|272,276|297,298]/ close[299,306|301,305] text[306,308] open[308,316|309,315] attr[322,323|325,331|324,325|331,332]" open[316,334|317,321|332,333]/ close[334,343|336,342] text[343,345] open[345,353|346,352] attr[359,364|366,367|365,366|367,368]" attr[369,375|377,378|376,377|378,379]" open[353,381|354,358|379,380]/ close[381,390|383,389] text[390,392] open[392,395|393,394] open[395,405|396,404] attr[411,412|414,420|413,414|420,421]" open[405,423|406,410|421,422]/ close[423,434|425,433] close[434,438|436,437] text[438,440] open[440,449|441,448] attr[455,457|459,464|458,459|464,465]" attr[466,471|473,474|472,473|474,475]" attr[476,482|484,485|483,484|485,486]" open[449,488|450,454|486,487]/ close[488,498|490,497] text[498,500] attr[506,508|510,514|509,510|514,515]" open[500,516|501,505] attr[522,527|529,530|528,529|530,531]" attr[532,538|540,541|539,540|541,542]" open[516,544|517,521|542,543]/ close[544,551|546,550] text[551,553] open[553,561|554,560] open[561,567|562,566] text[567,572] close[572,579|574,578] close[579,588|581,587] text[588,590] open[590,606|591,605] open[606,612|607,611] text[612,616] close[616,623|618,622] close[623,640|625,639] text[640,642] attr[647,651|653,659|652,653|659,660]" open[642,662|643,646|660,661]/ text[662,664] attr[670,671|673,682|672,673|682,683]" open[664,685|665,669|683,684]/ text[685,686] close[686,692|688,691] text[692,693] end=693
```

## parses: tree

```
Document[0,693]
  childNodes: Element[0,692] name="svg" name[1,4] content[40,686] startTag[0,40] endTag[686,692]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,128] name="linearGradient" name[43,57] content[58,111] startTag[42,58] endTag[111,128]
      childNodes[0]: Element[58,93] name="stop" selfClosing name[59,63] content[93,93] startTag[58,93]
        attributes[0]: Attribute[64,74] name="offset" value="0" name[64,70] value[72,73]
        attributes[1]: Attribute[75,91] name="stop-color" value="red" name[75,85] value[87,90]
      childNodes[1]: Element[93,111] name="stop" selfClosing name[94,98] content[111,111] startTag[93,111]
        attributes: Attribute[99,109] name="offset" value="1" name[99,105] value[107,108]
    childNodes[2]: Text[128,130] value="\n\t"
    childNodes[3]: Element[130,170] name="radialGradient" name[131,145] content[146,153] startTag[130,146] endTag[153,170]
      childNodes: Element[146,153] name="stop" selfClosing name[147,151] content[153,153] startTag[146,153]
    childNodes[4]: Text[170,172] value="\n\t"
    childNodes[5]: Element[172,219] name="pattern" name[173,180] content[181,209] startTag[172,181] endTag[209,219]
      childNodes: Element[181,209] name="rect" selfClosing name[182,186] content[209,209] startTag[181,209]
        attributes[0]: Attribute[187,196] name="width" value="1" name[187,192] value[194,195]
        attributes[1]: Attribute[197,207] name="height" value="1" name[197,203] value[205,206]
    childNodes[6]: Text[219,221] value="\n\t"
    childNodes[7]: Element[221,263] name="clipPath" name[222,230] content[231,252] startTag[221,231] endTag[252,263]
      childNodes: Element[231,252] name="path" selfClosing name[232,236] content[252,252] startTag[231,252]
        attributes: Attribute[237,250] name="d" value="M0 0h1v1z" name[237,238] value[240,249]
    childNodes[8]: Text[263,265] value="\n\t"
    childNodes[9]: Element[265,306] name="mask" name[266,270] content[271,299] startTag[265,271] endTag[299,306]
      childNodes: Element[271,299] name="rect" selfClosing name[272,276] content[299,299] startTag[271,299]
        attributes[0]: Attribute[277,286] name="width" value="1" name[277,282] value[284,285]
        attributes[1]: Attribute[287,297] name="height" value="1" name[287,293] value[295,296]
    childNodes[10]: Text[306,308] value="\n\t"
    childNodes[11]: Element[308,343] name="marker" name[309,315] content[316,334] startTag[308,316] endTag[334,343]
      childNodes: Element[316,334] name="path" selfClosing name[317,321] content[334,334] startTag[316,334]
        attributes: Attribute[322,332] name="d" value="M0 0h1" name[322,323] value[325,331]
    childNodes[12]: Text[343,345] value="\n\t"
    childNodes[13]: Element[345,390] name="symbol" name[346,352] content[353,381] startTag[345,353] endTag[381,390]
      childNodes: Element[353,381] name="rect" selfClosing name[354,358] content[381,381] startTag[353,381]
        attributes[0]: Attribute[359,368] name="width" value="1" name[359,364] value[366,367]
        attributes[1]: Attribute[369,379] name="height" value="1" name[369,375] value[377,378]
    childNodes[14]: Text[390,392] value="\n\t"
    childNodes[15]: Element[392,438] name="g" name[393,394] content[395,434] startTag[392,395] endTag[434,438]
      childNodes: Element[395,434] name="clipPath" name[396,404] content[405,423] startTag[395,405] endTag[423,434]
        childNodes: Element[405,423] name="path" selfClosing name[406,410] content[423,423] startTag[405,423]
          attributes: Attribute[411,421] name="d" value="M0 0h1" name[411,412] value[414,420]
    childNodes[16]: Text[438,440] value="\n\t"
    childNodes[17]: Element[440,498] name="pattern" name[441,448] content[449,488] startTag[440,449] endTag[488,498]
      childNodes: Element[449,488] name="rect" selfClosing name[450,454] content[488,488] startTag[449,488]
        attributes[0]: Attribute[455,465] name="id" value="named" name[455,457] value[459,464]
        attributes[1]: Attribute[466,475] name="width" value="1" name[466,471] value[473,474]
        attributes[2]: Attribute[476,486] name="height" value="1" name[476,482] value[484,485]
    childNodes[18]: Text[498,500] value="\n\t"
    childNodes[19]: Element[500,551] name="mask" name[501,505] content[516,544] startTag[500,516] endTag[544,551]
      attributes: Attribute[506,515] name="id" value="mask" name[506,508] value[510,514]
      childNodes: Element[516,544] name="rect" selfClosing name[517,521] content[544,544] startTag[516,544]
        attributes[0]: Attribute[522,531] name="width" value="1" name[522,527] value[529,530]
        attributes[1]: Attribute[532,542] name="height" value="1" name[532,538] value[540,541]
    childNodes[20]: Text[551,553] value="\n\t"
    childNodes[21]: Element[553,588] name="symbol" name[554,560] content[561,579] startTag[553,561] endTag[579,588]
      childNodes: Element[561,579] name="text" name[562,566] content[567,572] startTag[561,567] endTag[572,579]
        childNodes: Text[567,572] value="label"
    childNodes[22]: Text[588,590] value="\n\t"
    childNodes[23]: Element[590,640] name="linearGradient" name[591,605] content[606,623] startTag[590,606] endTag[623,640]
      childNodes: Element[606,623] name="desc" name[607,611] content[612,616] startTag[606,612] endTag[616,623]
        childNodes: Text[612,616] value="kept"
    childNodes[24]: Text[640,642] value="\n\t"
    childNodes[25]: Element[642,662] name="use" selfClosing name[643,646] content[662,662] startTag[642,662]
      attributes: Attribute[647,660] name="href" value="#named" name[647,651] value[653,659]
    childNodes[26]: Text[662,664] value="\n\t"
    childNodes[27]: Element[664,685] name="path" selfClosing name[665,669] content[685,685] startTag[664,685]
      attributes: Attribute[670,683] name="d" value="M0 0h1v1z" name[670,671] value[673,682]
    childNodes[28]: Text[685,686] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<linearGradient><stop offset="0" stop-color="red"/><stop offset="1"/></linearGradient>
	<radialGradient><stop/></radialGradient>
	<pattern><rect width="1" height="1"/></pattern>
	<clipPath><path d="M0 0h1v1z"/></clipPath>
	<mask><rect width="1" height="1"/></mask>
	<marker><path d="M0 0h1"/></marker>
	<symbol><rect width="1" height="1"/></symbol>
	<g><clipPath><path d="M0 0h1"/></clipPath></g>
	<pattern><rect id="named" width="1" height="1"/></pattern>
	<mask id="mask"><rect width="1" height="1"/></mask>
	<symbol><text>label</text></symbol>
	<linearGradient><desc>kept</desc></linearGradient>
	<use href="#named"/>
	<path d="M0 0h1v1z"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeUnusedSvgNamespaces":true,"collapseWhitespace":true,"shortenSvgColors":true,"removeEmptyElements":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><pattern><rect height="1" id="named" width="1"/></pattern><mask id="mask"><rect height="1" width="1"/></mask><symbol><text>label</text></symbol><linearGradient><desc>kept</desc></linearGradient><use href="#named"/><path d="M0 0h1v1z"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<linearGradient><stop offset="0" stop-color="red"/><stop offset="1"/></linearGradient>
	<radialGradient><stop/></radialGradient>
	<pattern><rect width="1" height="1"/></pattern>
	<clipPath><path d="M0 0h1v1z"/></clipPath>
	<mask><rect width="1" height="1"/></mask>
	<marker><path d="M0 0h1"/></marker>
	<symbol><rect width="1" height="1"/></symbol>
	<g><clipPath><path d="M0 0h1"/></clipPath></g>
	<pattern><rect id="named" width="1" height="1"/></pattern>
	<mask id="mask"><rect width="1" height="1"/></mask>
	<symbol><text>label</text></symbol>
	<linearGradient><desc>kept</desc></linearGradient>
	<use href="#named"/>
	<path d="M0 0h1v1z"/>
</svg>

```
