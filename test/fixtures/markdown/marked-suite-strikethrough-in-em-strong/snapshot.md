## tokenizes: tokens

```
enter:paragraph[0,7] enter:chunk-text[0,6] enter:data[0,6] exit:data[0,6] exit:chunk-text[0,6] exit:paragraph[0,7] enter:line-ending-blank[7,8] exit:line-ending-blank[7,8] enter:paragraph[8,17] enter:chunk-text[8,16] enter:data[8,16] exit:data[8,16] exit:chunk-text[8,16] exit:paragraph[8,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:paragraph[18,27] enter:chunk-text[18,26] enter:data[18,26] exit:data[18,26] exit:chunk-text[18,26] exit:paragraph[18,27] enter:line-ending-blank[27,28] exit:line-ending-blank[27,28] enter:paragraph[28,39] enter:chunk-text[28,38] enter:data[28,38] exit:data[28,38] exit:chunk-text[28,38] exit:paragraph[28,39] enter:line-ending-blank[39,40] exit:line-ending-blank[39,40] enter:paragraph[40,47] enter:chunk-text[40,46] enter:data[40,46] exit:data[40,46] exit:chunk-text[40,46] exit:paragraph[40,47] enter:line-ending-blank[47,48] exit:line-ending-blank[47,48] enter:paragraph[48,57] enter:chunk-text[48,56] enter:data[48,56] exit:data[48,56] exit:chunk-text[48,56] exit:paragraph[48,57] enter:line-ending-blank[57,58] exit:line-ending-blank[57,58] enter:paragraph[58,67] enter:chunk-text[58,66] enter:data[58,66] exit:data[58,66] exit:chunk-text[58,66] exit:paragraph[58,67] enter:line-ending-blank[67,68] exit:line-ending-blank[67,68] enter:paragraph[68,79] enter:chunk-text[68,78] enter:data[68,78] exit:data[68,78] exit:chunk-text[68,78] exit:paragraph[68,79] enter:line-ending-blank[79,80] exit:line-ending-blank[79,80] enter:paragraph[80,87] enter:chunk-text[80,86] enter:data[80,86] exit:data[80,86] exit:chunk-text[80,86] exit:paragraph[80,87] enter:line-ending-blank[87,88] exit:line-ending-blank[87,88] enter:paragraph[88,97] enter:chunk-text[88,96] enter:data[88,96] exit:data[88,96] exit:chunk-text[88,96] exit:paragraph[88,97] enter:line-ending-blank[97,98] exit:line-ending-blank[97,98] enter:paragraph[98,107] enter:chunk-text[98,106] enter:data[98,106] exit:data[98,106] exit:chunk-text[98,106] exit:paragraph[98,107] enter:line-ending-blank[107,108] exit:line-ending-blank[107,108] enter:paragraph[108,119] enter:chunk-text[108,118] enter:data[108,118] exit:data[108,118] exit:chunk-text[108,118] exit:paragraph[108,119] enter:line-ending-blank[119,120] exit:line-ending-blank[119,120] enter:paragraph[120,127] enter:chunk-text[120,126] enter:data[120,126] exit:data[120,126] exit:chunk-text[120,126] exit:paragraph[120,127] enter:line-ending-blank[127,128] exit:line-ending-blank[127,128] enter:paragraph[128,137] enter:chunk-text[128,136] enter:data[128,136] exit:data[128,136] exit:chunk-text[128,136] exit:paragraph[128,137] enter:line-ending-blank[137,138] exit:line-ending-blank[137,138] enter:paragraph[138,147] enter:chunk-text[138,146] enter:data[138,146] exit:data[138,146] exit:chunk-text[138,146] exit:paragraph[138,147] enter:line-ending-blank[147,148] exit:line-ending-blank[147,148] enter:paragraph[148,159] enter:chunk-text[148,158] enter:data[148,158] exit:data[148,158] exit:chunk-text[148,158] exit:paragraph[148,159] enter:line-ending-blank[159,160] exit:line-ending-blank[159,160] enter:paragraph[160,168] enter:chunk-text[160,167] enter:data[160,167] exit:data[160,167] exit:chunk-text[160,167] exit:paragraph[160,168] enter:line-ending-blank[168,169] exit:line-ending-blank[168,169] enter:paragraph[169,179] enter:chunk-text[169,178] enter:data[169,178] exit:data[169,178] exit:chunk-text[169,178] exit:paragraph[169,179] enter:line-ending-blank[179,180] exit:line-ending-blank[179,180] enter:paragraph[180,190] enter:chunk-text[180,189] enter:data[180,189] exit:data[180,189] exit:chunk-text[180,189] exit:paragraph[180,190] enter:line-ending-blank[190,191] exit:line-ending-blank[190,191] enter:paragraph[191,203] enter:chunk-text[191,202] enter:data[191,202] exit:data[191,202] exit:chunk-text[191,202] exit:paragraph[191,203] enter:line-ending-blank[203,204] exit:line-ending-blank[203,204] enter:paragraph[204,212] enter:chunk-text[204,211] enter:data[204,211] exit:data[204,211] exit:chunk-text[204,211] exit:paragraph[204,212] enter:line-ending-blank[212,213] exit:line-ending-blank[212,213] enter:paragraph[213,223] enter:chunk-text[213,222] enter:data[213,222] exit:data[213,222] exit:chunk-text[213,222] exit:paragraph[213,223] enter:line-ending-blank[223,224] exit:line-ending-blank[223,224] enter:paragraph[224,234] enter:chunk-text[224,233] enter:data[224,233] exit:data[224,233] exit:chunk-text[224,233] exit:paragraph[224,234] enter:line-ending-blank[234,235] exit:line-ending-blank[234,235] enter:paragraph[235,247] enter:chunk-text[235,246] enter:data[235,246] exit:data[235,246] exit:chunk-text[235,246] exit:paragraph[235,247] end=247
```

