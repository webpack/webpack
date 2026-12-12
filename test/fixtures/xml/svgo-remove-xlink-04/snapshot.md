## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" attr[83,90|92,101|91,92|101,102]" open[0,103|1,4] text[103,106] open[106,112|107,111] text[112,117] attr[133,135|137,138|136,137|138,139]" attr[140,142|144,150|143,144|150,151]" attr[152,154|156,161|155,156|161,162]" attr[163,165|167,173|166,167|173,174]" attr[175,177|179,184|178,179|184,185]" attr[186,199|201,215|200,201|215,216]" open[117,217|118,132] text[217,224] attr[230,236|238,239|237,238|239,240]" attr[241,251|253,260|252,253|260,261]" open[224,263|225,229|261,262]/ text[263,270] attr[276,282|284,285|283,284|285,286]" attr[287,297|299,306|298,299|306,307]" open[270,309|271,275|307,308]/ text[309,314] close[314,331|316,330] text[331,336] attr[352,354|356,357|355,356|357,358]" attr[359,361|363,369|362,363|369,370]" attr[371,373|375,380|374,375|380,381]" attr[382,384|386,392|385,386|392,393]" attr[394,396|398,403|397,398|403,404]" attr[405,415|417,419|416,417|419,420]" attr[421,431|433,439|432,433|439,440]" open[336,442|337,351|440,441]/ text[442,445] close[445,452|447,451] text[452,453] close[453,459|455,458] text[459,460] end=460
```

## parses: tree

```
Document[0,460]
  childNodes: Element[0,459] name="svg" name[1,4] content[103,453] startTag[0,103] endTag[453,459]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    attributes[2]: Attribute[83,102] name="viewBox" value="0 0 50 50" name[83,90] value[92,101]
    childNodes[0]: Text[103,106] value="\n  "
    childNodes[1]: Element[106,452] name="defs" name[107,111] content[112,445] startTag[106,112] endTag[445,452]
      childNodes[0]: Text[112,117] value="\n    "
      childNodes[1]: Element[117,331] name="linearGradient" name[118,132] content[217,314] startTag[117,217] endTag[314,331]
        attributes[0]: Attribute[133,139] name="id" value="a" name[133,135] value[137,138]
        attributes[1]: Attribute[140,151] name="x1" value="263.36" name[140,142] value[144,150]
        attributes[2]: Attribute[152,162] name="y1" value="14.74" name[152,154] value[156,161]
        attributes[3]: Attribute[163,174] name="x2" value="333.47" name[163,165] value[167,173]
        attributes[4]: Attribute[175,185] name="y2" value="84.85" name[175,177] value[179,184]
        attributes[5]: Attribute[186,216] name="gradientUnits" value="userSpaceOnUse" name[186,199] value[201,215]
        childNodes[0]: Text[217,224] value="\n      "
        childNodes[1]: Element[224,263] name="stop" selfClosing name[225,229] content[263,263] startTag[224,263]
          attributes[0]: Attribute[230,240] name="offset" value="0" name[230,236] value[238,239]
          attributes[1]: Attribute[241,261] name="stop-color" value="#45afe4" name[241,251] value[253,260]
        childNodes[2]: Text[263,270] value="\n      "
        childNodes[3]: Element[270,309] name="stop" selfClosing name[271,275] content[309,309] startTag[270,309]
          attributes[0]: Attribute[276,286] name="offset" value="1" name[276,282] value[284,285]
          attributes[1]: Attribute[287,307] name="stop-color" value="#364f9e" name[287,297] value[299,306]
        childNodes[4]: Text[309,314] value="\n    "
      childNodes[2]: Text[331,336] value="\n    "
      childNodes[3]: Element[336,442] name="linearGradient" selfClosing name[337,351] content[442,442] startTag[336,442]
        attributes[0]: Attribute[352,358] name="id" value="b" name[352,354] value[356,357]
        attributes[1]: Attribute[359,370] name="x1" value="262.64" name[359,361] value[363,369]
        attributes[2]: Attribute[371,381] name="y1" value="15.46" name[371,373] value[375,380]
        attributes[3]: Attribute[382,393] name="x2" value="332.75" name[382,384] value[386,392]
        attributes[4]: Attribute[394,404] name="y2" value="85.57" name[394,396] value[398,403]
        attributes[5]: Attribute[405,420] name="xlink:href" value="#a" name[405,415] value[417,419]
        attributes[6]: Attribute[421,440] name="xlink:type" value="simple" name[421,431] value[433,439]
      childNodes[4]: Text[442,445] value="\n  "
    childNodes[2]: Text[452,453] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
  viewBox="0 0 50 50"
>
  <defs>
    <linearGradient
  id="a" x1="263.36" y1="14.74" x2="333.47" y2="84.85"
  gradientUnits="userSpaceOnUse"
>
      <stop offset="0" stop-color="#45afe4"/>
      <stop offset="1" stop-color="#364f9e"/>
    </linearGradient>
    <linearGradient
  id="b" x1="262.64" y1="15.46" x2="332.75" y2="85.57" xlink:href="#a"
  xlink:type="simple"
/>
  </defs>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true,"sortAttributes":true}: code

```
<svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><linearGradient id="a" x1="263.36" x2="333.47" y1="14.74" y2="84.85" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#45afe4"/><stop offset="1" stop-color="#364f9e"/></linearGradient><linearGradient id="b" x1="262.64" x2="332.75" y1="15.46" y2="85.57" xlink:href="#a" xlink:type="simple"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 50 50">
  <defs>
    <linearGradient id="a" x1="263.36" y1="14.74" x2="333.47" y2="84.85" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#45afe4"/>
      <stop offset="1" stop-color="#364f9e"/>
    </linearGradient>
    <linearGradient id="b" x1="262.64" y1="15.46" x2="332.75" y2="85.57" xlink:href="#a" xlink:type="simple"/>
  </defs>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 50 50">
  <defs>
    <linearGradient id="a" x1="263.36" y1="14.74" x2="333.47" y2="84.85" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#45afe4"/>
      <stop offset="1" stop-color="#364f9e"/>
    </linearGradient>
    <linearGradient id="b" x1="262.64" y1="15.46" x2="332.75" y2="85.57" xlink:href="#a" xlink:type="simple"/>
  </defs>
</svg>

```
