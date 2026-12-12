## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,49|46,47|49,50]" attr[51,57|59,61|58,59|61,62]" attr[63,70|72,81|71,72|81,82]" open[0,83|1,4] text[83,88] attr[94,99|101,110|100,101|110,111]" attr[112,117|119,121|118,119|121,122]" attr[123,129|131,133|130,131|133,134]" open[88,136|89,93|134,135]/ text[136,141] attr[147,152|154,159|153,154|159,160]" attr[161,162|164,297|163,164|297,298]" attr[299,308|310,330|309,310|330,331]" open[141,333|142,146|331,332]/ text[333,338] attr[344,349|351,371|350,351|371,372]" open[338,374|339,343|372,373]/ text[374,379] attr[385,390|392,416|391,392|416,417]" open[379,419|380,384|417,418]/ text[419,420] close[420,426|422,425] text[426,427] end=427
```

## parses: tree

```
Document[0,427]
  childNodes: Element[0,426] name="svg" name[1,4] content[83,420] startTag[0,83] endTag[420,426]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,50] name="width" value="19" name[40,45] value[47,49]
    attributes[2]: Attribute[51,62] name="height" value="19" name[51,57] value[59,61]
    attributes[3]: Attribute[63,82] name="viewBox" value="0 0 19 19" name[63,70] value[72,81]
    childNodes[0]: Text[83,88] value="\n    "
    childNodes[1]: Element[88,136] name="rect" selfClosing name[89,93] content[136,136] startTag[88,136]
      attributes[0]: Attribute[94,111] name="class" value="someClass" name[94,99] value[101,110]
      attributes[1]: Attribute[112,122] name="width" value="19" name[112,117] value[119,121]
      attributes[2]: Attribute[123,134] name="height" value="19" name[123,129] value[131,133]
    childNodes[2]: Text[136,141] value="\n    "
    childNodes[3]: Element[141,333] name="path" selfClosing name[142,146] content[333,333] startTag[141,333]
      attributes[0]: Attribute[147,160] name="class" value="close" name[147,152] value[154,159]
      attributes[1]: Attribute[161,298] name="d" value="M1093.5,31.792l-0.72.721-8.27-8.286-8.28,8.286-0.72-.721,8.28-8.286-8.28-8.286,0.72-.721,8.28,8.286,8.27-8.286,0.72,0.721-8.27,8.286Z" name[161,162] value[164,297]
      attributes[2]: Attribute[299,331] name="transform" value="translate(-1075 -14)" name[299,308] value[310,330]
    childNodes[4]: Text[333,338] value="\n    "
    childNodes[5]: Element[338,374] name="rect" selfClosing name[339,343] content[374,374] startTag[338,374]
      attributes: Attribute[344,372] name="class" value="someClass extraClass" name[344,349] value[351,371]
    childNodes[6]: Text[374,379] value="\n    "
    childNodes[7]: Element[379,419] name="rect" selfClosing name[380,384] content[419,419] startTag[379,419]
      attributes: Attribute[385,417] name="class" value="SOMEclass case-sensitive" name[385,390] value[392,416]
    childNodes[8]: Text[419,420] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19"
>
    <rect class="someClass" width="19" height="19"/>
    <path
  class="close"
  d="M1093.5,31.792l-0.72.721-8.27-8.286-8.28,8.286-0.72-.721,8.28-8.286-8.28-8.286,0.72-.721,8.28,8.286,8.27-8.286,0.72,0.721-8.27,8.286Z"
  transform="translate(-1075 -14)"
/>
    <rect class="someClass extraClass"/>
    <rect class="SOMEclass case-sensitive"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true,"convertSvgShapes":true,"sortAttributes":true}: code

```
<svg height="19" viewBox="0 0 19 19" width="19" xmlns="http://www.w3.org/2000/svg"><path class="someClass" d="M0 0H19V19H0"/><path class="close" d="m1093.5 31.792-.72.721-8.27-8.286-8.28 8.286-.72-.721 8.28-8.286-8.28-8.286.72-.721 8.28 8.286 8.27-8.286.72.721-8.27 8.286z" transform="translate(-1075 -14)"/><rect class="someClass extraClass"/><rect class="SOMEclass case-sensitive"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19">
    <rect class="someClass" width="19" height="19"/>
    <path class="close" d="M1093.5,31.792l-0.72.721-8.27-8.286-8.28,8.286-0.72-.721,8.28-8.286-8.28-8.286,0.72-.721,8.28,8.286,8.27-8.286,0.72,0.721-8.27,8.286Z" transform="translate(-1075 -14)"/>
    <rect class="someClass extraClass"/>
    <rect class="SOMEclass case-sensitive"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19">
    <rect class="someClass" width="19" height="19"/>
    <path class="close" d="M1093.5,31.792l-0.72.721-8.27-8.286-8.28,8.286-0.72-.721,8.28-8.286-8.28-8.286,0.72-.721,8.28,8.286,8.27-8.286,0.72,0.721-8.27,8.286Z" transform="translate(-1075 -14)"/>
    <rect class="someClass extraClass"/>
    <rect class="SOMEclass case-sensitive"/>
</svg>

```
