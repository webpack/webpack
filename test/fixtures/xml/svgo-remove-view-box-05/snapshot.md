## tokenizes: tokens

```
attr[5,10|12,15|11,12|15,16]" attr[17,23|25,28|24,25|28,29]" attr[30,37|39,50|38,39|50,51]" attr[52,57|59,85|58,59|85,86]" attr[87,98|100,128|99,100|128,129]" open[0,130|1,4] text[130,133] open[133,139|134,138] text[139,144] attr[149,151|153,165|152,153|165,166]" attr[167,174|176,187|175,176|187,188]" attr[189,194|196,199|195,196|199,200]" attr[201,207|209,212|208,209|212,213]" open[144,214|145,148] text[214,221] attr[227,228|230,233|229,230|233,234]" attr[235,236|238,239|237,238|239,240]" attr[241,246|248,251|247,248|251,252]" attr[253,259|261,264|260,261|264,265]" attr[266,271|273,285|272,273|285,286]" open[221,288|222,226|286,287]/ text[288,295] attr[301,302|304,305|303,304|305,306]" attr[307,308|310,313|309,310|313,314]" attr[315,320|322,325|321,322|325,326]" attr[327,333|335,338|334,335|338,339]" attr[340,345|347,356|346,347|356,357]" open[295,359|296,300|357,358]/ text[359,366] attr[372,373|375,378|374,375|378,379]" attr[380,381|383,386|382,383|386,387]" attr[388,393|395,398|394,395|398,399]" attr[400,406|408,411|407,408|411,412]" attr[413,417|419,423|418,419|423,424]" open[366,426|367,371|424,425]/ text[426,431] close[431,437|433,436] text[437,440] close[440,447|442,446] text[447,450] attr[455,456|458,460|457,458|460,461]" attr[462,463|465,467|464,465|467,468]" attr[469,474|476,479|475,476|479,480]" attr[481,487|489,492|488,489|492,493]" attr[494,504|506,519|505,506|519,520]" open[450,522|451,454|520,521]/ text[522,525] attr[531,532|534,537|533,534|537,538]" attr[539,540|542,545|541,542|545,546]" attr[547,552|554,557|553,554|557,558]" attr[559,565|567,570|566,567|570,571]" attr[572,576|578,585|577,578|585,586]" open[525,588|526,530|586,587]/ text[588,589] close[589,595|591,594] text[595,596] end=596
```

## parses: tree

