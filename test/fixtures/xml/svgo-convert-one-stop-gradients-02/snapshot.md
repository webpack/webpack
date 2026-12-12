## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[42,53|55,83|54,55|83,84]" attr[85,92|94,97|93,94|97,98]" attr[99,104|106,115|105,106|115,116]" attr[117,123|125,134|124,125|134,135]" open[0,136|1,4] text[136,139] open[139,145|140,144] text[145,150] attr[166,168|170,171|169,170|171,172]" open[150,173|151,165] text[173,180] attr[186,191|193,211|192,193|211,212]" open[180,214|181,185|212,213]/ text[214,219] close[219,236|221,235] text[236,241] attr[257,259|261,270|260,261|270,271]" attr[272,274|276,285|275,276|285,286]" attr[287,289|291,300|290,291|300,301]" attr[302,304|306,315|305,306|315,316]" attr[317,319|321,322|320,321|322,323]" attr[324,334|336,338|335,336|338,339]" open[241,341|242,256|339,340]/ text[341,344] close[344,351|346,350] text[351,354] attr[360,365|367,370|366,367|370,371]" attr[372,378|380,383|379,380|383,384]" attr[385,386|388,391|387,388|391,392]" attr[393,394|396,399|395,396|399,400]" attr[401,406|408,420|407,408|420,421]" open[354,423|355,359|421,422]/ text[423,424] close[424,430|426,429] text[430,431] end=431
```

## parses: tree

```
Document[0,431]
  childNodes: Element[0,430] name="svg" name[1,4] content[136,424] startTag[0,136] endTag[424,430]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[42,84] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[42,53] value[55,83]
    attributes[2]: Attribute[85,98] name="version" value="1.1" name[85,92] value[94,97]
    attributes[3]: Attribute[99,116] name="width" value="744.09448" name[99,104] value[106,115]
    attributes[4]: Attribute[117,135] name="height" value="1052.3622" name[117,123] value[125,134]
    childNodes[0]: Text[136,139] value="\n  "
    childNodes[1]: Element[139,351] name="defs" name[140,144] content[145,344] startTag[139,145] endTag[344,351]
      childNodes[0]: Text[145,150] value="\n    "
      childNodes[1]: Element[150,236] name="linearGradient" name[151,165] content[173,219] startTag[150,173] endTag[219,236]
        attributes: Attribute[166,172] name="id" value="a" name[166,168] value[170,171]
        childNodes[0]: Text[173,180] value="\n      "
        childNodes[1]: Element[180,214] name="stop" selfClosing name[181,185] content[214,214] startTag[180,214]
          attributes: Attribute[186,212] name="style" value="stop-color:#a8c4cc" name[186,191] value[193,211]
        childNodes[2]: Text[214,219] value="\n    "
      childNodes[2]: Text[236,241] value="\n    "
      childNodes[3]: Element[241,341] name="linearGradient" selfClosing name[242,256] content[341,341] startTag[241,341]
        attributes[0]: Attribute[257,271] name="x1" value="353.83112" name[257,259] value[261,270]
        attributes[1]: Attribute[272,286] name="y1" value="396.85037" name[272,274] value[276,285]
        attributes[2]: Attribute[287,301] name="x2" value="496.56262" name[287,289] value[291,300]
        attributes[3]: Attribute[302,316] name="y2" value="396.85037" name[302,304] value[306,315]
        attributes[4]: Attribute[317,323] name="id" value="b" name[317,319] value[321,322]
        attributes[5]: Attribute[324,339] name="xlink:href" value="#a" name[324,334] value[336,338]
      childNodes[4]: Text[341,344] value="\n  "
    childNodes[2]: Text[351,354] value="\n  "
    childNodes[3]: Element[354,423] name="rect" selfClosing name[355,359] content[423,423] startTag[354,423]
      attributes[0]: Attribute[360,371] name="width" value="150" name[360,365] value[367,370]
      attributes[1]: Attribute[372,384] name="height" value="150" name[372,378] value[380,383]
      attributes[2]: Attribute[385,392] name="x" value="350" name[385,386] value[388,391]
      attributes[3]: Attribute[393,400] name="y" value="350" name[393,394] value[396,399]
      attributes[4]: Attribute[401,421] name="style" value="fill:url(#b)" name[401,406] value[408,420]
    childNodes[4]: Text[423,424] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
  version="1.1" width="744.09448" height="1052.3622"
>
  <defs>
    <linearGradient id="a">
      <stop style="stop-color:#a8c4cc"/>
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
      <stop style="stop-color:#a8c4cc"/>
    </linearGradient>
    <linearGradient x1="353.83112" y1="396.85037" x2="496.56262" y2="396.85037" id="b" xlink:href="#a"/>
  </defs>
  <rect width="150" height="150" x="350" y="350" style="fill:url(#b)"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"sortAttributes":true,"removeUnusedSvgNamespaces":true}: code

```
<svg height="1052.3622" width="744.09448" xmlns="http://www.w3.org/2000/svg"><path d="M350 350H500V500H350" fill="#a8c4cc"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"
  xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" width="744.09448" height="1052.3622">
  <defs>
    <linearGradient id="a">
      <stop style="stop-color:#a8c4cc"/>
    </linearGradient>
    <linearGradient x1="353.83112" y1="396.85037" x2="496.56262" y2="396.85037" id="b" xlink:href="#a"/>
  </defs>
  <rect width="150" height="150" x="350" y="350" style="fill:url(#b)"/>
</svg>

```
