## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* whitespace[7,8] delim[8,9] ident[9,10] whitespace[10,11] comment[11,18|13,16|11,13]/* whitespace[18,19] delim[19,20] ident[20,21] whitespace[21,22] left-curly-bracket[22,23] whitespace[23,24] ident[24,29] whitespace[29,30] colon[30,31] whitespace[31,32] ident[32,35] whitespace[35,36] comment[36,43|38,41|36,38]/* whitespace[43,44] delim[44,45] ident[45,54] semicolon[54,55] whitespace[55,56] delim[56,57] ident[57,58] left-curly-bracket[58,59] ident[59,60] colon[60,61] ident[61,62] semicolon[62,63] ident[63,64] colon[64,65] right-curly-bracket[65,66] whitespace[66,67] right-curly-bracket[67,68] whitespace[68,69] at-keyword[69,75|70,75] whitespace[75,76] left-parenthesis[76,77] ident[77,78] right-parenthesis[78,79] comment[79,86|81,84|79,81]/* comma[86,87] left-parenthesis[87,88] ident[88,89] right-parenthesis[89,90] left-curly-bracket[90,91] delim[91,92] ident[92,93] left-curly-bracket[93,94] ident[94,95] colon[95,96] ident[96,97] right-curly-bracket[97,98] right-curly-bracket[98,99] whitespace[99,100] at-keyword[100,110|101,110] left-curly-bracket[110,111] right-curly-bracket[111,112] whitespace[112,113] at-keyword[113,120|114,120] whitespace[120,121] string[121,124|122,123] semicolon[124,125] end=125
```

## parses: tree

```
Stylesheet[7,125]
  rules[0]: QualifiedRule[8,68] block[22,68]
    prelude[0]: Delim[8,9] value="."
    prelude[1]: Ident[9,10] value="a"
    prelude[2]: Whitespace[10,11] value=" "
    prelude[3]: Whitespace[18,19] value=" "
    prelude[4]: Delim[19,20] value="."
    prelude[5]: Ident[20,21] value="d"
    prelude[6]: Whitespace[21,22] value=" "
    declarations: Declaration[24,54] name="color" important name[24,29] value[32,35]
      value: Ident[32,35] value="red"
    rules: QualifiedRule[56,66] block[58,66]
      prelude[0]: Delim[56,57] value="."
      prelude[1]: Ident[57,58] value="b"
      declarations[0]: Declaration[59,62] name="x" name[59,60] value[61,62]
        value: Ident[61,62] value="y"
      declarations[1]: Declaration[63,65] name="z" name[63,64]
  rules[1]: AtRule[69,99] name="media" name[70,75] block[90,99]
    prelude[0]: Whitespace[75,76] value=" "
    prelude[1]: SimpleBlock[76,79] value="("
      value: Ident[77,78] value="x"
    prelude[2]: Comma[86,87] value=","
    prelude[3]: SimpleBlock[87,90] value="("
      value: Ident[88,89] value="y"
    rules: QualifiedRule[91,98] block[93,98]
      prelude[0]: Delim[91,92] value="."
      prelude[1]: Ident[92,93] value="c"
      declarations: Declaration[94,97] name="d" name[94,95] value[96,97]
        value: Ident[96,97] value="e"
  rules[2]: AtRule[100,112] name="font-face" name[101,110] block[110,112]
  rules[3]: AtRule[113,124] name="import" name[114,120]
    prelude[0]: Whitespace[120,121] value=" "
    prelude[1]: String[121,124] value="x" value[122,123]
```

## prints {"mode":"beautify"}: code

```
/* c */
.a /* s */ .d {
  color: red /* v */ !important;
  .b {
    x: y;
    z: ;
  }
}
@media (x) /* m */, (y) {
  .c {
    d: e;
  }
}
@font-face {
}
@import "x";

```

## prints {"mode":"minify"}: code

```
.a .d{color:red!important;.b{x:y}}@media (x),(y){.c{d:e}}@font-face{}@import "x";
```

## prints {"mode":"copy"}: code

```
/* c */ .a /* s */ .d { color : red /* v */ !important; .b{x:y;z:} } @media (x)/* m */,(y){.c{d:e}} @font-face{} @import "x";
```
