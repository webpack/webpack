## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] right-curly-bracket[15,16] whitespace[16,17] delim[17,18] ident[18,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] right-curly-bracket[22,23] whitespace[23,24] at-keyword[24,31|25,31] whitespace[31,32] url[32,42|36,41] semicolon[42,43] whitespace[43,44] delim[44,45] ident[45,46] whitespace[46,47] left-curly-bracket[47,48] whitespace[48,49] ident[49,52] colon[52,53] whitespace[53,54] number[54,55]integer semicolon[55,56] whitespace[56,57] right-curly-bracket[57,58] whitespace[58,59] delim[59,60] ident[60,61] whitespace[61,62] left-curly-bracket[62,63] whitespace[63,64] right-curly-bracket[64,65] whitespace[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules[0]: AtRule[0,16] name="media" name[1,6] block[13,16]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Whitespace[12,13] value=" "
  rules[1]: QualifiedRule[17,23] block[20,23]
    prelude[0]: Delim[17,18] value="."
    prelude[1]: Ident[18,19] value="a"
    prelude[2]: Whitespace[19,20] value=" "
  rules[2]: AtRule[24,42] name="import" name[25,31]
    prelude[0]: Whitespace[31,32] value=" "
    prelude[1]: Url[32,42] value="x.css" value[36,41]
  rules[3]: QualifiedRule[44,58] block[47,58]
    prelude[0]: Delim[44,45] value="."
    prelude[1]: Ident[45,46] value="b"
    prelude[2]: Whitespace[46,47] value=" "
    declarations: Declaration[49,55] name="top" name[49,52] value[54,55]
      value: Number[54,55] value=0 integer value[54,55]
  rules[4]: QualifiedRule[59,65] block[62,65]
    prelude[0]: Delim[59,60] value="."
    prelude[1]: Ident[60,61] value="c"
    prelude[2]: Whitespace[61,62] value=" "
```

## prints {"mode":"beautify"}: code

```
@media print {
}
.a {
}
@import url(x.css);
.b {
  top: 0;
}
.c {
}

```

## prints {"mode":"minify"}: code

```
@media print{}.a{}@import url(x.css);.b{top:0}
```

## prints {"mode":"copy"}: code

```
@media print { } .a { } @import url(x.css); .b { top: 0; } .c { }

```
