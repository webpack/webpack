## tokenizes: tokens

```
attr[5,10|12,23|11,12|23,24]" open[0,25|1,4] attr[33,35|37,38|36,37|38,39]" open[25,41|26,32|39,40]/ attr[49,51|53,54|52,53|54,55]" open[41,57|42,48|55,56]/ close[57,63|59,62] end=63
```

## parses: tree

```
Document[0,63]
  childNodes: Element[0,63] name="svg" name[1,4] content[25,57] startTag[0,25] endTag[57,63]
    attributes: Attribute[5,24] name="xmlns" value="urn:foreign" name[5,10] value[12,23]
    childNodes[0]: Element[25,41] name="symbol" selfClosing name[26,32] content[41,41] startTag[25,41]
      attributes: Attribute[33,39] name="id" value="z" name[33,35] value[37,38]
    childNodes[1]: Element[41,57] name="symbol" selfClosing name[42,48] content[57,57] startTag[41,57]
      attributes: Attribute[49,55] name="id" value="a" name[49,51] value[53,54]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="urn:foreign"><symbol id="z"/><symbol id="a"/></svg>
```
