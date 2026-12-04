## tokenizes: tokens

```
open[0,6|1,5] open[6,12|7,11] text[12,13] open[13,16|14,15] attr[22,26|28,29|27,28|29,30]" open[16,31|17,21] text[31,47] close[47,51|49,50] text[51,52] open[52,55|53,54] text[55,72] close[72,76|74,75] close[76,83|78,82] text[83,84] open[84,87|85,86] open[87,90|88,89] open[90,93|91,92] text[93,108] close[108,112|110,111] text[112,119] close[119,123|121,122] end=123
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,123] name="html" name[1,5] content[6,123] startTag[0,6]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[6,123] name="body" name[7,11] content[12,123] startTag[6,12]
      childNodes[0]: Text[12,13] value="\n"
      childNodes[1]: Element[13,51] name="p" name[14,15] content[16,47] startTag[13,16] endTag[47,51]
        childNodes: Element[16,47] name="font" name[17,21] content[31,47] startTag[16,31]
          attributes: Attribute[22,30] name="size" value="7" name[22,26] value[28,29]
          childNodes: Text[31,47] value="First paragraph."
      childNodes[2]: Element[0,83] name="font"
        attributes: Attribute[-1,-1] name="size" value="7"
        childNodes[0]: Text[51,52] value="\n"
        childNodes[1]: Element[52,76] name="p" name[53,54] content[55,72] startTag[52,55] endTag[72,76]
          childNodes: Text[55,72] value="Second paragraph."
      childNodes[3]: Text[83,84] value="\n"
      childNodes[4]: Element[84,87] name="b" name[85,86] content[87,87] startTag[84,87]
      childNodes[5]: Element[87,123] name="p" name[88,89] content[90,119] startTag[87,90] endTag[119,123]
        childNodes[0]: Element[0,112] name="b"
          childNodes: Element[90,112] name="i" name[91,92] content[93,112] startTag[90,93]
            childNodes: Text[93,108] value="Bold and Italic"
        childNodes[1]: Element[0,0] name="i"
          childNodes: Text[112,119] value=" Italic"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[47,51]:unexpected-end-tag warning[108,112]:adoption-agency-1.3 warning[108,112]:adoption-agency-1.3 warning[119,123]:unexpected-end-tag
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
  childNodes: Element[0,123] name="html" name[1,5] content[6,123] startTag[0,6]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[6,123] name="body" name[7,11] content[12,123] startTag[6,12]
      childNodes[0]: Text[12,13] value="\n"
      childNodes[1]: Element[13,51] name="p" name[14,15] content[16,47] startTag[13,16] endTag[47,51]
        childNodes: Element[16,47] name="font" name[17,21] content[31,47] startTag[16,31]
          attributes: Attribute[22,30] name="size" value="7" name[22,26] value[28,29]
          childNodes: Text[31,47] value="First paragraph."
      childNodes[2]: Element[0,83] name="font"
        attributes: Attribute[-1,-1] name="size" value="7"
        childNodes[0]: Text[51,52] value="\n"
        childNodes[1]: Element[52,76] name="p" name[53,54] content[55,72] startTag[52,55] endTag[72,76]
          childNodes: Text[55,72] value="Second paragraph."
      childNodes[3]: Text[83,84] value="\n"
      childNodes[4]: Element[84,87] name="b" name[85,86] content[87,87] startTag[84,87]
      childNodes[5]: Element[87,123] name="p" name[88,89] content[90,119] startTag[87,90] endTag[119,123]
        childNodes[0]: Element[0,112] name="b"
          childNodes: Element[90,112] name="i" name[91,92] content[93,112] startTag[90,93]
            childNodes: Text[93,108] value="Bold and Italic"
        childNodes[1]: Element[0,0] name="i"
          childNodes: Text[112,119] value=" Italic"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[47,51]:unexpected-end-tag warning[108,112]:adoption-agency-1.3 warning[108,112]:adoption-agency-1.3 warning[119,123]:unexpected-end-tag
```
