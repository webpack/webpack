## tokenizes: tokens

```
comment[0,21|2,19|0,2]<? text[21,22] attr[27,32|34,60|33,34|60,61]" attr[62,69|71,78|70,71|78,79]" open[22,80|23,26] attr[83,85|87,89|86,87|89,90]" open[80,91|81,82] attr[97,98|100,101|99,100|101,102]" attr[103,104|106,107|105,106|107,108]" attr[109,114|116,117|115,116|117,118]" attr[119,125|127,128|126,127|128,129]" open[91,132|92,96|130,131]/ attr[138,139|141,142|140,141|142,143]" attr[144,145|147,148|146,147|148,149]" open[132,150|133,137] text[150,151] close[151,158|153,157] close[158,162|160,161] close[162,168|164,167] text[168,169] end=169
```

## parses: tree

```
Document[0,169]
  childNodes[0]: ProcessingInstruction[0,21] name="xml" value="version=\"1.0\""
  childNodes[1]: Element[22,168] name="svg" name[23,26] content[80,162] startTag[22,80] endTag[162,168]
    attributes[0]: Attribute[27,61] name="xmlns" value="http://www.w3.org/2000/svg" name[27,32] value[34,60]
    attributes[1]: Attribute[62,79] name="viewBox" value="0 0 4 4" name[62,69] value[71,78]
    childNodes: Element[80,162] name="g" name[81,82] content[91,158] startTag[80,91] endTag[158,162]
      attributes: Attribute[83,90] name="id" value="g3" name[83,85] value[87,89]
      childNodes[0]: Element[91,132] name="rect" selfClosing name[92,96] content[132,132] startTag[91,132]
        attributes[0]: Attribute[97,102] name="x" value="0" name[97,98] value[100,101]
        attributes[1]: Attribute[103,108] name="y" value="0" name[103,104] value[106,107]
        attributes[2]: Attribute[109,118] name="width" value="4" name[109,114] value[116,117]
        attributes[3]: Attribute[119,129] name="height" value="4" name[119,125] value[127,128]
      childNodes[1]: Element[132,158] name="text" name[133,137] content[150,151] startTag[132,150] endTag[151,158]
        attributes[0]: Attribute[138,143] name="x" value="1" name[138,139] value[141,142]
        attributes[1]: Attribute[144,149] name="y" value="3" name[144,145] value[147,148]
        childNodes: Text[150,151] value="3"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 4"><g id="g3"><rect x="0" y="0" width="4" height="4"/><text x="1" y="3">3</text></g></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 4"><g id="g3"><rect x="0" y="0" width="4" height="4"/><text x="1" y="3">3</text></g></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 4"><g id="g3"><rect x="0" y="0" width="4" height="4" /><text x="1" y="3">3</text></g></svg>

```
