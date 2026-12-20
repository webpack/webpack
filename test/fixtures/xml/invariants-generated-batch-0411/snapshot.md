## tokenizes: tokens

```
comment[0,21|2,19|0,2]<? text[21,22] attr[27,32|34,60|33,34|60,61]" attr[62,69|71,78|70,71|78,79]" open[22,80|23,26] attr[83,85|87,91|86,87|91,92]" open[80,93|81,82] attr[99,100|102,103|101,102|103,104]" attr[105,106|108,109|107,108|109,110]" attr[111,116|118,119|117,118|119,120]" attr[121,127|129,130|128,129|130,131]" open[93,134|94,98|132,133]/ attr[140,141|143,144|142,143|144,145]" attr[146,147|149,150|148,149|150,151]" open[134,152|135,139] text[152,155] close[155,162|157,161] close[162,166|164,165] close[166,172|168,171] text[172,173] end=173
```

## parses: tree

```
Document[0,173]
  childNodes[0]: ProcessingInstruction[0,21] name="xml" value="version=\"1.0\""
  childNodes[1]: Element[22,172] name="svg" name[23,26] content[80,166] startTag[22,80] endTag[166,172]
    attributes[0]: Attribute[27,61] name="xmlns" value="http://www.w3.org/2000/svg" name[27,32] value[34,60]
    attributes[1]: Attribute[62,79] name="viewBox" value="0 0 5 9" name[62,69] value[71,78]
    childNodes: Element[80,166] name="g" name[81,82] content[93,162] startTag[80,93] endTag[162,166]
      attributes: Attribute[83,92] name="id" value="g411" name[83,85] value[87,91]
      childNodes[0]: Element[93,134] name="rect" selfClosing name[94,98] content[134,134] startTag[93,134]
        attributes[0]: Attribute[99,104] name="x" value="0" name[99,100] value[102,103]
        attributes[1]: Attribute[105,110] name="y" value="0" name[105,106] value[108,109]
        attributes[2]: Attribute[111,120] name="width" value="5" name[111,116] value[118,119]
        attributes[3]: Attribute[121,131] name="height" value="9" name[121,127] value[129,130]
      childNodes[1]: Element[134,162] name="text" name[135,139] content[152,155] startTag[134,152] endTag[155,162]
        attributes[0]: Attribute[140,145] name="x" value="1" name[140,141] value[143,144]
        attributes[1]: Attribute[146,151] name="y" value="8" name[146,147] value[149,150]
        childNodes: Text[152,155] value="411"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 5 9"><g id="g411"><rect x="0" y="0" width="5" height="9"/><text x="1" y="8">411</text></g></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 5 9"><g id="g411"><rect x="0" y="0" width="5" height="9"/><text x="1" y="8">411</text></g></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 5 9"><g id="g411"><rect x="0" y="0" width="5" height="9" /><text x="1" y="8">411</text></g></svg>

```
