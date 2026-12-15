## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] colon[5,6] ident[6,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] ident[14,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,21] colon[21,22] whitespace[22,23] number[23,24]integer semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] whitespace[27,28] right-curly-bracket[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,29] block[12,29]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Colon[5,6] value=":"
      prelude[2]: Ident[6,11] value="hover"
      prelude[3]: Whitespace[11,12] value=" "
      rules: QualifiedRule[14,27] block[16,27]
        prelude[0]: Ident[14,15] value="b"
        prelude[1]: Whitespace[15,16] value=" "
        declarations: Declaration[18,24] name="top" name[18,21] value[23,24]
          value: Number[23,24] value=0 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  &:hover {
    b {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{&:hover{b{top:0}}}
```

## prints {"mode":"copy"}: code

```
a { &:hover { b { top: 0; } } }
```
