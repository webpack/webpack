## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,62|48,49|62,63]" open[0,64|1,4] text[64,69] open[69,76|70,75] text[76,122] close[122,130|124,129] text[130,135] attr[145,147|149,155|148,149|155,156]" attr[157,170|172,189|171,172|189,190]" open[135,191|136,144] text[191,200] attr[208,210|212,214|211,212|214,215]" attr[216,218|220,222|219,220|222,223]" attr[224,225|227,229|226,227|229,230]" open[200,232|201,207|230,231]/ text[232,237] close[237,248|239,247] text[248,253] attr[259,268|270,282|269,270|282,283]" attr[284,288|290,293|289,290|293,294]" attr[295,296|298,320|297,298|320,321]" open[253,323|254,258|321,322]/ text[323,328] attr[334,343|345,357|344,345|357,358]" attr[359,363|365,368|364,365|368,369]" attr[370,371|373,399|372,373|399,400]" open[328,402|329,333|400,401]/ text[402,407] attr[413,418|420,442|419,420|442,443]" attr[444,448|450,453|449,450|453,454]" attr[455,456|458,482|457,458|482,483]" open[407,485|408,412|483,484]/ text[485,490] attr[496,501|503,525|502,503|525,526]" attr[527,531|533,536|532,533|536,537]" attr[538,539|541,569|540,541|569,570]" open[490,572|491,495|570,571]/ text[572,577] attr[583,588|590,592|589,590|592,593]" attr[594,598|600,603|599,600|603,604]" attr[605,606|608,632|607,608|632,633]" open[577,635|578,582|633,634]/ text[635,640] attr[646,651|653,655|652,653|655,656]" attr[657,661|663,666|662,663|666,667]" attr[668,669|671,699|670,671|699,700]" open[640,702|641,645|700,701]/ text[702,707] attr[713,718|720,741|719,720|741,742]" attr[743,747|749,752|748,749|752,753]" attr[754,755|757,781|756,757|781,782]" open[707,784|708,712|782,783]/ text[784,789] attr[795,800|802,823|801,802|823,824]" attr[825,829|831,834|830,831|834,835]" attr[836,837|839,867|838,839|867,868]" open[789,870|790,794|868,869]/ text[870,871] close[871,877|873,876] text[877,878] end=878
```

## parses: tree

```
Document[0,878]
  childNodes: Element[0,877] name="svg" name[1,4] content[64,871] startTag[0,64] endTag[871,877]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,63] name="viewBox" value="-5 -5 400 400" name[40,47] value[49,62]
    childNodes[0]: Text[64,69] value="\n    "
    childNodes[1]: Element[69,130] name="style" name[70,75] content[76,122] startTag[69,76] endTag[122,130]
      childNodes: Text[76,122] value="\n        path.lg{clip-path:url(#myClip);}\n    "
    childNodes[2]: Text[130,135] value="\n    "
    childNodes[3]: Element[135,248] name="clipPath" name[136,144] content[191,237] startTag[135,191] endTag[237,248]
      attributes[0]: Attribute[145,156] name="id" value="myClip" name[145,147] value[149,155]
      attributes[1]: Attribute[157,190] name="clipPathUnits" value="objectBoundingBox" name[157,170] value[172,189]
      childNodes[0]: Text[191,200] value="\n        "
      childNodes[1]: Element[200,232] name="circle" selfClosing name[201,207] content[232,232] startTag[200,232]
        attributes[0]: Attribute[208,215] name="cx" value=".5" name[208,210] value[212,214]
        attributes[1]: Attribute[216,223] name="cy" value=".5" name[216,218] value[220,222]
        attributes[2]: Attribute[224,230] name="r" value=".5" name[224,225] value[227,229]
      childNodes[2]: Text[232,237] value="\n    "
    childNodes[4]: Text[248,253] value="\n    "
    childNodes[5]: Element[253,323] name="path" selfClosing name[254,258] content[323,323] startTag[253,323]
      attributes[0]: Attribute[259,283] name="clip-path" value="url(#myClip)" name[259,268] value[270,282]
      attributes[1]: Attribute[284,294] name="fill" value="red" name[284,288] value[290,293]
      attributes[2]: Attribute[295,321] name="d" value="M 0 0 H 100 V 80 H 0 z" name[295,296] value[298,320]
    childNodes[6]: Text[323,328] value="\n    "
    childNodes[7]: Element[328,402] name="path" selfClosing name[329,333] content[402,402] startTag[328,402]
      attributes[0]: Attribute[334,358] name="clip-path" value="url(#myClip)" name[334,343] value[345,357]
      attributes[1]: Attribute[359,369] name="fill" value="red" name[359,363] value[365,368]
      attributes[2]: Attribute[370,400] name="d" value="M 200 0 H 300 V 80 H 200 z" name[370,371] value[373,399]
    childNodes[8]: Text[402,407] value="\n    "
    childNodes[9]: Element[407,485] name="path" selfClosing name[408,412] content[485,485] startTag[407,485]
      attributes[0]: Attribute[413,443] name="style" value="clip-path:url(#myClip)" name[413,418] value[420,442]
      attributes[1]: Attribute[444,454] name="fill" value="red" name[444,448] value[450,453]
      attributes[2]: Attribute[455,483] name="d" value="M 0 100 h 100 v 80 H 0 z" name[455,456] value[458,482]
    childNodes[10]: Text[485,490] value="\n    "
    childNodes[11]: Element[490,572] name="path" selfClosing name[491,495] content[572,572] startTag[490,572]
      attributes[0]: Attribute[496,526] name="style" value="clip-path:url(#myClip)" name[496,501] value[503,525]
      attributes[1]: Attribute[527,537] name="fill" value="red" name[527,531] value[533,536]
      attributes[2]: Attribute[538,570] name="d" value="M 200 100 H 300 v 80 H 200 z" name[538,539] value[541,569]
    childNodes[12]: Text[572,577] value="\n    "
    childNodes[13]: Element[577,635] name="path" selfClosing name[578,582] content[635,635] startTag[577,635]
      attributes[0]: Attribute[583,593] name="class" value="lg" name[583,588] value[590,592]
      attributes[1]: Attribute[594,604] name="fill" value="red" name[594,598] value[600,603]
      attributes[2]: Attribute[605,633] name="d" value="M 0 200 h 100 v 80 H 0 z" name[605,606] value[608,632]
    childNodes[14]: Text[635,640] value="\n    "
    childNodes[15]: Element[640,702] name="path" selfClosing name[641,645] content[702,702] startTag[640,702]
      attributes[0]: Attribute[646,656] name="class" value="lg" name[646,651] value[653,655]
      attributes[1]: Attribute[657,667] name="fill" value="red" name[657,661] value[663,666]
      attributes[2]: Attribute[668,700] name="d" value="M 200 200 H 300 v 80 H 200 z" name[668,669] value[671,699]
    childNodes[16]: Text[702,707] value="\n    "
    childNodes[17]: Element[707,784] name="path" selfClosing name[708,712] content[784,784] startTag[707,784]
      attributes[0]: Attribute[713,742] name="style" value="clip-path:circle(25%)" name[713,718] value[720,741]
      attributes[1]: Attribute[743,753] name="fill" value="red" name[743,747] value[749,752]
      attributes[2]: Attribute[754,782] name="d" value="M 0 300 h 100 v 80 H 0 z" name[754,755] value[757,781]
    childNodes[18]: Text[784,789] value="\n    "
    childNodes[19]: Element[789,870] name="path" selfClosing name[790,794] content[870,870] startTag[789,870]
      attributes[0]: Attribute[795,824] name="style" value="clip-path:circle(25%)" name[795,800] value[802,823]
      attributes[1]: Attribute[825,835] name="fill" value="red" name[825,829] value[831,834]
      attributes[2]: Attribute[836,868] name="d" value="M 200 300 H 300 v 80 H 200 z" name[836,837] value[839,867]
    childNodes[20]: Text[870,871] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5 -5 400 400">
    <style>
        path.lg{clip-path:url(#myClip);}
    </style>
    <clipPath id="myClip" clipPathUnits="objectBoundingBox">
        <circle cx=".5" cy=".5" r=".5"/>
    </clipPath>
    <path clip-path="url(#myClip)" fill="red" d="M 0 0 H 100 V 80 H 0 z"/>
    <path clip-path="url(#myClip)" fill="red" d="M 200 0 H 300 V 80 H 200 z"/>
    <path style="clip-path:url(#myClip)" fill="red" d="M 0 100 h 100 v 80 H 0 z"/>
    <path
  style="clip-path:url(#myClip)" fill="red" d="M 200 100 H 300 v 80 H 200 z"
/>
    <path class="lg" fill="red" d="M 0 200 h 100 v 80 H 0 z"/>
    <path class="lg" fill="red" d="M 200 200 H 300 v 80 H 200 z"/>
    <path style="clip-path:circle(25%)" fill="red" d="M 0 300 h 100 v 80 H 0 z"/>
    <path
  style="clip-path:circle(25%)" fill="red" d="M 200 300 H 300 v 80 H 200 z"
/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true,"sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg viewBox="-5 -5 400 400" xmlns="http://www.w3.org/2000/svg"><style>path.lg{clip-path:url(#myClip)}</style><clipPath clipPathUnits="objectBoundingBox" id="myClip"><circle cx=".5" cy=".5" r=".5"/></clipPath><path d="M0 0h100v80H0z" fill="red" clip-path="url(#myClip)"/><path d="M200 0h100v80h-100z" fill="red" clip-path="url(#myClip)"/><path d="M0 100h100v80H0z" fill="red" style="clip-path:url(#myClip)"/><path d="M200 100h100v80h-100z" fill="red" style="clip-path:url(#myClip)"/><path d="M0 200h100v80H0z" fill="red" class="lg"/><path d="M200 200h100v80h-100z" fill="red" class="lg"/><path d="M0 300h100v80H0z" fill="red" style="clip-path:circle(25%)"/><path d="M200 300h100v80h-100z" fill="red" style="clip-path:circle(25%)"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5 -5 400 400">
    <style>
        path.lg{clip-path:url(#myClip);}
    </style>
    <clipPath id="myClip" clipPathUnits="objectBoundingBox">
        <circle cx=".5" cy=".5" r=".5"/>
    </clipPath>
    <path clip-path="url(#myClip)" fill="red" d="M 0 0 H 100 V 80 H 0 z"/>
    <path clip-path="url(#myClip)" fill="red" d="M 200 0 H 300 V 80 H 200 z"/>
    <path style="clip-path:url(#myClip)" fill="red" d="M 0 100 h 100 v 80 H 0 z"/>
    <path style="clip-path:url(#myClip)" fill="red" d="M 200 100 H 300 v 80 H 200 z"/>
    <path class="lg" fill="red" d="M 0 200 h 100 v 80 H 0 z"/>
    <path class="lg" fill="red" d="M 200 200 H 300 v 80 H 200 z"/>
    <path style="clip-path:circle(25%)" fill="red" d="M 0 300 h 100 v 80 H 0 z"/>
    <path style="clip-path:circle(25%)" fill="red" d="M 200 300 H 300 v 80 H 200 z"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5 -5 400 400">
    <style>
        path.lg{clip-path:url(#myClip);}
    </style>
    <clipPath id="myClip" clipPathUnits="objectBoundingBox">
        <circle cx=".5" cy=".5" r=".5"/>
    </clipPath>
    <path clip-path="url(#myClip)" fill="red" d="M 0 0 H 100 V 80 H 0 z"/>
    <path clip-path="url(#myClip)" fill="red" d="M 200 0 H 300 V 80 H 200 z"/>
    <path style="clip-path:url(#myClip)" fill="red" d="M 0 100 h 100 v 80 H 0 z"/>
    <path style="clip-path:url(#myClip)" fill="red" d="M 200 100 H 300 v 80 H 200 z"/>
    <path class="lg" fill="red" d="M 0 200 h 100 v 80 H 0 z"/>
    <path class="lg" fill="red" d="M 200 200 H 300 v 80 H 200 z"/>
    <path style="clip-path:circle(25%)" fill="red" d="M 0 300 h 100 v 80 H 0 z"/>
    <path style="clip-path:circle(25%)" fill="red" d="M 200 300 H 300 v 80 H 200 z"/>
</svg>

```
