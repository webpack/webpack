## tokenizes: tokens

```
attr[5,7|8,13] open[0,14|1,4] open[14,17|15,16] open[17,20|18,19] text[20,21] close[21,25|23,24] close[25,29|27,28] open[29,32|30,31] open[32,35|33,34] text[35,36] close[36,40|38,39] close[40,44|42,43] open[44,47|45,46] open[47,50|48,49] text[50,51] close[51,55|53,54] close[55,59|57,58] open[59,62|60,61] open[62,65|63,64] text[65,66] close[66,70|68,69] close[70,74|72,73] open[74,77|75,76] open[77,80|78,79] text[80,81] close[81,85|83,84] close[85,89|87,88] open[89,92|90,91] open[92,95|93,94] text[95,96] close[96,100|98,99] close[100,104|102,103] open[104,107|105,106] open[107,110|108,109] text[110,111] close[111,115|113,114] close[115,119|117,118] open[119,122|120,121] open[122,125|123,124] text[125,126] close[126,130|128,129] close[130,134|132,133] open[134,137|135,136] open[137,140|138,139] text[140,141] close[141,145|143,144] close[145,149|147,148] open[149,152|150,151] open[152,155|153,154] text[155,156] close[156,160|158,159] close[160,164|162,163] close[164,170|166,169] end=170
```

## parses: tree

```
Document[0,170]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,170] name="div" name[1,4] content[14,164] startTag[0,14] endTag[164,170]
        attributes: Attribute[5,13] name="id" value="outer" name[5,7] value[8,13]
        childNodes[0]: Element[14,29] name="p" name[15,16] content[17,25] startTag[14,17] endTag[25,29]
          childNodes: Element[17,25] name="b" name[18,19] content[20,21] startTag[17,20] endTag[21,25]
            childNodes: Text[20,21] value="x"
        childNodes[1]: Element[29,44] name="p" name[30,31] content[32,40] startTag[29,32] endTag[40,44]
          childNodes: Element[32,40] name="b" name[33,34] content[35,36] startTag[32,35] endTag[36,40]
            childNodes: Text[35,36] value="x"
        childNodes[2]: Element[44,59] name="p" name[45,46] content[47,55] startTag[44,47] endTag[55,59]
          childNodes: Element[47,55] name="b" name[48,49] content[50,51] startTag[47,50] endTag[51,55]
            childNodes: Text[50,51] value="x"
        childNodes[3]: Element[59,74] name="p" name[60,61] content[62,70] startTag[59,62] endTag[70,74]
          childNodes: Element[62,70] name="b" name[63,64] content[65,66] startTag[62,65] endTag[66,70]
            childNodes: Text[65,66] value="x"
        childNodes[4]: Element[74,89] name="p" name[75,76] content[77,85] startTag[74,77] endTag[85,89]
          childNodes: Element[77,85] name="b" name[78,79] content[80,81] startTag[77,80] endTag[81,85]
            childNodes: Text[80,81] value="x"
        childNodes[5]: Element[89,104] name="p" name[90,91] content[92,100] startTag[89,92] endTag[100,104]
          childNodes: Element[92,100] name="b" name[93,94] content[95,96] startTag[92,95] endTag[96,100]
            childNodes: Text[95,96] value="x"
        childNodes[6]: Element[104,119] name="p" name[105,106] content[107,115] startTag[104,107] endTag[115,119]
          childNodes: Element[107,115] name="b" name[108,109] content[110,111] startTag[107,110] endTag[111,115]
            childNodes: Text[110,111] value="x"
        childNodes[7]: Element[119,134] name="p" name[120,121] content[122,130] startTag[119,122] endTag[130,134]
          childNodes: Element[122,130] name="b" name[123,124] content[125,126] startTag[122,125] endTag[126,130]
            childNodes: Text[125,126] value="x"
        childNodes[8]: Element[134,149] name="p" name[135,136] content[137,145] startTag[134,137] endTag[145,149]
          childNodes: Element[137,145] name="b" name[138,139] content[140,141] startTag[137,140] endTag[141,145]
            childNodes: Text[140,141] value="x"
        childNodes[9]: Element[149,164] name="p" name[150,151] content[152,160] startTag[149,152] endTag[160,164]
          childNodes: Element[152,160] name="b" name[153,154] content[155,156] startTag[152,155] endTag[156,160]
            childNodes: Text[155,156] value="x"
```

## parses: errors

```
warning[0,14]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div id="outer"
  ><p><b>x</b></p
  ><p><b>x</b></p
  ><p><b>x</b></p
  ><p><b>x</b></p
  ><p><b>x</b></p
  ><p><b>x</b></p
  ><p><b>x</b></p
  ><p><b>x</b></p
  ><p><b>x</b></p
  ><p><b>x</b></p></div
>
```

## prints {"mode":"minify"}: code

```
<div id=outer><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b></div>
```

## prints {"visit":{"fixture":"ends"},"check":{"fixture":"endAtEnter"}}: check

```
{"asserted":[170]}
```

## prints {"visit":{"fixture":"ends"},"check":{"fixture":"endAtEnter"}}: visits

```
enter 170
exit 170
```

## prints {"mode":"copy"}: code

```
<div id=outer><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p></div>
```
