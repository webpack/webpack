## tokenizes: tokens

```
comment[0,21|2,19|0,2]<? text[21,22] attr[27,32|34,60|33,34|60,61]" attr[62,69|71,80|70,71|80,81]" open[22,82|23,26] attr[85,87|89,93|88,89|93,94]" open[82,95|83,84] attr[101,102|104,105|103,104|105,106]" attr[107,108|110,111|109,110|111,112]" attr[113,118|120,122|119,120|122,123]" attr[124,130|132,134|131,132|134,135]" open[95,138|96,100|136,137]/ attr[144,145|147,148|146,147|148,149]" attr[150,151|153,155|152,153|155,156]" open[138,157|139,143] text[157,160] close[160,167|162,166] close[167,171|169,170] close[171,177|173,176] text[177,178] end=178
```

## parses: tree

```
Document[0,178]
  childNodes[0]: ProcessingInstruction[0,21] name="xml" value="version=\"1.0\""
  childNodes[1]: Element[22,177] name="svg" name[23,26] content[82,171] startTag[22,82] endTag[171,177]
    attributes[0]: Attribute[27,61] name="xmlns" value="http://www.w3.org/2000/svg" name[27,32] value[34,60]
    attributes[1]: Attribute[62,81] name="viewBox" value="0 0 17 21" name[62,69] value[71,80]
    childNodes: Element[82,171] name="g" name[83,84] content[95,167] startTag[82,95] endTag[167,171]
      attributes: Attribute[85,94] name="id" value="g423" name[85,87] value[89,93]
      childNodes[0]: Element[95,138] name="rect" selfClosing name[96,100] content[138,138] startTag[95,138]
        attributes[0]: Attribute[101,106] name="x" value="0" name[101,102] value[104,105]
        attributes[1]: Attribute[107,112] name="y" value="0" name[107,108] value[110,111]
        attributes[2]: Attribute[113,123] name="width" value="17" name[113,118] value[120,122]
        attributes[3]: Attribute[124,135] name="height" value="21" name[124,130] value[132,134]
      childNodes[1]: Element[138,167] name="text" name[139,143] content[157,160] startTag[138,157] endTag[160,167]
        attributes[0]: Attribute[144,149] name="x" value="1" name[144,145] value[147,148]
        attributes[1]: Attribute[150,156] name="y" value="20" name[150,151] value[153,155]
        childNodes: Text[157,160] value="423"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 17 21"><g id="g423"><rect x="0" y="0" width="17" height="21"/><text x="1" y="20">423</text></g></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 17 21"><g id="g423"><rect x="0" y="0" width="17" height="21"/><text x="1" y="20">423</text></g></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 17 21"><g id="g423"><rect x="0" y="0" width="17" height="21" /><text x="1" y="20">423</text></g></svg>

```
