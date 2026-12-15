## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] delim[12,13] ident[13,14] comma[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,24] colon[24,25] number[25,26]integer whitespace[26,27] ident[27,31] right-curly-bracket[31,32] at-keyword[32,38|33,38] whitespace[38,39] left-parenthesis[39,40] ident[40,49] colon[49,50] dimension[50,53|50,51|51,53]integer right-parenthesis[53,54] left-curly-bracket[54,55] delim[55,56] ident[56,57] left-curly-bracket[57,58] ident[58,61] colon[61,62] number[62,63]integer right-curly-bracket[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[12,32] block[17,32]
    prelude[0]: Delim[12,13] value="."
    prelude[1]: Ident[13,14] value="b"
    prelude[2]: Comma[14,15] value=","
    prelude[3]: Delim[15,16] value="."
    prelude[4]: Ident[16,17] value="c"
    declarations: Declaration[18,31] name="margin" name[18,24] value[25,31]
      value[0]: Number[25,26] value=0 integer value[25,26]
      value[1]: Whitespace[26,27] value=" "
      value[2]: Ident[27,31] value="auto"
  rules[2]: AtRule[32,65] name="media" name[33,38] block[54,65]
    prelude[0]: Whitespace[38,39] value=" "
    prelude[1]: SimpleBlock[39,54] value="("
      value[0]: Ident[40,49] value="min-width"
      value[1]: Colon[49,50] value=":"
      value[2]: Dimension[50,53] name="px" value=1 integer name[51,53] value[50,51]
    rules: QualifiedRule[55,64] block[57,64]
      prelude[0]: Delim[55,56] value="."
      prelude[1]: Ident[56,57] value="d"
      declarations: Declaration[58,63] name="top" name[58,61] value[62,63]
        value: Number[62,63] value=0 integer value[62,63]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
.b,
.c {
  margin: 0 auto;
}
@media (min-width: 1px) {
  .d {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:red}.b,.c{margin:0 auto}@media (width>=1px){.d{top:0}}
```

## prints {"mode":"copy"}: code

```
a{color:red}.b,.c{margin:0 auto}@media (min-width:1px){.d{top:0}}
```
