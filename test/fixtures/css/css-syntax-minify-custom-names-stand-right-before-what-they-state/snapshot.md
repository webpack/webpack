## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] function[14,18|14,17] ident[18,23] delim[23,24] delim[24,25] dimension[25,30|25,28|28,30]integer right-parenthesis[30,31] semicolon[31,32] at-keyword[32,45|33,45] whitespace[45,46] ident[46,49] comment[49,53|51,51|49,51]/* left-parenthesis[53,54] ident[54,59] right-parenthesis[59,60] semicolon[60,61] at-keyword[61,77|62,77] whitespace[77,78] colon[78,79] ident[79,82] delim[82,83] ident[83,84] comma[84,85] ident[85,87] semicolon[87,88] at-keyword[88,94|89,94] whitespace[94,95] left-parenthesis[95,96] ident[96,99] right-parenthesis[99,100] left-curly-bracket[100,101] ident[101,102] left-curly-bracket[102,103] ident[103,106] colon[106,107] number[107,108]integer right-curly-bracket[108,109] right-curly-bracket[109,110] at-keyword[110,116|111,116] whitespace[116,117] left-parenthesis[117,118] ident[118,121] right-parenthesis[121,122] left-curly-bracket[122,123] ident[123,124] left-curly-bracket[124,125] ident[125,128] colon[128,129] dimension[129,132|129,130|130,132]integer right-curly-bracket[132,133] right-curly-bracket[133,134] colon[134,135] ident[135,138] left-curly-bracket[138,139] ident[139,142] colon[142,143] dimension[143,146|143,144|144,146]integer right-curly-bracket[146,147] end=147
```

## parses: tree

```
Stylesheet[0,147]
  rules[0]: AtRule[0,31] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Function[14,31] name="--a" name[14,17]
      value[0]: Ident[18,23] value="width"
      value[1]: Delim[23,24] value=">"
      value[2]: Delim[24,25] value="="
      value[3]: Dimension[25,30] name="px" value=100 integer name[28,30] value[25,28]
  rules[1]: AtRule[32,60] name="custom-media" name[33,45]
    prelude[0]: Whitespace[45,46] value=" "
    prelude[1]: Ident[46,49] value="--b"
    prelude[2]: SimpleBlock[53,60] value="("
      value: Ident[54,59] value="hover"
  rules[2]: AtRule[61,87] name="custom-selector" name[62,77]
    prelude[0]: Whitespace[77,78] value=" "
    prelude[1]: Colon[78,79] value=":"
    prelude[2]: Ident[79,82] value="--h"
    prelude[3]: Delim[82,83] value="."
    prelude[4]: Ident[83,84] value="a"
    prelude[5]: Comma[84,85] value=","
    prelude[6]: Ident[85,87] value="h1"
  rules[3]: AtRule[88,110] name="media" name[89,94] block[100,110]
    prelude[0]: Whitespace[94,95] value=" "
    prelude[1]: SimpleBlock[95,100] value="("
      value: Ident[96,99] value="--a"
    rules: QualifiedRule[101,109] block[102,109]
      prelude: Ident[101,102] value="a"
      declarations: Declaration[103,108] name="top" name[103,106] value[107,108]
        value: Number[107,108] value=0 integer value[107,108]
  rules[4]: AtRule[110,134] name="media" name[111,116] block[122,134]
    prelude[0]: Whitespace[116,117] value=" "
    prelude[1]: SimpleBlock[117,122] value="("
      value: Ident[118,121] value="--b"
    rules: QualifiedRule[123,133] block[124,133]
      prelude: Ident[123,124] value="a"
      declarations: Declaration[125,132] name="top" name[125,128] value[129,132]
        value: Dimension[129,132] name="px" value=1 integer name[130,132] value[129,130]
  rules[5]: QualifiedRule[134,147] block[138,147]
    prelude[0]: Colon[134,135] value=":"
    prelude[1]: Ident[135,138] value="--h"
    declarations: Declaration[139,146] name="top" name[139,142] value[143,146]
      value: Dimension[143,146] name="px" value=2 integer name[144,146] value[143,144]
```

## prints {"mode":"beautify"}: code

```
@custom-media --a(width>=100px);
@custom-media --b/**/(hover);
@custom-selector :--h .a, h1;
@media (--a) {
  a {
    top: 0;
  }
}
@media (--b) {
  a {
    top: 1px;
  }
}
:--h {
  top: 2px;
}

```

## prints {"mode":"minify"}: code

```
@custom-media --a(width>=100px);@custom-media --b (hover);@custom-selector :--h.a,h1;@media (--a){a{top:0}}@media (--b){a{top:1px}}:--h{top:2px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true,"customSelectors":true}}: code

```
@custom-media --a(width>=100px);@media (--a){a{top:0}}@media (hover){a{top:1px}}:is(.a,h1){top:2px}
```

## prints {"mode":"copy"}: code

```
@custom-media --a(width>=100px);@custom-media --b/**/(hover);@custom-selector :--h.a,h1;@media (--a){a{top:0}}@media (--b){a{top:1px}}:--h{top:2px}
```
