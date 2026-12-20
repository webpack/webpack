## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* whitespace[15,16] ident[16,17] colon[17,18] function[18,28|18,27] number[28,29]integer right-parenthesis[29,30] comma[30,31] whitespace[31,32] comment[32,47|34,45|32,34]/* whitespace[47,48] ident[48,49] colon[49,50] function[50,60|50,59] number[60,61]integer right-parenthesis[61,62] comma[62,63] whitespace[63,64] comment[64,79|66,77|64,66]/* whitespace[79,80] ident[80,81] colon[81,82] function[82,92|82,91] number[92,93]integer right-parenthesis[93,94] comma[94,95] whitespace[95,96] ident[96,97] colon[97,98] function[98,108|98,107] number[108,109]integer whitespace[109,110] comment[110,125|112,123|110,112]/* whitespace[125,126] ident[126,128] whitespace[128,129] ident[129,130] right-parenthesis[130,131] comma[131,132] whitespace[132,133] comment[133,148|135,146|133,135]/* whitespace[148,149] ident[149,150] colon[150,151] function[151,161|151,160] number[161,162]integer right-parenthesis[162,163] whitespace[163,164] left-curly-bracket[164,165] right-curly-bracket[165,166] end=166
```

## parses: tree

```
Stylesheet[15,166]
  rules: QualifiedRule[16,166] block[164,166]
    prelude[0]: Ident[16,17] value="a"
    prelude[1]: Colon[17,18] value=":"
    prelude[2]: Function[18,30] name="nth-child" name[18,27]
      value: Number[28,29] value=0 integer value[28,29]
    prelude[3]: Comma[30,31] value=","
    prelude[4]: Whitespace[31,32] value=" "
    prelude[5]: Whitespace[47,48] value="\n"
    prelude[6]: Ident[48,49] value="b"
    prelude[7]: Colon[49,50] value=":"
    prelude[8]: Function[50,62] name="nth-child" name[50,59]
      value: Number[60,61] value=0 integer value[60,61]
    prelude[9]: Comma[62,63] value=","
    prelude[10]: Whitespace[63,64] value="\n"
    prelude[11]: Whitespace[79,80] value="\n"
    prelude[12]: Ident[80,81] value="c"
    prelude[13]: Colon[81,82] value=":"
    prelude[14]: Function[82,94] name="nth-child" name[82,91]
      value: Number[92,93] value=0 integer value[92,93]
    prelude[15]: Comma[94,95] value=","
    prelude[16]: Whitespace[95,96] value="\n"
    prelude[17]: Ident[96,97] value="d"
    prelude[18]: Colon[97,98] value=":"
    prelude[19]: Function[98,131] name="nth-child" name[98,107]
      value[0]: Number[108,109] value=0 integer value[108,109]
      value[1]: Whitespace[109,110] value=" "
      value[2]: Whitespace[125,126] value=" "
      value[3]: Ident[126,128] value="of"
      value[4]: Whitespace[128,129] value=" "
      value[5]: Ident[129,130] value="a"
    prelude[20]: Comma[131,132] value=","
    prelude[21]: Whitespace[132,133] value="\n"
    prelude[22]: Whitespace[148,149] value=" "
    prelude[23]: Ident[149,150] value="e"
    prelude[24]: Colon[150,151] value=":"
    prelude[25]: Function[151,163] name="nth-child" name[151,160]
      value: Number[161,162] value=0 integer value[161,162]
    prelude[26]: Whitespace[163,164] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* a comment */
a:nth-child(0),
/* a comment */ b:nth-child(0),
/* a comment */ c:nth-child(0),
d:nth-child(0 /* a comment */ of a),
/* a comment */ e:nth-child(0) {
}

```

## prints {"mode":"copy"}: code

```
/* a comment */
a:nth-child(0), /* a comment */
b:nth-child(0),
/* a comment */
c:nth-child(0),
d:nth-child(0 /* a comment */ of a),
/* a comment */ e:nth-child(0)
{}
```
