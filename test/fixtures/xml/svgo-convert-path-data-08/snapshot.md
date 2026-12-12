## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,52|54,87|53,54|87,88]" open[45,90|46,50|88,89]/ text[90,95] attr[101,102|104,154|103,104|154,155]" open[95,157|96,100|155,156]/ text[157,162] attr[168,169|171,221|170,171|221,222]" open[162,224|163,167|222,223]/ text[224,229] attr[235,236|238,280|237,238|280,281]" open[229,283|230,234|281,282]/ text[283,288] attr[294,295|297,322|296,297|322,323]" open[288,325|289,293|323,324]/ text[325,330] attr[336,337|339,373|338,339|373,374]" open[330,376|331,335|374,375]/ text[376,381] attr[387,388|390,424|389,390|424,425]" open[381,427|382,386|425,426]/ text[427,432] attr[438,439|441,484|440,441|484,485]" open[432,487|433,437|485,486]/ text[487,492] attr[498,499|501,544|500,501|544,545]" open[492,547|493,497|545,546]/ text[547,552] attr[558,559|561,578|560,561|578,579]" open[552,581|553,557|579,580]/ text[581,586] attr[592,593|595,624|594,595|624,625]" open[586,627|587,591|625,626]/ text[627,632] attr[638,639|641,670|640,641|670,671]" open[632,673|633,637|671,672]/ text[673,678] attr[684,685|687,784|686,687|784,785]" open[678,787|679,683|785,786]/ text[787,788] close[788,794|790,793] text[794,795] end=795
```

## parses: tree

```
Document[0,795]
  childNodes: Element[0,794] name="svg" name[1,4] content[40,788] startTag[0,40] endTag[788,794]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,90] name="path" selfClosing name[46,50] content[90,90] startTag[45,90]
      attributes: Attribute[51,88] name="d" value="M100,200 C200,200 300,200 400,200" name[51,52] value[54,87]
    childNodes[2]: Text[90,95] value="\n    "
    childNodes[3]: Element[95,157] name="path" selfClosing name[96,100] content[157,157] startTag[95,157]
      attributes: Attribute[101,155] name="d" value="M100,200 C100,200 250,200 250,200 S300,200 400,200" name[101,102] value[104,154]
    childNodes[4]: Text[157,162] value="\n    "
    childNodes[5]: Element[162,224] name="path" selfClosing name[163,167] content[224,224] startTag[162,224]
      attributes: Attribute[168,222] name="d" value="M100,200 C100,200 250,200 250,200 S300,300 400,210" name[168,169] value[171,221]
    childNodes[6]: Text[224,229] value="\n    "
    childNodes[7]: Element[229,283] name="path" selfClosing name[230,234] content[283,283] startTag[229,283]
      attributes: Attribute[235,281] name="d" value="M100,200 S250,250 250,250 S400,250 500,250" name[235,236] value[238,280]
    childNodes[8]: Text[283,288] value="\n    "
    childNodes[9]: Element[288,325] name="path" selfClosing name[289,293] content[325,325] startTag[288,325]
      attributes: Attribute[294,323] name="d" value="M100,200 Q200,200 300,200" name[294,295] value[297,322]
    childNodes[10]: Text[325,330] value="\n    "
    childNodes[11]: Element[330,376] name="path" selfClosing name[331,335] content[376,376] startTag[330,376]
      attributes: Attribute[336,374] name="d" value="M100,200 Q400,200 600,200 T800,200" name[336,337] value[339,373]
    childNodes[12]: Text[376,381] value="\n    "
    childNodes[13]: Element[381,427] name="path" selfClosing name[382,386] content[427,427] startTag[381,427]
      attributes: Attribute[387,425] name="d" value="M100,200 Q400,200 600,200 T800,300" name[387,388] value[390,424]
    childNodes[14]: Text[427,432] value="\n    "
    childNodes[15]: Element[432,487] name="path" selfClosing name[433,437] content[487,487] startTag[432,487]
      attributes: Attribute[438,485] name="d" value="M100,200 Q200,200 200,300 T200,500 T300,500" name[438,439] value[441,484]
    childNodes[16]: Text[487,492] value="\n    "
    childNodes[17]: Element[492,547] name="path" selfClosing name[493,497] content[547,547] startTag[492,547]
      attributes: Attribute[498,545] name="d" value="M100,200 Q400,200 600,200 T800,200 T900,300" name[498,499] value[501,544]
    childNodes[18]: Text[547,552] value="\n    "
    childNodes[19]: Element[552,581] name="path" selfClosing name[553,557] content[581,581] startTag[552,581]
      attributes: Attribute[558,579] name="d" value="M100,200 T800,300" name[558,559] value[561,578]
    childNodes[20]: Text[581,586] value="\n    "
    childNodes[21]: Element[586,627] name="path" selfClosing name[587,591] content[627,627] startTag[586,627]
      attributes: Attribute[592,625] name="d" value="M100,200 A0,150 0 0,0 150,150" name[592,593] value[595,624]
    childNodes[22]: Text[627,632] value="\n    "
    childNodes[23]: Element[632,673] name="path" selfClosing name[633,637] content[673,673] startTag[632,673]
      attributes: Attribute[638,671] name="d" value="M100,200 A150,0 0 0,0 150,150" name[638,639] value[641,670]
    childNodes[24]: Text[673,678] value="\n    "
    childNodes[25]: Element[678,787] name="path" selfClosing name[679,683] content[787,787] startTag[678,787]
      attributes: Attribute[684,785] name="d" value="M100,200 c-2.5 10.5-4 21-4 32 0 64 63.5 128 127.5 128s32.5 0 96.5 0 128-64 128-128-64-128-128-128" name[684,685] value[687,784]
    childNodes[26]: Text[787,788] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path d="M100,200 C200,200 300,200 400,200"/>
    <path d="M100,200 C100,200 250,200 250,200 S300,200 400,200"/>
    <path d="M100,200 C100,200 250,200 250,200 S300,300 400,210"/>
    <path d="M100,200 S250,250 250,250 S400,250 500,250"/>
    <path d="M100,200 Q200,200 300,200"/>
    <path d="M100,200 Q400,200 600,200 T800,200"/>
    <path d="M100,200 Q400,200 600,200 T800,300"/>
    <path d="M100,200 Q200,200 200,300 T200,500 T300,500"/>
    <path d="M100,200 Q400,200 600,200 T800,200 T900,300"/>
    <path d="M100,200 T800,300"/>
    <path d="M100,200 A0,150 0 0,0 150,150"/>
    <path d="M100,200 A150,0 0 0,0 150,150"/>
    <path
  d="M100,200 c-2.5 10.5-4 21-4 32 0 64 63.5 128 127.5 128s32.5 0 96.5 0 128-64 128-128-64-128-128-128"
