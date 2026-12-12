## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,77|48,49|77,78]" open[0,79|1,4] attr[87,90|92,102|91,92|102,103]" attr[104,108|110,115|109,110|115,116]" open[79,118|80,86|116,117]/ attr[124,125|127,140|126,127|140,141]" attr[142,146|148,155|147,148|155,156]" open[118,158|119,123|156,157]/ close[158,164|160,163] text[164,165] end=165
```

## parses: tree

```
Document[0,165]
  childNodes: Element[0,164] name="svg" name[1,4] content[79,158] startTag[0,79] endTag[158,164]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,78] name="xmlns:h" value="http://www.w3.org/1999/xhtml" name[40,47] value[49,77]
    childNodes[0]: Element[79,118] name="h:link" selfClosing name[80,86] content[118,118] startTag[79,118]
      attributes[0]: Attribute[87,103] name="rel" value="stylesheet" name[87,90] value[92,102]
      attributes[1]: Attribute[104,116] name="href" value="a.css" name[104,108] value[110,115]
    childNodes[1]: Element[118,158] name="path" selfClosing name[119,123] content[158,158] startTag[118,158]
      attributes[0]: Attribute[124,141] name="d" value="M010 0L010 10" name[124,125] value[127,140]
      attributes[1]: Attribute[142,156] name="fill" value="#ff0000" name[142,146] value[148,155]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml"><h:link rel="stylesheet" href="a.css"/><path d="M010 0L010 10" fill="#ff0000"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml"><h:link rel="stylesheet" href="a.css"/><path d="M010 0L010 10" fill="#ff0000"/></svg>

```
