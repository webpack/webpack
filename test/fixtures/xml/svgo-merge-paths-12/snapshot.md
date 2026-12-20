## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,62|48,49|62,63]" open[0,64|1,4] text[64,69] open[69,76|70,75] text[76,115] close[115,123|117,122] text[123,128] attr[134,136|138,142|137,138|142,143]" attr[144,160|162,179|161,162|179,180]" open[128,181|129,133] text[181,190] attr[196,200|202,207|201,202|207,208]" attr[209,210|212,213|211,212|213,214]" attr[215,216|218,219|217,218|219,220]" attr[221,226|228,232|227,228|232,233]" attr[234,240|242,246|241,242|246,247]" open[190,249|191,195|247,248]/ text[249,258] attr[266,270|272,277|271,272|277,278]" attr[279,281|283,285|282,283|285,286]" attr[287,289|291,293|290,291|293,294]" attr[295,296|298,300|297,298|300,301]" open[258,303|259,265|301,302]/ text[303,308] close[308,315|310,314] text[315,320] attr[326,330|332,342|331,332|342,343]" attr[344,348|350,353|349,350|353,354]" attr[355,356|358,380|357,358|380,381]" open[320,383|321,325|381,382]/ text[383,388] attr[394,398|400,410|399,400|410,411]" attr[412,416|418,421|417,418|421,422]" attr[423,424|426,452|425,426|452,453]" open[388,455|389,393|453,454]/ text[455,460] attr[466,471|473,488|472,473|488,489]" attr[490,494|496,499|495,496|499,500]" attr[501,502|504,528|503,504|528,529]" open[460,531|461,465|529,530]/ text[531,536] attr[542,547|549,564|548,549|564,565]" attr[566,570|572,575|571,572|575,576]" attr[577,578|580,608|579,580|608,609]" open[536,611|537,541|609,610]/ text[611,616] attr[622,627|629,631|628,629|631,632]" attr[633,637|639,642|638,639|642,643]" attr[644,645|647,671|646,647|671,672]" open[616,674|617,621|672,673]/ text[674,679] attr[685,690|692,694|691,692|694,695]" attr[696,700|702,705|701,702|705,706]" attr[707,708|710,738|709,710|738,739]" open[679,741|680,684|739,740]/ text[741,746] attr[752,757|759,818|758,759|818,819]" attr[820,824|826,829|825,826|829,830]" attr[831,832|834,858|833,834|858,859]" open[746,861|747,751|859,860]/ text[861,866] attr[872,877|879,938|878,879|938,939]" attr[940,944|946,949|945,946|949,950]" attr[951,952|954,982|953,954|982,983]" open[866,985|867,871|983,984]/ text[985,986] close[986,992|988,991] text[992,993] end=993
```

## parses: tree

```
Document[0,993]
  childNodes: Element[0,992] name="svg" name[1,4] content[64,986] startTag[0,64] endTag[986,992]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,63] name="viewBox" value="-5 -5 400 400" name[40,47] value[49,62]
    childNodes[0]: Text[64,69] value="\n    "
    childNodes[1]: Element[69,123] name="style" name[70,75] content[76,115] startTag[69,76] endTag[115,123]
      childNodes: Text[76,115] value="\n        path.lg{mask:url(#mask);}\n    "
    childNodes[2]: Text[123,128] value="\n    "
    childNodes[3]: Element[128,315] name="mask" name[129,133] content[181,308] startTag[128,181] endTag[308,315]
      attributes[0]: Attribute[134,143] name="id" value="mask" name[134,136] value[138,142]
      attributes[1]: Attribute[144,180] name="maskContentUnits" value="objectBoundingBox" name[144,160] value[162,179]
      childNodes[0]: Text[181,190] value="\n        "
      childNodes[1]: Element[190,249] name="rect" selfClosing name[191,195] content[249,249] startTag[190,249]
        attributes[0]: Attribute[196,208] name="fill" value="white" name[196,200] value[202,207]
        attributes[1]: Attribute[209,214] name="x" value="0" name[209,210] value[212,213]
        attributes[2]: Attribute[215,220] name="y" value="0" name[215,216] value[218,219]
        attributes[3]: Attribute[221,233] name="width" value="100%" name[221,226] value[228,232]
        attributes[4]: Attribute[234,247] name="height" value="100%" name[234,240] value[242,246]
      childNodes[2]: Text[249,258] value="\n        "
      childNodes[3]: Element[258,303] name="circle" selfClosing name[259,265] content[303,303] startTag[258,303]
        attributes[0]: Attribute[266,278] name="fill" value="black" name[266,270] value[272,277]
        attributes[1]: Attribute[279,286] name="cx" value=".5" name[279,281] value[283,285]
        attributes[2]: Attribute[287,294] name="cy" value=".5" name[287,289] value[291,293]
        attributes[3]: Attribute[295,301] name="r" value=".5" name[295,296] value[298,300]
      childNodes[4]: Text[303,308] value="\n    "
    childNodes[4]: Text[315,320] value="\n    "
    childNodes[5]: Element[320,383] name="path" selfClosing name[321,325] content[383,383] startTag[320,383]
      attributes[0]: Attribute[326,343] name="mask" value="url(#mask)" name[326,330] value[332,342]
      attributes[1]: Attribute[344,354] name="fill" value="red" name[344,348] value[350,353]
      attributes[2]: Attribute[355,381] name="d" value="M 0 0 H 100 V 80 H 0 z" name[355,356] value[358,380]
    childNodes[6]: Text[383,388] value="\n    "
    childNodes[7]: Element[388,455] name="path" selfClosing name[389,393] content[455,455] startTag[388,455]
      attributes[0]: Attribute[394,411] name="mask" value="url(#mask)" name[394,398] value[400,410]
      attributes[1]: Attribute[412,422] name="fill" value="red" name[412,416] value[418,421]
      attributes[2]: Attribute[423,453] name="d" value="M 200 0 H 300 V 80 H 200 z" name[423,424] value[426,452]
    childNodes[8]: Text[455,460] value="\n    "
    childNodes[9]: Element[460,531] name="path" selfClosing name[461,465] content[531,531] startTag[460,531]
      attributes[0]: Attribute[466,489] name="style" value="mask:url(#mask)" name[466,471] value[473,488]
      attributes[1]: Attribute[490,500] name="fill" value="red" name[490,494] value[496,499]
      attributes[2]: Attribute[501,529] name="d" value="M 0 100 h 100 v 80 H 0 z" name[501,502] value[504,528]
    childNodes[10]: Text[531,536] value="\n    "
    childNodes[11]: Element[536,611] name="path" selfClosing name[537,541] content[611,611] startTag[536,611]
      attributes[0]: Attribute[542,565] name="style" value="mask:url(#mask)" name[542,547] value[549,564]
      attributes[1]: Attribute[566,576] name="fill" value="red" name[566,570] value[572,575]
      attributes[2]: Attribute[577,609] name="d" value="M 200 100 H 300 v 80 H 200 z" name[577,578] value[580,608]
    childNodes[12]: Text[611,616] value="\n    "
    childNodes[13]: Element[616,674] name="path" selfClosing name[617,621] content[674,674] startTag[616,674]
      attributes[0]: Attribute[622,632] name="class" value="lg" name[622,627] value[629,631]
      attributes[1]: Attribute[633,643] name="fill" value="red" name[633,637] value[639,642]
      attributes[2]: Attribute[644,672] name="d" value="M 0 200 h 100 v 80 H 0 z" name[644,645] value[647,671]
    childNodes[14]: Text[674,679] value="\n    "
    childNodes[15]: Element[679,741] name="path" selfClosing name[680,684] content[741,741] startTag[679,741]
      attributes[0]: Attribute[685,695] name="class" value="lg" name[685,690] value[692,694]
      attributes[1]: Attribute[696,706] name="fill" value="red" name[696,700] value[702,705]
      attributes[2]: Attribute[707,739] name="d" value="M 200 200 H 300 v 80 H 200 z" name[707,708] value[710,738]
    childNodes[16]: Text[741,746] value="\n    "
    childNodes[17]: Element[746,861] name="path" selfClosing name[747,751] content[861,861] startTag[746,861]
      attributes[0]: Attribute[752,819] name="style" value="mask-image: linear-gradient(to left top,black, transparent)" name[752,757] value[759,818]
      attributes[1]: Attribute[820,830] name="fill" value="red" name[820,824] value[826,829]
      attributes[2]: Attribute[831,859] name="d" value="M 0 300 h 100 v 80 H 0 z" name[831,832] value[834,858]
    childNodes[18]: Text[861,866] value="\n    "
    childNodes[19]: Element[866,985] name="path" selfClosing name[867,871] content[985,985] startTag[866,985]
      attributes[0]: Attribute[872,939] name="style" value="mask-image: linear-gradient(to left top,black, transparent)" name[872,877] value[879,938]
      attributes[1]: Attribute[940,950] name="fill" value="red" name[940,944] value[946,949]
      attributes[2]: Attribute[951,983] name="d" value="M 200 300 H 300 v 80 H 200 z" name[951,952] value[954,982]
    childNodes[20]: Text[985,986] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5 -5 400 400">
    <style>
        path.lg{mask:url(#mask);}
    </style>
    <mask id="mask" maskContentUnits="objectBoundingBox">
        <rect fill="white" x="0" y="0" width="100%" height="100%"/>
        <circle fill="black" cx=".5" cy=".5" r=".5"/>
    </mask>
    <path mask="url(#mask)" fill="red" d="M 0 0 H 100 V 80 H 0 z"/>
    <path mask="url(#mask)" fill="red" d="M 200 0 H 300 V 80 H 200 z"/>
    <path style="mask:url(#mask)" fill="red" d="M 0 100 h 100 v 80 H 0 z"/>
    <path style="mask:url(#mask)" fill="red" d="M 200 100 H 300 v 80 H 200 z"/>
    <path class="lg" fill="red" d="M 0 200 h 100 v 80 H 0 z"/>
    <path class="lg" fill="red" d="M 200 200 H 300 v 80 H 200 z"/>
    <path
  style="mask-image: linear-gradient(to left top,black, transparent)" fill="red"
  d="M 0 300 h 100 v 80 H 0 z"
/>
    <path
  style="mask-image: linear-gradient(to left top,black, transparent)" fill="red"
  d="M 200 300 H 300 v 80 H 200 z"
/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgColors":true,"shortenSvgPathData":true,"sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg viewBox="-5 -5 400 400" xmlns="http://www.w3.org/2000/svg"><style>path.lg{mask:url(#mask)}</style><mask id="mask" maskContentUnits="objectBoundingBox"><rect fill="#fff" height="100%" width="100%" x="0" y="0"/><circle fill="#000" cx=".5" cy=".5" r=".5"/></mask><path fill="red" d="M0 0h100v80H0z" mask="url(#mask)"/><path fill="red" d="M200 0h100v80h-100z" mask="url(#mask)"/><path fill="red" d="M0 100h100v80H0z" style="mask:url(#mask)"/><path fill="red" d="M200 100h100v80h-100z" style="mask:url(#mask)"/><path fill="red" d="M0 200h100v80H0z" class="lg"/><path fill="red" d="M200 200h100v80h-100z" class="lg"/><path fill="red" d="M0 300h100v80H0z" style="mask-image:linear-gradient(to left top,#000,#0000)"/><path fill="red" d="M200 300h100v80h-100z" style="mask-image:linear-gradient(to left top,#000,#0000)"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5 -5 400 400">
    <style>
        path.lg{mask:url(#mask);}
    </style>
    <mask id="mask" maskContentUnits="objectBoundingBox">
        <rect fill="white" x="0" y="0" width="100%" height="100%"/>
        <circle fill="black" cx=".5" cy=".5" r=".5"/>
    </mask>
    <path mask="url(#mask)" fill="red" d="M 0 0 H 100 V 80 H 0 z"/>
    <path mask="url(#mask)" fill="red" d="M 200 0 H 300 V 80 H 200 z"/>
    <path style="mask:url(#mask)" fill="red" d="M 0 100 h 100 v 80 H 0 z"/>
    <path style="mask:url(#mask)" fill="red" d="M 200 100 H 300 v 80 H 200 z"/>
    <path class="lg" fill="red" d="M 0 200 h 100 v 80 H 0 z"/>
    <path class="lg" fill="red" d="M 200 200 H 300 v 80 H 200 z"/>
    <path style="mask-image: linear-gradient(to left top,black, transparent)" fill="red" d="M 0 300 h 100 v 80 H 0 z"/>
    <path style="mask-image: linear-gradient(to left top,black, transparent)" fill="red" d="M 200 300 H 300 v 80 H 200 z"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5 -5 400 400">
    <style>
        path.lg{mask:url(#mask);}
    </style>
    <mask id="mask" maskContentUnits="objectBoundingBox">
        <rect fill="white" x="0" y="0" width="100%" height="100%"/>
        <circle fill="black" cx=".5" cy=".5" r=".5"/>
    </mask>
    <path mask="url(#mask)" fill="red" d="M 0 0 H 100 V 80 H 0 z"/>
    <path mask="url(#mask)" fill="red" d="M 200 0 H 300 V 80 H 200 z"/>
    <path style="mask:url(#mask)" fill="red" d="M 0 100 h 100 v 80 H 0 z"/>
    <path style="mask:url(#mask)" fill="red" d="M 200 100 H 300 v 80 H 200 z"/>
    <path class="lg" fill="red" d="M 0 200 h 100 v 80 H 0 z"/>
    <path class="lg" fill="red" d="M 200 200 H 300 v 80 H 200 z"/>
    <path style="mask-image: linear-gradient(to left top,black, transparent)" fill="red" d="M 0 300 h 100 v 80 H 0 z"/>
    <path style="mask-image: linear-gradient(to left top,black, transparent)" fill="red" d="M 200 300 H 300 v 80 H 200 z"/>
</svg>

```
