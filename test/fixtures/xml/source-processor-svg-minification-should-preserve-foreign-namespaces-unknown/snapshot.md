## tokenizes: tokens

```
attr[6,13|15,41|14,15|41,42]" attr[43,50|52,60|51,52|60,61]" open[0,62|1,5] attr[68,69|71,77|70,71|77,78]" open[62,80|63,67|78,79]/ attr[88,89|91,97|90,91|97,98]" attr[99,102|104,110|103,104|110,111]" open[80,113|81,87|111,112]/ attr[118,119|121,127|120,121|127,128]" open[113,130|114,117|128,129]/ attr[141,146|148,154|147,148|154,155]" open[130,157|131,140|155,156]/ attr[164,171|173,184|172,173|184,185]" open[157,187|158,163|185,186]/ attr[195,202|204,215|203,204|215,216]" attr[217,218|220,226|219,220|226,227]" open[187,229|188,194|227,228]/ close[229,236|231,235] end=236
```

## parses: tree

```
Document[0,236]
  childNodes: Element[0,236] name="root" name[1,5] content[62,229] startTag[0,62] endTag[229,236]
    attributes[0]: Attribute[6,42] name="xmlns:s" value="http://www.w3.org/2000/svg" name[6,13] value[15,41]
    attributes[1]: Attribute[43,61] name="xmlns:q" value="urn:data" name[43,50] value[52,60]
    childNodes[0]: Element[62,80] name="rect" selfClosing name[63,67] content[80,80] startTag[62,80]
      attributes: Attribute[68,78] name="x" value="001.00" name[68,69] value[71,77]
    childNodes[1]: Element[80,113] name="s:rect" selfClosing name[81,87] content[113,113] startTag[80,113]
      attributes[0]: Attribute[88,98] name="x" value="001.00" name[88,89] value[91,97]
      attributes[1]: Attribute[99,111] name="q:x" value="001.00" name[99,102] value[104,110]
    childNodes[2]: Element[113,130] name="s:g" selfClosing name[114,117] content[130,130] startTag[113,130]
      attributes: Attribute[118,128] name="x" value="001.00" name[118,119] value[121,127]
    childNodes[3]: Element[130,157] name="s:unknown" selfClosing name[131,140] content[157,157] startTag[130,157]
      attributes: Attribute[141,155] name="width" value="001.00" name[141,146] value[148,154]
    childNodes[4]: Element[157,187] name="s:svg" selfClosing name[158,163] content[187,187] startTag[157,187]
      attributes: Attribute[164,185] name="viewbox" value="0 0 001 002" name[164,171] value[173,184]
    childNodes[5]: Element[187,229] name="s:rect" selfClosing name[188,194] content[229,229] startTag[187,229]
      attributes[0]: Attribute[195,216] name="xmlns:s" value="urn:foreign" name[195,202] value[204,215]
      attributes[1]: Attribute[217,227] name="x" value="001.00" name[217,218] value[220,226]
```

## prints {"mode":"beautify"}: code

```
<root xmlns:s="http://www.w3.org/2000/svg" xmlns:q="urn:data"><rect x="001.00"/><s:rect x="001.00" q:x="001.00"/><s:g x="001.00"/><s:unknown width="001.00"/><s:svg viewbox="0 0 001 002"/><s:rect xmlns:s="urn:foreign" x="001.00"/></root>
```

## prints {"mode":"minify","shortenSvgNumbers":true}: code

```
<root xmlns:s="http://www.w3.org/2000/svg" xmlns:q="urn:data"><rect x="001.00"/><s:rect x="1" q:x="001.00"/><s:g x="001.00"/><s:unknown width="001.00"/><s:svg viewbox="0 0 001 002"/><s:rect xmlns:s="urn:foreign" x="001.00"/></root>
```
