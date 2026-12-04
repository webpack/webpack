## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[56,58|60,61|59,60|61,62]" open[40,63|41,55] attr[69,79|81,85|80,81|85,86]" open[63,88|64,68|86,87]/ close[88,105|90,104] attr[111,116|118,119|117,118|119,120]" attr[121,127|129,130|128,129|130,131]" attr[132,137|139,153|138,139|153,154]" open[105,156|106,110|154,155]/ close[156,162|158,161] text[162,163] end=163
```

## parses: tree

```
Document[0,163]
  childNodes: Element[0,162] name="svg" name[1,4] content[40,156] startTag[0,40] endTag[156,162]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,105] name="linearGradient" name[41,55] content[63,88] startTag[40,63] endTag[88,105]
      attributes: Attribute[56,62] name="id" value="b" name[56,58] value[60,61]
      childNodes: Element[63,88] name="stop" selfClosing name[64,68] content[88,88] startTag[63,88]
        attributes: Attribute[69,86] name="stop-color" value="blue" name[69,79] value[81,85]
    childNodes[1]: Element[105,156] name="rect" selfClosing name[106,110] content[156,156] startTag[105,156]
      attributes[0]: Attribute[111,120] name="width" value="1" name[111,116] value[118,119]
      attributes[1]: Attribute[121,131] name="height" value="1" name[121,127] value[129,130]
      attributes[2]: Attribute[132,154] name="style" value="fill:url(#\\62)" name[132,137] value[139,153]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><linearGradient id="b"><stop stop-color="blue"/></linearGradient><rect width="1" height="1" style="fill:url(#\62)"/></svg>
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><linearGradient id="b"><stop stop-color="blue"/></linearGradient><rect width="1" height="1" style="fill:url(#\62)"/></svg>
```
