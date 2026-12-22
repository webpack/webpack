## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,60|48,49|60,61]" open[0,62|1,4] attr[70,77|79,86|78,79|86,87]" open[62,89|63,69|87,88]/ attr[92,97|99,110|98,99|110,111]" attr[112,119|121,128|120,121|128,129]" open[89,131|90,91|129,130]/ attr[137,151|153,160|152,153|160,161]" open[131,163|132,136|161,162]/ close[163,169|165,168] end=169
```

## parses: tree

```
Document[0,169]
  childNodes: Element[0,169] name="svg" name[1,4] content[62,163] startTag[0,62] endTag[163,169]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,61] name="xmlns:p" value="urn:foreign" name[40,47] value[49,60]
    childNodes[0]: Element[62,89] name="custom" selfClosing name[63,69] content[89,89] startTag[62,89]
      attributes: Attribute[70,87] name="opacity" value="+000.50" name[70,77] value[79,86]
    childNodes[1]: Element[89,131] name="g" selfClosing name[90,91] content[131,131] startTag[89,131]
      attributes[0]: Attribute[92,111] name="xmlns" value="urn:foreign" name[92,97] value[99,110]
      attributes[1]: Attribute[112,129] name="opacity" value="+000.50" name[112,119] value[121,128]
    childNodes[2]: Element[131,163] name="path" selfClosing name[132,136] content[163,163] startTag[131,163]
      attributes: Attribute[137,161] name="p:stroke-width" value="0002.00" name[137,151] value[153,160]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:p="urn:foreign"><custom opacity="+000.50"/><g xmlns="urn:foreign" opacity="+000.50"/><path p:stroke-width="0002.00"/></svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:p="urn:foreign"><custom opacity=".5"/><g xmlns="urn:foreign" opacity="+000.50"/><path p:stroke-width="0002.00"/></svg>
```
