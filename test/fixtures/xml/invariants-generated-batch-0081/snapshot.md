## tokenizes: tokens

```
comment[0,21|2,19|0,2]<? text[21,22] attr[27,32|34,60|33,34|60,61]" attr[62,69|71,79|70,71|79,80]" open[22,81|23,26] attr[84,86|88,91|87,88|91,92]" open[81,93|82,83] attr[99,100|102,103|101,102|103,104]" attr[105,106|108,109|107,108|109,110]" attr[111,116|118,119|117,118|119,120]" attr[121,127|129,131|128,129|131,132]" open[93,135|94,98|133,134]/ attr[141,142|144,145|143,144|145,146]" attr[147,148|150,152|149,150|152,153]" open[135,154|136,140] text[154,156] close[156,163|158,162] close[163,167|165,166] close[167,173|169,172] text[173,174] end=174
```

## parses: tree

```
Document[0,174]
  childNodes[0]: ProcessingInstruction[0,21] name="xml" value="version=\"1.0\""
  childNodes[1]: Element[22,173] name="svg" name[23,26] content[81,167] startTag[22,81] endTag[167,173]
    attributes[0]: Attribute[27,61] name="xmlns" value="http://www.w3.org/2000/svg" name[27,32] value[34,60]
    attributes[1]: Attribute[62,80] name="viewBox" value="0 0 8 20" name[62,69] value[71,79]
    childNodes: Element[81,167] name="g" name[82,83] content[93,163] startTag[81,93] endTag[163,167]
      attributes: Attribute[84,92] name="id" value="g81" name[84,86] value[88,91]
      childNodes[0]: Element[93,135] name="rect" selfClosing name[94,98] content[135,135] startTag[93,135]
        attributes[0]: Attribute[99,104] name="x" value="0" name[99,100] value[102,103]
        attributes[1]: Attribute[105,110] name="y" value="0" name[105,106] value[108,109]
        attributes[2]: Attribute[111,120] name="width" value="8" name[111,116] value[118,119]
        attributes[3]: Attribute[121,132] name="height" value="20" name[121,127] value[129,131]
      childNodes[1]: Element[135,163] name="text" name[136,140] content[154,156] startTag[135,154] endTag[156,163]
        attributes[0]: Attribute[141,146] name="x" value="1" name[141,142] value[144,145]
        attributes[1]: Attribute[147,153] name="y" value="19" name[147,148] value[150,152]
        childNodes: Text[154,156] value="81"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 20"><g id="g81"><rect x="0" y="0" width="8" height="20"/><text x="1" y="19">81</text></g></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 20"><g id="g81"><rect x="0" y="0" width="8" height="20"/><text x="1" y="19">81</text></g></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 20"><g id="g81"><rect x="0" y="0" width="8" height="20" /><text x="1" y="19">81</text></g></svg>

```
