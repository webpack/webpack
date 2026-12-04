## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[48,50|52,57|51,52|57,58]" open[40,60|41,47|58,59]/ close[60,66|62,65] end=66
```

## parses: tree

```
Document[0,66]
  childNodes: Element[0,66] name="svg" name[1,4] content[40,60] startTag[0,40] endTag[60,66]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,60] name="symbol" selfClosing name[41,47] content[60,60] startTag[40,60]
      attributes: Attribute[48,58] name="id" value="alone" name[48,50] value[52,57]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><symbol id="alone"/></svg>
```
