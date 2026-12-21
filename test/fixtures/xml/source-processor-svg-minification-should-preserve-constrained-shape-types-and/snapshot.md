## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,50|41,49] attr[56,58|60,62|59,60|62,63]" attr[64,66|68,70|67,68|70,71]" attr[72,74|76,78|75,76|78,79]" attr[80,82|84,86|83,84|86,87]" open[50,89|51,55|87,88]/ close[89,100|91,99] attr[110,116|118,129|117,118|129,130]" open[100,132|101,109|130,131]/ close[132,138|134,137] end=138
```

## parses: tree

```
Document[0,138]
  childNodes: Element[0,138] name="svg" name[1,4] content[40,132] startTag[0,40] endTag[132,138]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,100] name="metadata" name[41,49] content[50,89] startTag[40,50] endTag[89,100]
      childNodes: Element[50,89] name="line" selfClosing name[51,55] content[89,89] startTag[50,89]
        attributes[0]: Attribute[56,63] name="x1" value="10" name[56,58] value[60,62]
        attributes[1]: Attribute[64,71] name="y1" value="20" name[64,66] value[68,70]
        attributes[2]: Attribute[72,79] name="x2" value="10" name[72,74] value[76,78]
        attributes[3]: Attribute[80,87] name="y2" value="30" name[80,82] value[84,86]
    childNodes[1]: Element[100,132] name="polyline" selfClosing name[101,109] content[132,132] startTag[100,132]
      attributes: Attribute[110,130] name="points" value="10 20 10 30" name[110,116] value[118,129]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><metadata><line x1="10" y1="20" x2="10" y2="30"/></metadata><polyline points="10 20 10 30"/></svg>
```

## prints {"xml":true,"mode":"minify","convertSvgShapes":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><metadata><path d="M10 20V30"/></metadata><path d="M10 20V30"/></svg>
```

## prints {"xml":true,"mode":"minify","convertSvgShapes":true,"sortAttributes":true,"removeSvgMetadata":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M10 20V30"/></svg>
```
