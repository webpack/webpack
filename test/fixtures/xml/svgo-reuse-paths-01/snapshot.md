## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,53|55,60|54,55|60,61]" attr[62,63|65,88|64,65|88,89]" open[45,91|46,50|89,90]/ text[91,96] attr[102,111|113,130|112,113|130,131]" attr[142,143|145,192|144,145|192,193]" open[96,195|97,101|193,194]/ text[195,200] attr[206,215|217,234|216,217|234,235]" attr[246,247|249,296|248,249|296,297]" open[200,299|201,205|297,298]/ text[299,304] attr[310,311|313,360|312,313|360,361]" open[304,363|305,309|361,362]/ text[363,368] attr[374,376|378,383|377,378|383,384]" attr[385,386|388,411|387,388|411,412]" open[368,414|369,373|412,413]/ text[414,419] attr[425,426|428,477|427,428|477,478]" open[419,480|420,424|478,479]/ text[480,485] attr[491,492|494,543|493,494|543,544]" open[485,546|486,490|544,545]/ text[546,551] open[551,554|552,553] text[554,561] attr[567,569|571,576|570,571|576,577]" attr[578,579|581,604|580,581|604,605]" open[561,607|562,566|605,606]/ text[607,612] close[612,616|614,615] text[616,621] attr[627,628|630,677|629,630|677,678]" open[621,680|622,626|678,679]/ text[680,681] close[681,687|683,686] text[687,688] end=688
```

## parses: tree

```
Document[0,688]
  childNodes: Element[0,687] name="svg" name[1,4] content[40,681] startTag[0,40] endTag[681,687]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,91] name="path" selfClosing name[46,50] content[91,91] startTag[45,91]
      attributes[0]: Attribute[51,61] name="id" value="test0" name[51,53] value[55,60]
      attributes[1]: Attribute[62,89] name="d" value="M 10,50 l 20,30 L 20,30" name[62,63] value[65,88]
    childNodes[2]: Text[91,96] value="\n    "
    childNodes[3]: Element[96,195] name="path" selfClosing name[97,101] content[195,195] startTag[96,195]
      attributes[0]: Attribute[102,131] name="transform" value="translate(10, 10)" name[102,111] value[113,130]
      attributes[1]: Attribute[142,193] name="d" value="M 10,50 c 20,30 40,50 60,70 C 20,30 40,50 60,70" name[142,143] value[145,192]
    childNodes[4]: Text[195,200] value="\n    "
    childNodes[5]: Element[200,299] name="path" selfClosing name[201,205] content[299,299] startTag[200,299]
      attributes[0]: Attribute[206,235] name="transform" value="translate(20, 20)" name[206,215] value[217,234]
      attributes[1]: Attribute[246,297] name="d" value="M 10,50 c 20,30 40,50 60,70 C 20,30 40,50 60,70" name[246,247] value[249,296]
    childNodes[6]: Text[299,304] value="\n    "
    childNodes[7]: Element[304,363] name="path" selfClosing name[305,309] content[363,363] startTag[304,363]
      attributes: Attribute[310,361] name="d" value="M 10,50 c 20,30 40,50 60,70 C 20,30 40,50 60,70" name[310,311] value[313,360]
    childNodes[8]: Text[363,368] value="\n    "
    childNodes[9]: Element[368,414] name="path" selfClosing name[369,373] content[414,414] startTag[368,414]
      attributes[0]: Attribute[374,384] name="id" value="test1" name[374,376] value[378,383]
      attributes[1]: Attribute[385,412] name="d" value="M 10,50 l 20,30 L 20,30" name[385,386] value[388,411]
    childNodes[10]: Text[414,419] value="\n    "
    childNodes[11]: Element[419,480] name="path" selfClosing name[420,424] content[480,480] startTag[419,480]
      attributes: Attribute[425,478] name="d" value="M 10,50 a 20,60 45 0,1 40,70 A 20,60 45 0,1 40,70" name[425,426] value[428,477]
    childNodes[12]: Text[480,485] value="\n    "
    childNodes[13]: Element[485,546] name="path" selfClosing name[486,490] content[546,546] startTag[485,546]
      attributes: Attribute[491,544] name="d" value="M 20,30 a 20,60 45 0,1 40,70 A 20,60 45 0,1 40,70" name[491,492] value[494,543]
    childNodes[14]: Text[546,551] value="\n    "
    childNodes[15]: Element[551,616] name="g" name[552,553] content[554,612] startTag[551,554] endTag[612,616]
      childNodes[0]: Text[554,561] value="\n      "
      childNodes[1]: Element[561,607] name="path" selfClosing name[562,566] content[607,607] startTag[561,607]
        attributes[0]: Attribute[567,577] name="id" value="test2" name[567,569] value[571,576]
        attributes[1]: Attribute[578,605] name="d" value="M 10,50 l 20,30 L 20,30" name[578,579] value[581,604]
      childNodes[2]: Text[607,612] value="\n    "
    childNodes[16]: Text[616,621] value="\n    "
    childNodes[17]: Element[621,680] name="path" selfClosing name[622,626] content[680,680] startTag[621,680]
      attributes: Attribute[627,678] name="d" value="M 10,50 c 20,30 40,50 60,70 C 20,30 40,50 60,70" name[627,628] value[630,677]
    childNodes[18]: Text[680,681] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path id="test0" d="M 10,50 l 20,30 L 20,30"/>
    <path
  transform="translate(10, 10)"
  d="M 10,50 c 20,30 40,50 60,70 C 20,30 40,50 60,70"
