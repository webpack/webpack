## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,18|12,17] semicolon[18,19] whitespace[19,20] delim[20,21] ident[21,22] whitespace[22,23] left-curly-bracket[23,24] whitespace[24,25] right-curly-bracket[25,26] whitespace[26,27] at-keyword[27,33|28,33] whitespace[33,34] ident[34,39] whitespace[39,40] left-curly-bracket[40,41] whitespace[41,42] at-keyword[42,49|43,49] whitespace[49,50] url[50,60|54,59] semicolon[60,61] whitespace[61,62] right-curly-bracket[62,63] whitespace[63,64] delim[64,65] ident[65,66] whitespace[66,67] left-curly-bracket[67,68] whitespace[68,69] ident[69,72] colon[72,73] whitespace[73,74] number[74,75]integer semicolon[75,76] whitespace[76,77] right-curly-bracket[77,78] whitespace[78,79] end=79
```

## parses: tree

```
Stylesheet[0,79]
  rules[0]: AtRule[0,18] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,18] value="x.css" value[12,17]
  rules[1]: QualifiedRule[20,26] block[23,26]
    prelude[0]: Delim[20,21] value="."
    prelude[1]: Ident[21,22] value="a"
    prelude[2]: Whitespace[22,23] value=" "
  rules[2]: AtRule[27,63] name="media" name[28,33] block[40,63]
    prelude[0]: Whitespace[33,34] value=" "
    prelude[1]: Ident[34,39] value="print"
    prelude[2]: Whitespace[39,40] value=" "
    rules: AtRule[42,60] name="import" name[43,49]
      prelude[0]: Whitespace[49,50] value=" "
      prelude[1]: Url[50,60] value="y.css" value[54,59]
  rules[3]: QualifiedRule[64,78] block[67,78]
    prelude[0]: Delim[64,65] value="."
    prelude[1]: Ident[65,66] value="b"
    prelude[2]: Whitespace[66,67] value=" "
    declarations: Declaration[69,75] name="top" name[69,72] value[74,75]
      value: Number[74,75] value=0 integer value[74,75]
```

## prints {"mode":"beautify"}: code

```
@import url(x.css);
.a {
}
@media print {
  @import url(y.css);
}
.b {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
@import url(x.css);@media print{@import url(y.css)}.b{top:0}
```

## prints {"mode":"copy"}: code

```
@import url(x.css); .a { } @media print { @import url(y.css); } .b { top: 0; }

```
