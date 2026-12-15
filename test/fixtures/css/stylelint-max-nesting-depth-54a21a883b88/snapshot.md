## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] delim[8,9] colon[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,21] colon[21,22] whitespace[22,23] number[23,24]integer semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] right-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,28] block[6,28]
      prelude[0]: Ident[4,5] value="b"
      prelude[1]: Whitespace[5,6] value=" "
      rules: QualifiedRule[8,27] block[16,27]
        prelude[0]: Delim[8,9] value="&"
        prelude[1]: Colon[9,10] value=":"
        prelude[2]: Ident[10,15] value="hover"
        prelude[3]: Whitespace[15,16] value=" "
        declarations: Declaration[18,24] name="top" name[18,21] value[23,24]
          value: Number[23,24] value=0 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  b {
    &:hover {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{b{&:hover{top:0}}}
```

## prints {"mode":"copy"}: code

```
a { b { &:hover { top: 0; }}}
```
