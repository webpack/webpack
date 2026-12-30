## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,8] colon[8,9] whitespace[9,10] number[10,11]integer semicolon[11,12] whitespace[12,13] right-curly-bracket[13,14] whitespace[14,15] at-keyword[15,22|16,22] whitespace[22,23] url[23,33|27,32] semicolon[33,34] whitespace[34,35] delim[35,36] ident[36,37] whitespace[37,38] left-curly-bracket[38,39] whitespace[39,40] ident[40,43] colon[43,44] whitespace[44,45] number[45,46]integer semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] whitespace[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules[0]: QualifiedRule[0,14] block[3,14]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations: Declaration[5,11] name="top" name[5,8] value[10,11]
      value: Number[10,11] value=0 integer value[10,11]
  rules[1]: AtRule[15,33] name="import" name[16,22]
    prelude[0]: Whitespace[22,23] value=" "
    prelude[1]: Url[23,33] value="x.css" value[27,32]
  rules[2]: QualifiedRule[35,49] block[38,49]
    prelude[0]: Delim[35,36] value="."
    prelude[1]: Ident[36,37] value="a"
    prelude[2]: Whitespace[37,38] value=" "
    declarations: Declaration[40,46] name="top" name[40,43] value[45,46]
      value: Number[45,46] value=0 integer value[45,46]
```

## prints {"mode":"beautify"}: code

```
.a {
  top: 0;
}
@import url(x.css);
.a {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.a{top:0}@import url(x.css);.a{top:0}
```

## prints {"mode":"copy"}: code

```
.a { top: 0; } @import url(x.css); .a { top: 0; }

```
