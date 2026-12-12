## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,49|46,47|49,50]" attr[51,57|59,61|58,59|61,62]" attr[63,70|72,81|71,72|81,82]" open[0,83|1,4] text[83,88] attr[94,99|101,110|100,101|110,111]" attr[112,117|119,121|118,119|121,122]" attr[123,129|131,133|130,131|133,134]" open[88,136|89,93|134,135]/ text[136,141] attr[147,152|154,174|153,154|174,175]" attr[176,177|179,312|178,179|312,313]" attr[314,323|325,345|324,325|345,346]" open[141,348|142,146|346,347]/ text[348,353] attr[359,364|366,378|365,366|378,379]" open[353,381|354,358|379,380]/ text[381,386] attr[392,394|396,402|395,396|402,403]" attr[404,409|411,420|410,411|420,421]" open[386,423|387,391|421,422]/ text[423,424] close[424,430|426,429] text[430,431] end=431
```

## parses: tree

```
Document[0,431]
  childNodes: Element[0,430] name="svg" name[1,4] content[83,424] startTag[0,83] endTag[424,430]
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
    childNodes[3]: Element[141,348] name="path" selfClosing name[142,146] content[348,348] startTag[141,348]
      attributes[0]: Attribute[147,175] name="class" value="someClass extraClass" name[147,152] value[154,174]
      attributes[1]: Attribute[176,313] name="d" value="M1093.5,31.792l-0.72.721-8.27-8.286-8.28,8.286-0.72-.721,8.28-8.286-8.28-8.286,0.72-.721,8.28,8.286,8.27-8.286,0.72,0.721-8.27,8.286Z" name[176,177] value[179,312]
      attributes[2]: Attribute[314,346] name="transform" value="translate(-1075 -14)" name[314,323] value[325,345]
    childNodes[4]: Text[348,353] value="\n    "
    childNodes[5]: Element[353,381] name="rect" selfClosing name[354,358] content[381,381] startTag[353,381]
      attributes: Attribute[359,379] name="class" value="anotherClass" name[359,364] value[366,378]
    childNodes[6]: Text[381,386] value="\n    "
    childNodes[7]: Element[386,423] name="path" selfClosing name[387,391] content[423,423] startTag[386,423]
      attributes[0]: Attribute[392,403] name="id" value="someID" name[392,394] value[396,402]
      attributes[1]: Attribute[404,421] name="class" value="anotherID" name[404,409] value[411,420]
    childNodes[8]: Text[423,424] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19"
>
    <rect class="someClass" width="19" height="19"/>
    <path
  class="someClass extraClass"
  d="M1093.5,31.792l-0.72.721-8.27-8.286-8.28,8.286-0.72-.721,8.28-8.286-8.28-8.286,0.72-.721,8.28,8.286,8.27-8.286,0.72,0.721-8.27,8.286Z"
  transform="translate(-1075 -14)"
/>
    <rect class="anotherClass"/>
    <path id="someID" class="anotherID"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true,"convertSvgShapes":true,"sortAttributes":true}: code

```
<svg height="19" viewBox="0 0 19 19" width="19" xmlns="http://www.w3.org/2000/svg"><path class="someClass" d="M0 0H19V19H0"/><path class="someClass extraClass" d="m1093.5 31.792-.72.721-8.27-8.286-8.28 8.286-.72-.721 8.28-8.286-8.28-8.286.72-.721 8.28 8.286 8.27-8.286.72.721-8.27 8.286z" transform="translate(-1075 -14)"/><rect class="anotherClass"/><path class="anotherID" id="someID"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19">
    <rect class="someClass" width="19" height="19"/>
    <path class="someClass extraClass" d="M1093.5,31.792l-0.72.721-8.27-8.286-8.28,8.286-0.72-.721,8.28-8.286-8.28-8.286,0.72-.721,8.28,8.286,8.27-8.286,0.72,0.721-8.27,8.286Z" transform="translate(-1075 -14)"/>
    <rect class="anotherClass"/>
    <path id="someID" class="anotherID"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19">
    <rect class="someClass" width="19" height="19"/>
    <path class="someClass extraClass" d="M1093.5,31.792l-0.72.721-8.27-8.286-8.28,8.286-0.72-.721,8.28-8.286-8.28-8.286,0.72-.721,8.28,8.286,8.27-8.286,0.72,0.721-8.27,8.286Z" transform="translate(-1075 -14)"/>
    <rect class="anotherClass"/>
    <path id="someID" class="anotherID"/>
</svg>

```
