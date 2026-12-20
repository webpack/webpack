## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[56,58|60,61|59,60|61,62]" open[40,63|41,55] attr[69,79|81,84|80,81|84,85]" open[63,87|64,68|85,86]/ close[87,104|89,103] attr[110,115|117,118|116,117|118,119]" attr[120,126|128,129|127,128|129,130]" attr[131,135|137,146|136,137|146,147]" open[104,149|105,109|147,148]/ close[149,155|151,154] text[155,156] end=156
```

## parses: tree

```
Document[0,156]
  childNodes: Element[0,155] name="svg" name[1,4] content[40,149] startTag[0,40] endTag[149,155]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,104] name="linearGradient" name[41,55] content[63,87] startTag[40,63] endTag[87,104]
      attributes: Attribute[56,62] name="id" value="a" name[56,58] value[60,61]
      childNodes: Element[63,87] name="stop" selfClosing name[64,68] content[87,87] startTag[63,87]
        attributes: Attribute[69,85] name="stop-color" value="red" name[69,79] value[81,84]
    childNodes[1]: Element[104,149] name="rect" selfClosing name[105,109] content[149,149] startTag[104,149]
      attributes[0]: Attribute[110,119] name="width" value="1" name[110,115] value[117,118]
      attributes[1]: Attribute[120,130] name="height" value="1" name[120,126] value[128,129]
      attributes[2]: Attribute[131,147] name="fill" value="url(#%61)" name[131,135] value[137,146]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><linearGradient id="a"><stop stop-color="red"/></linearGradient><rect width="1" height="1" fill="url(#%61)"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect width="1" height="1" fill="red"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><linearGradient id="a"><stop stop-color="red"/></linearGradient><rect width="1" height="1" fill="url(#%61)"/></svg>

```
