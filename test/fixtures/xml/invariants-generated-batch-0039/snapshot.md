## tokenizes: tokens

```
comment[0,21|2,19|0,2]<? text[21,22] attr[27,32|34,60|33,34|60,61]" attr[62,69|71,78|70,71|78,79]" open[22,80|23,26] attr[83,85|87,90|86,87|90,91]" open[80,92|81,82] attr[98,99|101,102|100,101|102,103]" attr[104,105|107,108|106,107|108,109]" attr[110,115|117,118|116,117|118,119]" attr[120,126|128,129|127,128|129,130]" open[92,133|93,97|131,132]/ attr[139,140|142,143|141,142|143,144]" attr[145,146|148,149|147,148|149,150]" open[133,151|134,138] text[151,153] close[153,160|155,159] close[160,164|162,163] close[164,170|166,169] text[170,171] end=171
```

## parses: tree

```
Document[0,171]
  childNodes[0]: ProcessingInstruction[0,21] name="xml" value="version=\"1.0\""
  childNodes[1]: Element[22,170] name="svg" name[23,26] content[80,164] startTag[22,80] endTag[164,170]
    attributes[0]: Attribute[27,61] name="xmlns" value="http://www.w3.org/2000/svg" name[27,32] value[34,60]
    attributes[1]: Attribute[62,79] name="viewBox" value="0 0 3 9" name[62,69] value[71,78]
    childNodes: Element[80,164] name="g" name[81,82] content[92,160] startTag[80,92] endTag[160,164]
      attributes: Attribute[83,91] name="id" value="g39" name[83,85] value[87,90]
      childNodes[0]: Element[92,133] name="rect" selfClosing name[93,97] content[133,133] startTag[92,133]
        attributes[0]: Attribute[98,103] name="x" value="0" name[98,99] value[101,102]
        attributes[1]: Attribute[104,109] name="y" value="0" name[104,105] value[107,108]
        attributes[2]: Attribute[110,119] name="width" value="3" name[110,115] value[117,118]
        attributes[3]: Attribute[120,130] name="height" value="9" name[120,126] value[128,129]
      childNodes[1]: Element[133,160] name="text" name[134,138] content[151,153] startTag[133,151] endTag[153,160]
        attributes[0]: Attribute[139,144] name="x" value="1" name[139,140] value[142,143]
        attributes[1]: Attribute[145,150] name="y" value="8" name[145,146] value[148,149]
        childNodes: Text[151,153] value="39"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 9"><g id="g39"><rect x="0" y="0" width="3" height="9"/><text x="1" y="8">39</text></g></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 9"><g id="g39"><rect x="0" y="0" width="3" height="9"/><text x="1" y="8">39</text></g></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 9"><g id="g39"><rect x="0" y="0" width="3" height="9" /><text x="1" y="8">39</text></g></svg>

```
