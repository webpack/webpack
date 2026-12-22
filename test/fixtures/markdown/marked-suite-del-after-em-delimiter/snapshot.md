## tokenizes: tokens

```
enter:paragraph[0,13] enter:chunk-text[0,12] enter:data[0,12] exit:data[0,12] exit:chunk-text[0,12] exit:paragraph[0,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:paragraph[14,25] enter:chunk-text[14,24] enter:data[14,24] exit:data[14,24] exit:chunk-text[14,24] exit:paragraph[14,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:paragraph[26,37] enter:chunk-text[26,36] enter:data[26,36] exit:data[26,36] exit:chunk-text[26,36] exit:paragraph[26,37] enter:line-ending-blank[37,38] exit:line-ending-blank[37,38] enter:paragraph[38,47] enter:chunk-text[38,46] enter:data[38,46] exit:data[38,46] exit:chunk-text[38,46] exit:paragraph[38,47] enter:line-ending-blank[47,48] exit:line-ending-blank[47,48] enter:paragraph[48,62] enter:chunk-text[48,61] enter:data[48,61] exit:data[48,61] exit:chunk-text[48,61] exit:paragraph[48,62] enter:line-ending-blank[62,63] exit:line-ending-blank[62,63] enter:paragraph[63,75] enter:chunk-text[63,74] enter:data[63,74] exit:data[63,74] exit:chunk-text[63,74] exit:paragraph[63,75] enter:line-ending-blank[75,76] exit:line-ending-blank[75,76] enter:paragraph[76,88] enter:chunk-text[76,87] enter:data[76,87] exit:data[76,87] exit:chunk-text[76,87] exit:paragraph[76,88] enter:line-ending-blank[88,89] exit:line-ending-blank[88,89] enter:paragraph[89,101] enter:chunk-text[89,100] enter:data[89,100] exit:data[89,100] exit:chunk-text[89,100] exit:paragraph[89,101] enter:line-ending-blank[101,102] exit:line-ending-blank[101,102] enter:paragraph[102,116] enter:chunk-text[102,115] enter:data[102,115] exit:data[102,115] exit:chunk-text[102,115] exit:paragraph[102,116] enter:line-ending-blank[116,117] exit:line-ending-blank[116,117] enter:paragraph[117,133] enter:chunk-text[117,132] enter:data[117,132] exit:data[117,132] exit:chunk-text[117,132] exit:paragraph[117,133] enter:line-ending-blank[133,134] exit:line-ending-blank[133,134] enter:paragraph[134,146] enter:chunk-text[134,145] enter:data[134,145] exit:data[134,145] exit:chunk-text[134,145] exit:paragraph[134,146] enter:line-ending-blank[146,147] exit:line-ending-blank[146,147] enter:paragraph[147,165] enter:chunk-text[147,164] enter:data[147,159] exit:data[147,159] enter:emphasis[159,164] enter:attention-sequence[159,160] exit:attention-sequence[159,160] enter:chunk-text[160,163] enter:data[160,163] exit:data[160,163] exit:chunk-text[160,163] enter:attention-sequence[163,164] exit:attention-sequence[163,164] exit:emphasis[159,164] exit:chunk-text[147,164] exit:paragraph[147,165] enter:line-ending-blank[165,166] exit:line-ending-blank[165,166] enter:paragraph[166,184] enter:chunk-text[166,183] enter:data[166,178] exit:data[166,178] enter:emphasis[178,183] enter:attention-sequence[178,179] exit:attention-sequence[178,179] enter:chunk-text[179,182] enter:data[179,182] exit:data[179,182] exit:chunk-text[179,182] enter:attention-sequence[182,183] exit:attention-sequence[182,183] exit:emphasis[178,183] exit:chunk-text[166,183] exit:paragraph[166,184] enter:line-ending-blank[184,185] exit:line-ending-blank[184,185] enter:paragraph[185,200] enter:chunk-text[185,199] enter:data[185,186] exit:data[185,186] enter:character-escape[186,188] exit:character-escape[186,188] enter:data[188,199] exit:data[188,199] exit:chunk-text[185,199] exit:paragraph[185,200] enter:line-ending-blank[200,201] exit:line-ending-blank[200,201] enter:paragraph[201,215] enter:chunk-text[201,214] enter:data[201,202] exit:data[201,202] enter:character-escape[202,204] exit:character-escape[202,204] enter:data[204,214] exit:data[204,214] exit:chunk-text[201,214] exit:paragraph[201,215] enter:line-ending-blank[215,216] exit:line-ending-blank[215,216] enter:paragraph[216,227] enter:chunk-text[216,226] enter:data[216,226] exit:data[216,226] exit:chunk-text[216,226] exit:paragraph[216,227] enter:line-ending-blank[227,228] exit:line-ending-blank[227,228] enter:paragraph[228,241] enter:chunk-text[228,240] enter:data[228,240] exit:data[228,240] exit:chunk-text[228,240] exit:paragraph[228,241] enter:line-ending-blank[241,242] exit:line-ending-blank[241,242] enter:paragraph[242,255] enter:chunk-text[242,254] enter:data[242,254] exit:data[242,254] exit:chunk-text[242,254] exit:paragraph[242,255] end=255
```

