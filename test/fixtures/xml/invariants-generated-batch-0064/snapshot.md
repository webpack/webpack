## tokenizes: tokens

```
comment[0,21|2,19|0,2]<? text[21,22] attr[27,32|34,60|33,34|60,61]" attr[62,69|71,79|70,71|79,80]" open[22,81|23,26] attr[84,86|88,91|87,88|91,92]" open[81,93|82,83] attr[99,100|102,103|101,102|103,104]" attr[105,106|108,109|107,108|109,110]" attr[111,116|118,120|117,118|120,121]" attr[122,128|130,131|129,130|131,132]" open[93,135|94,98|133,134]/ attr[141,142|144,145|143,144|145,146]" attr[147,148|150,151|149,150|151,152]" open[135,153|136,140] text[153,155] close[155,162|157,161] close[162,166|164,165] close[166,172|168,171] text[172,173] end=173
```

## parses: tree

```
Document[0,173]
  childNodes[0]: ProcessingInstruction[0,21] name="xml" value="version=\"1.0\""
  childNodes[1]: Element[22,172] name="svg" name[23,26] content[81,166] startTag[22,81] endTag[166,172]
    attributes[0]: Attribute[27,61] name="xmlns" value="http://www.w3.org/2000/svg" name[27,32] value[34,60]
    attributes[1]: Attribute[62,80] name="viewBox" value="0 0 28 3" name[62,69] value[71,79]
    childNodes: Element[81,166] name="g" name[82,83] content[93,162] startTag[81,93] endTag[162,166]
      attributes: Attribute[84,92] name="id" value="g64" name[84,86] value[88,91]
      childNodes[0]: Element[93,135] name="rect" selfClosing name[94,98] content[135,135] startTag[93,135]
        attributes[0]: Attribute[99,104] name="x" value="0" name[99,100] value[102,103]
        attributes[1]: Attribute[105,110] name="y" value="0" name[105,106] value[108,109]
        attributes[2]: Attribute[111,121] name="width" value="28" name[111,116] value[118,120]
        attributes[3]: Attribute[122,132] name="height" value="3" name[122,128] value[130,131]
      childNodes[1]: Element[135,162] name="text" name[136,140] content[153,155] startTag[135,153] endTag[155,162]
        attributes[0]: Attribute[141,146] name="x" value="1" name[141,142] value[144,145]
        attributes[1]: Attribute[147,152] name="y" value="2" name[147,148] value[150,151]
        childNodes: Text[153,155] value="64"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 3"><g id="g64"><rect x="0" y="0" width="28" height="3"/><text x="1" y="2">64</text></g></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 3"><g id="g64"><rect x="0" y="0" width="28" height="3"/><text x="1" y="2">64</text></g></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 3"><g id="g64"><rect x="0" y="0" width="28" height="3" /><text x="1" y="2">64</text></g></svg>

```
