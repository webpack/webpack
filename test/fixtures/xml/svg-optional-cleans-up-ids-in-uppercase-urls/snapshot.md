## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[56,58|60,65|59,60|65,66]" open[40,67|41,55] open[67,74|68,72|72,73]/ attr[80,86|88,89|87,88|89,90]" open[74,92|75,79|90,91]/ close[92,109|94,108] attr[115,120|122,123|121,122|123,124]" attr[125,131|133,134|132,133|134,135]" attr[136,140|142,153|141,142|153,154]" open[109,156|110,114|154,155]/ close[156,162|158,161] text[162,163] end=163
```

## parses: tree

```
Document[0,163]
  childNodes: Element[0,162] name="svg" name[1,4] content[40,156] startTag[0,40] endTag[156,162]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,109] name="linearGradient" name[41,55] content[67,92] startTag[40,67] endTag[92,109]
      attributes: Attribute[56,66] name="id" value="paint" name[56,58] value[60,65]
      childNodes[0]: Element[67,74] name="stop" selfClosing name[68,72] content[74,74] startTag[67,74]
      childNodes[1]: Element[74,92] name="stop" selfClosing name[75,79] content[92,92] startTag[74,92]
        attributes: Attribute[80,90] name="offset" value="1" name[80,86] value[88,89]
    childNodes[1]: Element[109,156] name="rect" selfClosing name[110,114] content[156,156] startTag[109,156]
      attributes[0]: Attribute[115,124] name="width" value="1" name[115,120] value[122,123]
      attributes[1]: Attribute[125,135] name="height" value="1" name[125,131] value[133,134]
      attributes[2]: Attribute[136,154] name="fill" value="URL(#paint)" name[136,140] value[142,153]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><linearGradient id="paint"><stop/><stop offset="1"/></linearGradient><rect width="1" height="1" fill="URL(#paint)"/></svg>
```

## prints {"mode":"minify","cleanupSvgIds":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><linearGradient id="a"><stop/><stop offset="1"/></linearGradient><rect width="1" height="1" fill="url(#a)"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><linearGradient id="paint"><stop/><stop offset="1"/></linearGradient><rect width="1" height="1" fill="URL(#paint)"/></svg>

```