## parses: tree

```
Root[0,255]
  children[0]: Paragraph[0,13]
    children: Text[0,12] value="*~~\"hello\"~~"
  children[1]: Paragraph[14,25]
    children: Text[14,24] value="_~~(foo)~~"
  children[2]: Paragraph[26,37]
    children: Text[26,36] value="*~\"hello\"~"
  children[3]: Paragraph[38,47]
    children: Text[38,46] value="_~(foo)~"
  children[4]: Paragraph[48,62]
    children: Text[48,61] value="**~~\"hello\"~~"
  children[5]: Paragraph[63,75]
    children: Text[63,74] value="__~~(foo)~~"
  children[6]: Paragraph[76,88]
    children: Text[76,87] value="a*~~(foo)~~"
  children[7]: Paragraph[89,101]
    children: Text[89,100] value="a_~~(foo)~~"
  children[8]: Paragraph[102,116]
    children: Text[102,115] value="a_~~\"foo\"~~_b"
  children[9]: Paragraph[117,133]
    children: Text[117,132] value="a__~~(foo)~~__b"
  children[10]: Paragraph[134,146]
    children: Text[134,145] value="a_~(foo)~_b"
  children[11]: Paragraph[147,165]
    children[0]: Text[147,159] value="a_~~(foo)~~ "
    children[1]: Emphasis[159,164] underscore
      children: Text[160,163] value="bar"
  children[12]: Paragraph[166,184]
    children[0]: Text[166,178] value="a*~~(foo)~~ "
    children[1]: Emphasis[178,183]
      children: Text[179,182] value="bar"
  children[13]: Paragraph[185,200]
    children[0]: Text[185,186] value="a"
    children[1]: Text[186,188] value="_"
    children[2]: Text[188,199] value="__~~(foo)~~"
  children[14]: Paragraph[201,215]
    children[0]: Text[201,202] value="a"
    children[1]: Text[202,204] value="*"
    children[2]: Text[204,214] value="*~~(foo)~~"
  children[15]: Paragraph[216,227]
    children: Text[216,226] value="a~~(foo)~~"
  children[16]: Paragraph[228,241]
    children: Text[228,240] value="a_b~~(foo)~~"
  children[17]: Paragraph[242,255]
    children: Text[242,254] value="a*b~~(foo)~~"
```

## prints {"mode":"beautify"}: code

```
*~~"hello"~~

_~~(foo)~~

*~"hello"~

_~(foo)~

**~~"hello"~~

__~~(foo)~~

a*~~(foo)~~

a_~~(foo)~~

a_~~"foo"~~_b

a__~~(foo)~~__b

a_~(foo)~_b

a_~~(foo)~~ _bar_

a*~~(foo)~~ *bar*

a\___~~(foo)~~

a\**~~(foo)~~

a~~(foo)~~

a_b~~(foo)~~

a*b~~(foo)~~
```

## prints {"mode":"copy"}: code

```
*~~"hello"~~

_~~(foo)~~

*~"hello"~

_~(foo)~

**~~"hello"~~

__~~(foo)~~

a*~~(foo)~~

a_~~(foo)~~

a_~~"foo"~~_b

a__~~(foo)~~__b

a_~(foo)~_b

a_~~(foo)~~ _bar_

a*~~(foo)~~ *bar*

a\___~~(foo)~~

a\**~~(foo)~~

a~~(foo)~~

a_b~~(foo)~~

a*b~~(foo)~~

```