/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M100 200c100 0 200 0 300 0"/><path d="M100 200s150 0 150 0 50 0 150 0"/><path d="M100 200s150 0 150 0 50 100 150 10"/><path d="M100 200s150 50 150 50 150 0 250 0"/><path d="M100 200q100 0 200 0"/><path d="M100 200q300 0 500 0t200 0"/><path d="M100 200q300 0 500 0t200 100"/><path d="M100 200q100 0 100 100t0 200 100 0"/><path d="M100 200q300 0 500 0t200 0 100 100"/><path d="M100 200t700 100"/><path d="M100 200a0 150 0 0050-50"/><path d="M100 200a150 0 0 0050-50"/><path d="M100 200c-2.5 10.5-4 21-4 32 0 64 63.5 128 127.5 128s32.5 0 96.5 0 128-64 128-128-64-128-128-128"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path d="M100,200 C200,200 300,200 400,200"/>
    <path d="M100,200 C100,200 250,200 250,200 S300,200 400,200"/>
    <path d="M100,200 C100,200 250,200 250,200 S300,300 400,210"/>
    <path d="M100,200 S250,250 250,250 S400,250 500,250"/>
    <path d="M100,200 Q200,200 300,200"/>
    <path d="M100,200 Q400,200 600,200 T800,200"/>
    <path d="M100,200 Q400,200 600,200 T800,300"/>
    <path d="M100,200 Q200,200 200,300 T200,500 T300,500"/>
    <path d="M100,200 Q400,200 600,200 T800,200 T900,300"/>
    <path d="M100,200 T800,300"/>
    <path d="M100,200 A0,150 0 0,0 150,150"/>
    <path d="M100,200 A150,0 0 0,0 150,150"/>
    <path d="M100,200 c-2.5 10.5-4 21-4 32 0 64 63.5 128 127.5 128s32.5 0 96.5 0 128-64 128-128-64-128-128-128"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path d="M100,200 C200,200 300,200 400,200"/>
    <path d="M100,200 C100,200 250,200 250,200 S300,200 400,200"/>
    <path d="M100,200 C100,200 250,200 250,200 S300,300 400,210"/>
    <path d="M100,200 S250,250 250,250 S400,250 500,250"/>
    <path d="M100,200 Q200,200 300,200"/>
    <path d="M100,200 Q400,200 600,200 T800,200"/>
    <path d="M100,200 Q400,200 600,200 T800,300"/>
    <path d="M100,200 Q200,200 200,300 T200,500 T300,500"/>
    <path d="M100,200 Q400,200 600,200 T800,200 T900,300"/>
    <path d="M100,200 T800,300"/>
    <path d="M100,200 A0,150 0 0,0 150,150"/>
    <path d="M100,200 A150,0 0 0,0 150,150"/>
    <path d="M100,200 c-2.5 10.5-4 21-4 32 0 64 63.5 128 127.5 128s32.5 0 96.5 0 128-64 128-128-64-128-128-128"/>
</svg>

```
