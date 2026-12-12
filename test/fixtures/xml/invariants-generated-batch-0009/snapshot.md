## tokenizes: tokens

```
comment[0,21|2,19|0,2]<? text[21,22] attr[27,32|34,60|33,34|60,61]" attr[62,69|71,80|70,71|80,81]" open[22,82|23,26] attr[85,87|89,91|88,89|91,92]" open[82,93|83,84] attr[99,100|102,103|101,102|103,104]" attr[105,106|108,109|107,108|109,110]" attr[111,116|118,120|117,118|120,121]" attr[122,128|130,132|129,130|132,133]" open[93,136|94,98|134,135]/ attr[142,143|145,146|144,145|146,147]" attr[148,149|151,152|150,151|152,153]" open[136,154|137,141] text[154,155] close[155,162|157,161] close[162,166|164,165] close[166,172|168,171] text[172,173] end=173
```

## parses: tree

```
Document[0,173]
  childNodes[0]: ProcessingInstruction[0,21] name="xml" value="version=\"1.0\""
  childNodes[1]: Element[22,172] name="svg" name[23,26] content[82,166] startTag[22,82] endTag[166,172]
    attributes[0]: Attribute[27,61] name="xmlns" value="http://www.w3.org/2000/svg" name[27,32] value[34,60]
    attributes[1]: Attribute[62,81] name="viewBox" value="0 0 10 10" name[62,69] value[71,80]
    childNodes: Element[82,166] name="g" name[83,84] content[93,162] startTag[82,93] endTag[162,166]
      attributes: Attribute[85,92] name="id" value="g9" name[85,87] value[89,91]
      childNodes[0]: Element[93,136] name="rect" selfClosing name[94,98] content[136,136] startTag[93,136]
        attributes[0]: Attribute[99,104] name="x" value="0" name[99,100] value[102,103]
        attributes[1]: Attribute[105,110] name="y" value="0" name[105,106] value[108,109]
        attributes[2]: Attribute[111,121] name="width" value="10" name[111,116] value[118,120]
        attributes[3]: Attribute[122,133] name="height" value="10" name[122,128] value[130,132]
      childNodes[1]: Element[136,162] name="text" name[137,141] content[154,155] startTag[136,154] endTag[155,162]
        attributes[0]: Attribute[142,147] name="x" value="1" name[142,143] value[145,146]
        attributes[1]: Attribute[148,153] name="y" value="9" name[148,149] value[151,152]
        childNodes: Text[154,155] value="9"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><g id="g9"><rect x="0" y="0" width="10" height="10"/><text x="1" y="9">9</text></g></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><g id="g9"><rect x="0" y="0" width="10" height="10"/><text x="1" y="9">9</text></g></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><g id="g9"><rect x="0" y="0" width="10" height="10" /><text x="1" y="9">9</text></g></svg>

```