## parses: tree

```
Root[0,247]
  children[0]: Paragraph[0,7]
    children: Text[0,6] value="*~a~*b"
  children[1]: Paragraph[8,17]
    children: Text[8,16] value="*~~a~~*b"
  children[2]: Paragraph[18,27]
    children: Text[18,26] value="**~a~**b"
  children[3]: Paragraph[28,39]
    children: Text[28,38] value="**~~a~~**b"
  children[4]: Paragraph[40,47]
    children: Text[40,46] value="_~a~_b"
  children[5]: Paragraph[48,57]
    children: Text[48,56] value="_~~a~~_b"
  children[6]: Paragraph[58,67]
    children: Text[58,66] value="__~a~__b"
  children[7]: Paragraph[68,79]
    children: Text[68,78] value="__~~a~~__b"
  children[8]: Paragraph[80,87]
    children: Text[80,86] value="b*~a~*"
  children[9]: Paragraph[88,97]
    children: Text[88,96] value="b*~~a~~*"
  children[10]: Paragraph[98,107]
    children: Text[98,106] value="b**~a~**"
  children[11]: Paragraph[108,119]
    children: Text[108,118] value="b**~~a~~**"
  children[12]: Paragraph[120,127]
    children: Text[120,126] value="b_~a~_"
  children[13]: Paragraph[128,137]
    children: Text[128,136] value="b_~~a~~_"
  children[14]: Paragraph[138,147]
    children: Text[138,146] value="b__~a~__"
  children[15]: Paragraph[148,159]
    children: Text[148,158] value="b__~~a~~__"
  children[16]: Paragraph[160,168]
    children: Text[160,167] value="b*~a~*b"
  children[17]: Paragraph[169,179]
    children: Text[169,178] value="b*~~a~~*b"
  children[18]: Paragraph[180,190]
    children: Text[180,189] value="b**~a~**b"
  children[19]: Paragraph[191,203]
    children: Text[191,202] value="b**~~a~~**b"
  children[20]: Paragraph[204,212]
    children: Text[204,211] value="b_~a~_b"
  children[21]: Paragraph[213,223]
    children: Text[213,222] value="b_~~a~~_b"
  children[22]: Paragraph[224,234]
    children: Text[224,233] value="b__~a~__b"
  children[23]: Paragraph[235,247]
    children: Text[235,246] value="b__~~a~~__b"
```

## prints {"mode":"beautify"}: code

```
*~a~*b

*~~a~~*b

**~a~**b

**~~a~~**b

_~a~_b

_~~a~~_b

__~a~__b

__~~a~~__b

b*~a~*

b*~~a~~*

b**~a~**

b**~~a~~**

b_~a~_

b_~~a~~_

b__~a~__

b__~~a~~__

b*~a~*b

b*~~a~~*b

b**~a~**b

b**~~a~~**b

b_~a~_b

b_~~a~~_b

b__~a~__b

b__~~a~~__b
```

## prints {"mode":"copy"}: code

```
*~a~*b

*~~a~~*b

**~a~**b

**~~a~~**b

_~a~_b

_~~a~~_b

__~a~__b

__~~a~~__b

b*~a~*

b*~~a~~*

b**~a~**

b**~~a~~**

b_~a~_

b_~~a~~_

b__~a~__

b__~~a~~__

b*~a~*b

b*~~a~~*b

b**~a~**b

b**~~a~~**b

b_~a~_b

b_~~a~~_b

b__~a~__b

b__~~a~~__b

```
