## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[42,53|55,83|54,55|83,84]" attr[85,92|94,97|93,94|97,98]" attr[99,104|106,115|105,106|115,116]" attr[117,123|125,134|124,125|134,135]" open[0,136|1,4] text[136,139] open[139,145|140,144] text[145,150] attr[166,168|170,171|169,170|171,172]" open[150,173|151,165] text[173,180] attr[186,196|198,205|197,198|205,206]" attr[207,212|214,232|213,214|232,233]" open[180,235|181,185|233,234]/ text[235,240] close[240,257|242,256] text[257,262] attr[278,280|282,291|281,282|291,292]" attr[293,295|297,306|296,297|306,307]" attr[308,310|312,321|311,312|321,322]" attr[323,325|327,336|326,327|336,337]" attr[338,340|342,343|341,342|343,344]" attr[345,355|357,359|356,357|359,360]" open[262,362|263,277|360,361]/ text[362,365] close[365,372|367,371] text[372,375] attr[381,386|388,391|387,388|391,392]" attr[393,399|401,404|400,401|404,405]" attr[406,407|409,412|408,409|412,413]" attr[414,415|417,420|416,417|420,421]" attr[422,427|429,441|428,429|441,442]" open[375,444|376,380|442,443]/ text[444,445] close[445,451|447,450] text[451,452] end=452
```

## parses: tree

```
Document[0,452]
  childNodes: Element[0,451] name="svg" name[1,4] content[136,445] startTag[0,136] endTag[445,451]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[42,84] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[42,53] value[55,83]
    attributes[2]: Attribute[85,98] name="version" value="1.1" name[85,92] value[94,97]
    attributes[3]: Attribute[99,116] name="width" value="744.09448" name[99,104] value[106,115]
    attributes[4]: Attribute[117,135] name="height" value="1052.3622" name[117,123] value[125,134]
    childNodes[0]: Text[136,139] value="\n  "
    childNodes[1]: Element[139,372] name="defs" name[140,144] content[145,365] startTag[139,145] endTag[365,372]
      childNodes[0]: Text[145,150] value="\n    "
      childNodes[1]: Element[150,257] name="linearGradient" name[151,165] content[173,240] startTag[150,173] endTag[240,257]
        attributes: Attribute[166,172] name="id" value="a" name[166,168] value[170,171]
        childNodes[0]: Text[173,180] value="\n      "
        childNodes[1]: Element[180,235] name="stop" selfClosing name[181,185] content[235,235] startTag[180,235]
          attributes[0]: Attribute[186,206] name="stop-color" value="#ff0000" name[186,196] value[198,205]
          attributes[1]: Attribute[207,233] name="style" value="stop-color:#00ff00" name[207,212] value[214,232]
        childNodes[2]: Text[235,240] value="\n    "
      childNodes[2]: Text[257,262] value="\n    "
      childNodes[3]: Element[262,362] name="linearGradient" selfClosing name[263,277] content[362,362] startTag[262,362]
        attributes[0]: Attribute[278,292] name="x1" value="353.83112" name[278,280] value[282,291]
        attributes[1]: Attribute[293,307] name="y1" value="396.85037" name[293,295] value[297,306]
        attributes[2]: Attribute[308,322] name="x2" value="496.56262" name[308,310] value[312,321]
        attributes[3]: Attribute[323,337] name="y2" value="396.85037" name[323,325] value[327,336]
        attributes[4]: Attribute[338,344] name="id" value="b" name[338,340] value[342,343]
        attributes[5]: Attribute[345,360] name="xlink:href" value="#a" name[345,355] value[357,359]
      childNodes[4]: Text[362,365] value="\n  "
    childNodes[2]: Text[372,375] value="\n  "
    childNodes[3]: Element[375,444] name="rect" selfClosing name[376,380] content[444,444] startTag[375,444]
      attributes[0]: Attribute[381,392] name="width" value="150" name[381,386] value[388,391]
      attributes[1]: Attribute[393,405] name="height" value="150" name[393,399] value[401,404]
      attributes[2]: Attribute[406,413] name="x" value="350" name[406,407] value[409,412]
      attributes[3]: Attribute[414,421] name="y" value="350" name[414,415] value[417,420]
      attributes[4]: Attribute[422,442] name="style" value="fill:url(#b)" name[422,427] value[429,441]
    childNodes[4]: Text[444,445] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
  version="1.1" width="744.09448" height="1052.3622"
>
  <defs>
    <linearGradient id="a">
      <stop stop-color="#ff0000" style="stop-color:#00ff00"/>
    </linearGradient>
    <linearGradient
  x1="353.83112" y1="396.85037" x2="496.56262" y2="396.85037" id="b"
  xlink:href="#a"
/>
  </defs>
  <rect width="150" height="150" x="350" y="350" style="fill:url(#b)"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" width="744.09448" height="1052.3622">
  <defs>
    <linearGradient id="a">
      <stop stop-color="#ff0000" style="stop-color:#00ff00"/>
    </linearGradient>
    <linearGradient x1="353.83112" y1="396.85037" x2="496.56262" y2="396.85037" id="b" xlink:href="#a"/>
  </defs>
  <rect width="150" height="150" x="350" y="350" style="fill:url(#b)"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgColors":true,"shortenSvgPathData":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"sortAttributes":true,"removeUnusedSvgNamespaces":true,"renderEmbeddedSource":"builtin"}: code

```
<svg height="1052.3622" width="744.09448" xmlns="http://www.w3.org/2000/svg"><path d="M350 350H500V500H350" fill="#0f0"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"
  xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" width="744.09448" height="1052.3622">
  <defs>
    <linearGradient id="a">
      <stop stop-color="#ff0000" style="stop-color:#00ff00"/>
    </linearGradient>
    <linearGradient x1="353.83112" y1="396.85037" x2="496.56262" y2="396.85037" id="b" xlink:href="#a"/>
  </defs>
  <rect width="150" height="150" x="350" y="350" style="fill:url(#b)"/>
</svg>

```
