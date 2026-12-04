## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[48,50|52,53|51,52|53,54]" open[40,56|41,47|54,55]/ attr[64,66|68,68|67,68|68,69]" open[56,71|57,63|69,70]/ attr[79,81|83,88|82,83|88,89]" open[71,91|72,78|89,90]/ attr[99,101|103,104|102,103|104,105]" open[91,107|92,98|105,106]/ close[107,113|109,112] end=113
```

## parses: tree

```
Document[0,113]
  childNodes: Element[0,113] name="svg" name[1,4] content[40,107] startTag[0,40] endTag[107,113]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,56] name="symbol" selfClosing name[41,47] content[56,56] startTag[40,56]
      attributes: Attribute[48,54] name="id" value="z" name[48,50] value[52,53]
    childNodes[1]: Element[56,71] name="symbol" selfClosing name[57,63] content[71,71] startTag[56,71]
      attributes: Attribute[64,69] name="id" name[64,66] value[68,68]
    childNodes[2]: Element[71,91] name="Symbol" selfClosing name[72,78] content[91,91] startTag[71,91]
      attributes: Attribute[79,89] name="id" value="upper" name[79,81] value[83,88]
    childNodes[3]: Element[91,107] name="symbol" selfClosing name[92,98] content[107,107] startTag[91,107]
      attributes: Attribute[99,105] name="id" value="a" name[99,101] value[103,104]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><symbol id="z"/><symbol id=""/><Symbol id="upper"/><symbol id="a"/></svg>
```
