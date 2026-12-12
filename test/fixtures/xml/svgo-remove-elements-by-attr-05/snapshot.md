## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,49|46,47|49,50]" attr[51,57|59,61|58,59|61,62]" attr[63,70|72,81|71,72|81,82]" open[0,83|1,4] text[83,88] attr[94,99|101,110|100,101|110,111]" attr[112,117|119,121|118,119|121,122]" attr[123,129|131,133|130,131|133,134]" open[88,136|89,93|134,135]/ text[136,141] attr[147,152|154,166|153,154|166,167]" attr[168,169|171,304|170,171|304,305]" attr[306,315|317,337|316,317|337,338]" open[141,340|142,146|338,339]/ text[340,345] attr[351,356|358,378|357,358|378,379]" open[345,381|346,350|379,380]/ text[381,382] close[382,388|384,387] text[388,389] end=389
```

## parses: tree

```
Document[0,389]
  childNodes: Element[0,388] name="svg" name[1,4] content[83,382] startTag[0,83] endTag[382,388]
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
    childNodes[3]: Element[141,340] name="path" selfClosing name[142,146] content[340,340] startTag[141,340]
      attributes[0]: Attribute[147,167] name="class" value="anotherClass" name[147,152] value[154,166]
      attributes[1]: Attribute[168,305] name="d" value="M1093.5,31.792l-0.72.721-8.27-8.286-8.28,8.286-0.72-.721,8.28-8.286-8.28-8.286,0.72-.721,8.28,8.286,8.27-8.286,0.72,0.721-8.27,8.286Z" name[168,169] value[171,304]
      attributes[2]: Attribute[306,338] name="transform" value="translate(-1075 -14)" name[306,315] value[317,337]
    childNodes[4]: Text[340,345] value="\n    "
    childNodes[5]: Element[345,381] name="rect" selfClosing name[346,350] content[381,381] startTag[345,381]
      attributes: Attribute[351,379] name="class" value="someClass extraClass" name[351,356] value[358,378]
    childNodes[6]: Text[381,382] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19"
>
    <rect class="someClass" width="19" height="19"/>
    <path
  class="anotherClass"
  d="M1093.5,31.792l-0.72.721-8.27-8.286-8.28,8.286-0.72-.721,8.28-8.286-8.28-8.286,0.72-.721,8.28,8.286,8.27-8.286,0.72,0.721-8.27,8.286Z"
  transform="translate(-1075 -14)"
/>
    <rect class="someClass extraClass"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true,"convertSvgShapes":true,"sortAttributes":true}: code

```
<svg height="19" viewBox="0 0 19 19" width="19" xmlns="http://www.w3.org/2000/svg"><path class="someClass" d="M0 0H19V19H0"/><path class="anotherClass" d="m1093.5 31.792-.72.721-8.27-8.286-8.28 8.286-.72-.721 8.28-8.286-8.28-8.286.72-.721 8.28 8.286 8.27-8.286.72.721-8.27 8.286z" transform="translate(-1075 -14)"/><rect class="someClass extraClass"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19">
    <rect class="someClass" width="19" height="19"/>
    <path class="anotherClass" d="M1093.5,31.792l-0.72.721-8.27-8.286-8.28,8.286-0.72-.721,8.28-8.286-8.28-8.286,0.72-.721,8.28,8.286,8.27-8.286,0.72,0.721-8.27,8.286Z" transform="translate(-1075 -14)"/>
    <rect class="someClass extraClass"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19">
    <rect class="someClass" width="19" height="19"/>
    <path class="anotherClass" d="M1093.5,31.792l-0.72.721-8.27-8.286-8.28,8.286-0.72-.721,8.28-8.286-8.28-8.286,0.72-.721,8.28,8.286,8.27-8.286,0.72,0.721-8.27,8.286Z" transform="translate(-1075 -14)"/>
    <rect class="someClass extraClass"/>
</svg>

```