```
Document[0,596]
  childNodes: Element[0,595] name="svg" name[1,4] content[130,589] startTag[0,130] endTag[589,595]
    attributes[0]: Attribute[5,16] name="width" value="480" name[5,10] value[12,15]
    attributes[1]: Attribute[17,29] name="height" value="360" name[17,23] value[25,28]
    attributes[2]: Attribute[30,51] name="viewBox" value="0 0 480 360" name[30,37] value[39,50]
    attributes[3]: Attribute[52,86] name="xmlns" value="http://www.w3.org/2000/svg" name[52,57] value[59,85]
    attributes[4]: Attribute[87,129] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[87,98] value[100,128]
    childNodes[0]: Text[130,133] value="\n  "
    childNodes[1]: Element[133,447] name="defs" name[134,138] content[139,440] startTag[133,139] endTag[440,447]
      childNodes[0]: Text[139,144] value="\n    "
      childNodes[1]: Element[144,437] name="svg" name[145,148] content[214,431] startTag[144,214] endTag[431,437]
        attributes[0]: Attribute[149,166] name="id" value="svg-sub-root" name[149,151] value[153,165]
        attributes[1]: Attribute[167,188] name="viewBox" value="0 0 450 450" name[167,174] value[176,187]
        attributes[2]: Attribute[189,200] name="width" value="450" name[189,194] value[196,199]
        attributes[3]: Attribute[201,213] name="height" value="450" name[201,207] value[209,212]
        childNodes[0]: Text[214,221] value="\n      "
        childNodes[1]: Element[221,288] name="rect" selfClosing name[222,226] content[288,288] startTag[221,288]
          attributes[0]: Attribute[227,234] name="x" value="225" name[227,228] value[230,233]
          attributes[1]: Attribute[235,240] name="y" value="0" name[235,236] value[238,239]
          attributes[2]: Attribute[241,252] name="width" value="220" name[241,246] value[248,251]
          attributes[3]: Attribute[253,265] name="height" value="220" name[253,259] value[261,264]
          attributes[4]: Attribute[266,286] name="style" value="fill:magenta" name[266,271] value[273,285]
        childNodes[2]: Text[288,295] value="\n      "
        childNodes[3]: Element[295,359] name="rect" selfClosing name[296,300] content[359,359] startTag[295,359]
          attributes[0]: Attribute[301,306] name="x" value="0" name[301,302] value[304,305]
          attributes[1]: Attribute[307,314] name="y" value="225" name[307,308] value[310,313]
          attributes[2]: Attribute[315,326] name="width" value="220" name[315,320] value[322,325]
          attributes[3]: Attribute[327,339] name="height" value="220" name[327,333] value[335,338]
          attributes[4]: Attribute[340,357] name="style" value="fill:#f0f" name[340,345] value[347,356]
        childNodes[4]: Text[359,366] value="\n      "
        childNodes[5]: Element[366,426] name="rect" selfClosing name[367,371] content[426,426] startTag[366,426]
          attributes[0]: Attribute[372,379] name="x" value="225" name[372,373] value[375,378]
          attributes[1]: Attribute[380,387] name="y" value="225" name[380,381] value[383,386]
          attributes[2]: Attribute[388,399] name="width" value="220" name[388,393] value[395,398]
          attributes[3]: Attribute[400,412] name="height" value="220" name[400,406] value[408,411]
          attributes[4]: Attribute[413,424] name="fill" value="#f0f" name[413,417] value[419,423]
        childNodes[6]: Text[426,431] value="\n    "
      childNodes[2]: Text[437,440] value="\n  "
    childNodes[2]: Text[447,450] value="\n  "
    childNodes[3]: Element[450,522] name="use" selfClosing name[451,454] content[522,522] startTag[450,522]
      attributes[0]: Attribute[455,461] name="x" value="60" name[455,456] value[458,460]
      attributes[1]: Attribute[462,468] name="y" value="50" name[462,463] value[465,467]
      attributes[2]: Attribute[469,480] name="width" value="240" name[469,474] value[476,479]
      attributes[3]: Attribute[481,493] name="height" value="240" name[481,487] value[489,492]
      attributes[4]: Attribute[494,520] name="xlink:href" value="#svg-sub-root" name[494,504] value[506,519]
    childNodes[4]: Text[522,525] value="\n  "
    childNodes[5]: Element[525,588] name="rect" selfClosing name[526,530] content[588,588] startTag[525,588]
      attributes[0]: Attribute[531,538] name="x" value="300" name[531,532] value[534,537]
      attributes[1]: Attribute[539,546] name="y" value="170" name[539,540] value[542,545]
      attributes[2]: Attribute[547,558] name="width" value="118" name[547,552] value[554,557]
      attributes[3]: Attribute[559,571] name="height" value="118" name[559,565] value[567,570]
      attributes[4]: Attribute[572,586] name="fill" value="magenta" name[572,576] value[578,585]
    childNodes[6]: Text[588,589] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  width="480" height="360" viewBox="0 0 480 360"
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
  <defs>
    <svg id="svg-sub-root" viewBox="0 0 450 450" width="450" height="450">
      <rect x="225" y="0" width="220" height="220" style="fill:magenta"/>
      <rect x="0" y="225" width="220" height="220" style="fill:#f0f"/>
      <rect x="225" y="225" width="220" height="220" fill="#f0f"/>
    </svg>
  </defs>
  <use x="60" y="50" width="240" height="240" xlink:href="#svg-sub-root"/>
  <rect x="300" y="170" width="118" height="118" fill="magenta"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgColors":true,"shortenSvgPathData":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg height="360" width="480" viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><defs><svg height="450" width="450" viewBox="0 0 450 450" id="svg-sub-root"><path d="M225 0H445V220H225z" fill="#f0f"/><path d="M0 225h220v220H0z" fill="#f0f"/><path d="M225 225H445V445H225z" fill="#f0f"/></svg></defs><use height="240" width="240" x="60" xlink:href="#svg-sub-root" y="50"/><path d="M300 170H418V288H300" fill="#f0f"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg width="480" height="360" viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <defs>
    <svg id="svg-sub-root" viewBox="0 0 450 450" width="450" height="450">
      <rect x="225" y="0" width="220" height="220" style="fill:magenta"/>
      <rect x="0" y="225" width="220" height="220" style="fill:#f0f"/>
      <rect x="225" y="225" width="220" height="220" fill="#f0f"/>
    </svg>
  </defs>
  <use x="60" y="50" width="240" height="240" xlink:href="#svg-sub-root"/>
  <rect x="300" y="170" width="118" height="118" fill="magenta"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg width="480" height="360" viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <defs>
    <svg id="svg-sub-root" viewBox="0 0 450 450" width="450" height="450">
      <rect x="225" y="0" width="220" height="220" style="fill:magenta"/>
      <rect x="0" y="225" width="220" height="220" style="fill:#f0f"/>
      <rect x="225" y="225" width="220" height="220" fill="#f0f"/>
    </svg>
  </defs>
  <use x="60" y="50" width="240" height="240" xlink:href="#svg-sub-root"/>
  <rect x="300" y="170" width="118" height="118" fill="magenta"/>
</svg>

```
