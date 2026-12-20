## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,52|48,49|52,53]" attr[54,59|61,70|60,61|70,71]" attr[72,78|80,89|79,80|89,90]" open[0,91|1,4] text[91,94] open[94,100|95,99] text[100,105] attr[121,123|125,126|124,125|126,127]" open[105,128|106,120] text[128,135] attr[141,151|153,160|152,153|160,161]" open[135,163|136,140|161,162]/ text[163,168] close[168,185|170,184] text[185,190] attr[206,208|210,211|209,210|211,212]" open[190,213|191,205] text[213,220] attr[226,231|233,251|232,233|251,252]" open[220,254|221,225|252,253]/ text[254,259] close[259,276|261,275] text[276,279] close[279,286|281,285] text[286,289] attr[295,300|302,305|301,302|305,306]" attr[307,313|315,318|314,315|318,319]" attr[320,321|323,326|322,323|326,327]" attr[328,329|331,334|330,331|334,335]" attr[336,340|342,349|341,342|349,350]" open[289,352|290,294|350,351]/ text[352,355] attr[361,366|368,371|367,368|371,372]" attr[373,379|381,384|380,381|384,385]" attr[386,387|389,391|388,389|391,392]" attr[393,394|396,399|395,396|399,400]" attr[401,406|408,420|407,408|420,421]" open[355,423|356,360|421,422]/ text[423,424] close[424,430|426,429] text[430,431] end=431
```

## parses: tree

```
Document[0,431]
  childNodes: Element[0,430] name="svg" name[1,4] content[91,424] startTag[0,91] endTag[424,430]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,53] name="version" value="1.1" name[40,47] value[49,52]
    attributes[2]: Attribute[54,71] name="width" value="744.09448" name[54,59] value[61,70]
    attributes[3]: Attribute[72,90] name="height" value="1052.3622" name[72,78] value[80,89]
    childNodes[0]: Text[91,94] value="\n  "
    childNodes[1]: Element[94,286] name="defs" name[95,99] content[100,279] startTag[94,100] endTag[279,286]
      childNodes[0]: Text[100,105] value="\n    "
      childNodes[1]: Element[105,185] name="linearGradient" name[106,120] content[128,168] startTag[105,128] endTag[168,185]
        attributes: Attribute[121,127] name="id" value="a" name[121,123] value[125,126]
        childNodes[0]: Text[128,135] value="\n      "
        childNodes[1]: Element[135,163] name="stop" selfClosing name[136,140] content[163,163] startTag[135,163]
          attributes: Attribute[141,161] name="stop-color" value="#ddc4cc" name[141,151] value[153,160]
        childNodes[2]: Text[163,168] value="\n    "
      childNodes[2]: Text[185,190] value="\n    "
      childNodes[3]: Element[190,276] name="linearGradient" name[191,205] content[213,259] startTag[190,213] endTag[259,276]
        attributes: Attribute[206,212] name="id" value="b" name[206,208] value[210,211]
        childNodes[0]: Text[213,220] value="\n      "
        childNodes[1]: Element[220,254] name="stop" selfClosing name[221,225] content[254,254] startTag[220,254]
          attributes: Attribute[226,252] name="style" value="stop-color:#a8c4cc" name[226,231] value[233,251]
        childNodes[2]: Text[254,259] value="\n    "
      childNodes[4]: Text[276,279] value="\n  "
    childNodes[2]: Text[286,289] value="\n  "
    childNodes[3]: Element[289,352] name="rect" selfClosing name[290,294] content[352,352] startTag[289,352]
      attributes[0]: Attribute[295,306] name="width" value="150" name[295,300] value[302,305]
      attributes[1]: Attribute[307,319] name="height" value="150" name[307,313] value[315,318]
      attributes[2]: Attribute[320,327] name="x" value="350" name[320,321] value[323,326]
      attributes[3]: Attribute[328,335] name="y" value="350" name[328,329] value[331,334]
      attributes[4]: Attribute[336,350] name="fill" value="url(#a)" name[336,340] value[342,349]
    childNodes[4]: Text[352,355] value="\n  "
    childNodes[5]: Element[355,423] name="rect" selfClosing name[356,360] content[423,423] startTag[355,423]
      attributes[0]: Attribute[361,372] name="width" value="150" name[361,366] value[368,371]
      attributes[1]: Attribute[373,385] name="height" value="150" name[373,379] value[381,384]
      attributes[2]: Attribute[386,392] name="x" value="50" name[386,387] value[389,391]
      attributes[3]: Attribute[393,400] name="y" value="350" name[393,394] value[396,399]
      attributes[4]: Attribute[401,421] name="style" value="fill:url(#b)" name[401,406] value[408,420]
    childNodes[6]: Text[423,424] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" version="1.1" width="744.09448"
  height="1052.3622"
>
  <defs>
    <linearGradient id="a">
      <stop stop-color="#ddc4cc"/>
    </linearGradient>
    <linearGradient id="b">
      <stop style="stop-color:#a8c4cc"/>
    </linearGradient>
  </defs>
  <rect width="150" height="150" x="350" y="350" fill="url(#a)"/>
  <rect width="150" height="150" x="50" y="350" style="fill:url(#b)"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"sortAttributes":true}: code

```
<svg height="1052.3622" width="744.09448" xmlns="http://www.w3.org/2000/svg"><path d="M350 350H500V500H350" fill="#ddc4cc"/><path d="M50 350H200V500H50" fill="#a8c4cc"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="744.09448" height="1052.3622">
  <defs>
    <linearGradient id="a">
      <stop stop-color="#ddc4cc"/>
    </linearGradient>
    <linearGradient id="b">
      <stop style="stop-color:#a8c4cc"/>
    </linearGradient>
  </defs>
  <rect width="150" height="150" x="350" y="350" fill="url(#a)"/>
  <rect width="150" height="150" x="50" y="350" style="fill:url(#b)"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="744.09448" height="1052.3622">
  <defs>
    <linearGradient id="a">
      <stop stop-color="#ddc4cc"/>
    </linearGradient>
    <linearGradient id="b">
      <stop style="stop-color:#a8c4cc"/>
    </linearGradient>
  </defs>
  <rect width="150" height="150" x="350" y="350" fill="url(#a)"/>
  <rect width="150" height="150" x="50" y="350" style="fill:url(#b)"/>
</svg>

```
