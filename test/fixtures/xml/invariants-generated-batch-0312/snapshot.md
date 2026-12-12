## tokenizes: tokens

```
comment[0,21|2,19|0,2]<? text[21,22] attr[27,32|34,60|33,34|60,61]" attr[62,69|71,79|70,71|79,80]" open[22,81|23,26] attr[84,86|88,92|87,88|92,93]" open[81,94|82,83] attr[100,101|103,104|102,103|104,105]" attr[106,107|109,110|108,109|110,111]" attr[112,117|119,121|118,119|121,122]" attr[123,129|131,132|130,131|132,133]" open[94,136|95,99|134,135]/ attr[142,143|145,146|144,145|146,147]" attr[148,149|151,152|150,151|152,153]" open[136,154|137,141] text[154,157] close[157,164|159,163] close[164,168|166,167] close[168,174|170,173] text[174,175] end=175
```

## parses: tree

```
Document[0,175]
  childNodes[0]: ProcessingInstruction[0,21] name="xml" value="version=\"1.0\""
  childNodes[1]: Element[22,174] name="svg" name[23,26] content[81,168] startTag[22,81] endTag[168,174]
    attributes[0]: Attribute[27,61] name="xmlns" value="http://www.w3.org/2000/svg" name[27,32] value[34,60]
    attributes[1]: Attribute[62,80] name="viewBox" value="0 0 17 3" name[62,69] value[71,79]
    childNodes: Element[81,168] name="g" name[82,83] content[94,164] startTag[81,94] endTag[164,168]
      attributes: Attribute[84,93] name="id" value="g312" name[84,86] value[88,92]
      childNodes[0]: Element[94,136] name="rect" selfClosing name[95,99] content[136,136] startTag[94,136]
        attributes[0]: Attribute[100,105] name="x" value="0" name[100,101] value[103,104]
        attributes[1]: Attribute[106,111] name="y" value="0" name[106,107] value[109,110]
        attributes[2]: Attribute[112,122] name="width" value="17" name[112,117] value[119,121]
        attributes[3]: Attribute[123,133] name="height" value="3" name[123,129] value[131,132]
      childNodes[1]: Element[136,164] name="text" name[137,141] content[154,157] startTag[136,154] endTag[157,164]
        attributes[0]: Attribute[142,147] name="x" value="1" name[142,143] value[145,146]
        attributes[1]: Attribute[148,153] name="y" value="2" name[148,149] value[151,152]
        childNodes: Text[154,157] value="312"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 17 3"><g id="g312"><rect x="0" y="0" width="17" height="3"/><text x="1" y="2">312</text></g></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 17 3"><g id="g312"><rect x="0" y="0" width="17" height="3"/><text x="1" y="2">312</text></g></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 17 3"><g id="g312"><rect x="0" y="0" width="17" height="3" /><text x="1" y="2">312</text></g></svg>

```
