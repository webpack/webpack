## tokenizes: tokens

```
comment[0,21|2,19|0,2]<? text[21,22] attr[27,32|34,60|33,34|60,61]" attr[62,69|71,80|70,71|80,81]" open[22,82|23,26] attr[85,87|89,92|88,89|92,93]" open[82,94|83,84] attr[100,101|103,104|102,103|104,105]" attr[106,107|109,110|108,109|110,111]" attr[112,117|119,121|118,119|121,122]" attr[123,129|131,133|130,131|133,134]" open[94,137|95,99|135,136]/ attr[143,144|146,147|145,146|147,148]" attr[149,150|152,154|151,152|154,155]" open[137,156|138,142] text[156,158] close[158,165|160,164] close[165,169|167,168] close[169,175|171,174] text[175,176] end=176
```

## parses: tree

```
Document[0,176]
  childNodes[0]: ProcessingInstruction[0,21] name="xml" value="version=\"1.0\""
  childNodes[1]: Element[22,175] name="svg" name[23,26] content[82,169] startTag[22,82] endTag[169,175]
    attributes[0]: Attribute[27,61] name="xmlns" value="http://www.w3.org/2000/svg" name[27,32] value[34,60]
    attributes[1]: Attribute[62,81] name="viewBox" value="0 0 21 21" name[62,69] value[71,80]
    childNodes: Element[82,169] name="g" name[83,84] content[94,165] startTag[82,94] endTag[165,169]
      attributes: Attribute[85,93] name="id" value="g20" name[85,87] value[89,92]
      childNodes[0]: Element[94,137] name="rect" selfClosing name[95,99] content[137,137] startTag[94,137]
        attributes[0]: Attribute[100,105] name="x" value="0" name[100,101] value[103,104]
        attributes[1]: Attribute[106,111] name="y" value="0" name[106,107] value[109,110]
        attributes[2]: Attribute[112,122] name="width" value="21" name[112,117] value[119,121]
        attributes[3]: Attribute[123,134] name="height" value="21" name[123,129] value[131,133]
      childNodes[1]: Element[137,165] name="text" name[138,142] content[156,158] startTag[137,156] endTag[158,165]
        attributes[0]: Attribute[143,148] name="x" value="1" name[143,144] value[146,147]
        attributes[1]: Attribute[149,155] name="y" value="20" name[149,150] value[152,154]
        childNodes: Text[156,158] value="20"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 21"><g id="g20"><rect x="0" y="0" width="21" height="21"/><text x="1" y="20">20</text></g></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 21"><g id="g20"><rect x="0" y="0" width="21" height="21"/><text x="1" y="20">20</text></g></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 21"><g id="g20"><rect x="0" y="0" width="21" height="21" /><text x="1" y="20">20</text></g></svg>

```
