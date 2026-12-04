## tokenizes: tokens

```
open[0,6|1,5] text[6,7] open[7,10|8,9] attr[16,20|21,22] open[10,23|11,15] text[23,39] close[39,46|41,45] close[46,50|48,49] attr[56,60|61,62] open[50,63|51,55] text[63,64] open[64,67|65,66] text[67,84] close[84,88|86,87] close[88,95|90,94] text[95,96] open[96,99|97,98] close[99,103|101,102] open[103,106|104,105] open[106,109|107,108] open[109,112|110,111] text[112,127] close[127,131|129,130] close[131,135|133,134] open[135,138|136,137] text[138,145] close[145,149|147,148] close[149,156|151,155] end=156
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,156] name="body" name[1,5] content[6,149] startTag[0,6] endTag[149,156]
      childNodes[0]: Text[6,7] value="\n"
      childNodes[1]: Element[7,50] name="p" name[8,9] content[10,46] startTag[7,10] endTag[46,50]
        childNodes: Element[10,46] name="font" name[11,15] content[23,39] startTag[10,23] endTag[39,46]
          attributes: Attribute[16,22] name="size" value="7" name[16,20] value[21,22]
          childNodes: Text[23,39] value="First paragraph."
      childNodes[2]: Element[50,95] name="font" name[51,55] content[63,88] startTag[50,63] endTag[88,95]
        attributes: Attribute[56,62] name="size" value="7" name[56,60] value[61,62]
        childNodes[0]: Text[63,64] value="\n"
        childNodes[1]: Element[64,88] name="p" name[65,66] content[67,84] startTag[64,67] endTag[84,88]
          childNodes: Text[67,84] value="Second paragraph."
      childNodes[3]: Text[95,96] value="\n"
      childNodes[4]: Element[96,103] name="b" name[97,98] content[99,99] startTag[96,99] endTag[99,103]
      childNodes[5]: Element[103,156] name="p" name[104,105] content[106,156] startTag[103,106]
        childNodes[0]: Element[106,135] name="b" name[107,108] content[109,131] startTag[106,109] endTag[131,135]
          childNodes: Element[109,131] name="i" name[110,111] content[112,127] startTag[109,112] endTag[127,131]
            childNodes: Text[112,127] value="Bold and Italic"
        childNodes[1]: Element[135,149] name="i" name[136,137] content[138,145] startTag[135,138] endTag[145,149]
          childNodes: Text[138,145] value=" Italic"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<body>
<p><font size=7>First paragraph.</font></p><font size=7>
<p>Second paragraph.</p></font>
<b></b><p><b><i>Bold and Italic</i></b><i> Italic</i></body>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,156] name="body" name[1,5] content[6,149] startTag[0,6] endTag[149,156]
      childNodes[0]: Text[6,7] value="\n"
      childNodes[1]: Element[7,50] name="p" name[8,9] content[10,46] startTag[7,10] endTag[46,50]
        childNodes: Element[10,46] name="font" name[11,15] content[23,39] startTag[10,23] endTag[39,46]
          attributes: Attribute[16,22] name="size" value="7" name[16,20] value[21,22]
          childNodes: Text[23,39] value="First paragraph."
      childNodes[2]: Element[50,95] name="font" name[51,55] content[63,88] startTag[50,63] endTag[88,95]
        attributes: Attribute[56,62] name="size" value="7" name[56,60] value[61,62]
        childNodes[0]: Text[63,64] value="\n"
        childNodes[1]: Element[64,88] name="p" name[65,66] content[67,84] startTag[64,67] endTag[84,88]
          childNodes: Text[67,84] value="Second paragraph."
      childNodes[3]: Text[95,96] value="\n"
      childNodes[4]: Element[96,103] name="b" name[97,98] content[99,99] startTag[96,99] endTag[99,103]
      childNodes[5]: Element[103,156] name="p" name[104,105] content[106,156] startTag[103,106]
        childNodes[0]: Element[106,135] name="b" name[107,108] content[109,131] startTag[106,109] endTag[131,135]
          childNodes: Element[109,131] name="i" name[110,111] content[112,127] startTag[109,112] endTag[127,131]
            childNodes: Text[112,127] value="Bold and Italic"
        childNodes[1]: Element[135,149] name="i" name[136,137] content[138,145] startTag[135,138] endTag[145,149]
          childNodes: Text[138,145] value=" Italic"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```