/>
    <path
  transform="translate(20, 20)"
  d="M 10,50 c 20,30 40,50 60,70 C 20,30 40,50 60,70"
/>
    <path d="M 10,50 c 20,30 40,50 60,70 C 20,30 40,50 60,70"/>
    <path id="test1" d="M 10,50 l 20,30 L 20,30"/>
    <path d="M 10,50 a 20,60 45 0,1 40,70 A 20,60 45 0,1 40,70"/>
    <path d="M 20,30 a 20,60 45 0,1 40,70 A 20,60 45 0,1 40,70"/>
    <g>
      <path id="test2" d="M 10,50 l 20,30 L 20,30"/>
    </g>
    <path d="M 10,50 c 20,30 40,50 60,70 C 20,30 40,50 60,70"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path id="test0" d="M 10,50 l 20,30 L 20,30"/>
    <path transform="translate(10, 10)" d="M 10,50 c 20,30 40,50 60,70 C 20,30 40,50 60,70"/>
    <path transform="translate(20, 20)" d="M 10,50 c 20,30 40,50 60,70 C 20,30 40,50 60,70"/>
    <path d="M 10,50 c 20,30 40,50 60,70 C 20,30 40,50 60,70"/>
    <path id="test1" d="M 10,50 l 20,30 L 20,30"/>
    <path d="M 10,50 a 20,60 45 0,1 40,70 A 20,60 45 0,1 40,70"/>
    <path d="M 20,30 a 20,60 45 0,1 40,70 A 20,60 45 0,1 40,70"/>
    <g>
      <path id="test2" d="M 10,50 l 20,30 L 20,30"/>
    </g>
    <path d="M 10,50 c 20,30 40,50 60,70 C 20,30 40,50 60,70"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgPathData":true,"cleanupSvgStructure":true,"sortAttributes":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M10 50l20 30-10-50" id="test0"/><path d="M10 50c20 30 40 50 60 70-50-90-30-70-10-50" transform="translate(10 10)"/><path d="M10 50c20 30 40 50 60 70-50-90-30-70-10-50" transform="translate(20 20)"/><path d="M10 50c20 30 40 50 60 70-50-90-30-70-10-50"/><path d="M10 50l20 30-10-50" id="test1"/><path d="M10 50a20 60 45 0140 70 20 60 45 01-10-50"/><path d="M20 30a20 60 45 0140 70 20 60 45 01-20-30"/><path d="M10 50l20 30-10-50" id="test2"/><path d="M10 50c20 30 40 50 60 70-50-90-30-70-10-50"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path id="test0" d="M 10,50 l 20,30 L 20,30"/>
    <path transform="translate(10, 10)"
          d="M 10,50 c 20,30 40,50 60,70 C 20,30 40,50 60,70"/>
    <path transform="translate(20, 20)"
          d="M 10,50 c 20,30 40,50 60,70 C 20,30 40,50 60,70"/>
    <path d="M 10,50 c 20,30 40,50 60,70 C 20,30 40,50 60,70"/>
    <path id="test1" d="M 10,50 l 20,30 L 20,30"/>
    <path d="M 10,50 a 20,60 45 0,1 40,70 A 20,60 45 0,1 40,70"/>
    <path d="M 20,30 a 20,60 45 0,1 40,70 A 20,60 45 0,1 40,70"/>
    <g>
      <path id="test2" d="M 10,50 l 20,30 L 20,30"/>
    </g>
    <path d="M 10,50 c 20,30 40,50 60,70 C 20,30 40,50 60,70"/>
</svg>

```
