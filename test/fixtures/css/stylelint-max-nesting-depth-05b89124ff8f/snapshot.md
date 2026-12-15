## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] colon[5,6] ident[6,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] ident[16,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] ident[20,23] colon[23,24] whitespace[24,25] number[25,26]integer semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] whitespace[29,30] right-curly-bracket[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,31] block[14,31]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Colon[5,6] value=":"
      prelude[2]: Ident[6,13] value="visited"
      prelude[3]: Whitespace[13,14] value=" "
      rules: QualifiedRule[16,29] block[18,29]
        prelude[0]: Ident[16,17] value="b"
        prelude[1]: Whitespace[17,18] value=" "
        declarations: Declaration[20,26] name="top" name[20,23] value[25,26]
          value: Number[25,26] value=0 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  &:visited {
    b {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{&:visited{b{top:0}}}
```

## prints {"mode":"copy"}: code

```
a { &:visited { b { top: 0; } } }
```
