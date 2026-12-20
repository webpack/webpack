## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" open[0,83|1,4] text[83,88] open[88,91|89,90] text[91,100] attr[107,117|119,144|118,119|144,145]" attr[146,151|153,156|152,153|156,157]" attr[158,164|166,169|165,166|169,170]" open[100,172|101,106|170,171]/ text[172,181] attr[188,198|200,225|199,200|225,226]" attr[227,232|234,237|233,234|237,238]" attr[239,245|247,250|246,247|250,251]" open[181,253|182,187|251,252]/ text[253,262] attr[269,279|281,306|280,281|306,307]" attr[308,313|315,318|314,315|318,319]" attr[320,326|328,331|327,328|331,332]" open[262,334|263,268|332,333]/ text[334,343] attr[350,360|362,391|361,362|391,392]" attr[393,398|400,403|399,400|403,404]" attr[405,411|413,416|412,413|416,417]" open[343,419|344,349|417,418]/ text[419,424] close[424,428|426,427] text[428,429] close[429,435|431,434] text[435,436] end=436
```

## parses: tree

```
Document[0,436]
  childNodes: Element[0,435] name="svg" name[1,4] content[83,429] startTag[0,83] endTag[429,435]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    childNodes[0]: Text[83,88] value="\n    "
    childNodes[1]: Element[88,428] name="g" name[89,90] content[91,424] startTag[88,91] endTag[424,428]
      childNodes[0]: Text[91,100] value="\n        "
      childNodes[1]: Element[100,172] name="image" selfClosing name[101,106] content[172,172] startTag[100,172]
        attributes[0]: Attribute[107,145] name="xlink:href" value="data:image/jpg;base64,..." name[107,117] value[119,144]
        attributes[1]: Attribute[146,157] name="width" value="100" name[146,151] value[153,156]
        attributes[2]: Attribute[158,170] name="height" value="100" name[158,164] value[166,169]
      childNodes[2]: Text[172,181] value="\n        "
      childNodes[3]: Element[181,253] name="image" selfClosing name[182,187] content[253,253] startTag[181,253]
        attributes[0]: Attribute[188,226] name="xlink:href" value="data:image/png;base64,..." name[188,198] value[200,225]
        attributes[1]: Attribute[227,238] name="width" value="100" name[227,232] value[234,237]
        attributes[2]: Attribute[239,251] name="height" value="100" name[239,245] value[247,250]
      childNodes[4]: Text[253,262] value="\n        "
      childNodes[5]: Element[262,334] name="image" selfClosing name[263,268] content[334,334] startTag[262,334]
        attributes[0]: Attribute[269,307] name="xlink:href" value="data:image/gif;base64,..." name[269,279] value[281,306]
        attributes[1]: Attribute[308,319] name="width" value="100" name[308,313] value[315,318]
        attributes[2]: Attribute[320,332] name="height" value="100" name[320,326] value[328,331]
      childNodes[6]: Text[334,343] value="\n        "
      childNodes[7]: Element[343,419] name="image" selfClosing name[344,349] content[419,419] startTag[343,419]
        attributes[0]: Attribute[350,392] name="xlink:href" value="data:image/svg+xml;base64,..." name[350,360] value[362,391]
        attributes[1]: Attribute[393,404] name="width" value="100" name[393,398] value[400,403]
        attributes[2]: Attribute[405,417] name="height" value="100" name[405,411] value[413,416]
      childNodes[8]: Text[419,424] value="\n    "
    childNodes[2]: Text[428,429] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
    <g>
        <image xlink:href="data:image/jpg;base64,..." width="100" height="100"/>
        <image xlink:href="data:image/png;base64,..." width="100" height="100"/>
        <image xlink:href="data:image/gif;base64,..." width="100" height="100"/>
        <image xlink:href="data:image/svg+xml;base64,..." width="100" height="100"/>
    </g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true,"sortAttributes":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><image height="100" width="100" xlink:href="data:image/jpg;base64,..."/><image height="100" width="100" xlink:href="data:image/png;base64,..."/><image height="100" width="100" xlink:href="data:image/gif;base64,..."/><image height="100" width="100" xlink:href="data:image/svg+xml;base64,..."/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <g>
        <image xlink:href="data:image/jpg;base64,..." width="100" height="100"/>
        <image xlink:href="data:image/png;base64,..." width="100" height="100"/>
        <image xlink:href="data:image/gif;base64,..." width="100" height="100"/>
        <image xlink:href="data:image/svg+xml;base64,..." width="100" height="100"/>
    </g>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <g>
        <image xlink:href="data:image/jpg;base64,..." width="100" height="100"/>
        <image xlink:href="data:image/png;base64,..." width="100" height="100"/>
        <image xlink:href="data:image/gif;base64,..." width="100" height="100"/>
        <image xlink:href="data:image/svg+xml;base64,..." width="100" height="100"/>
    </g>
</svg>

```
