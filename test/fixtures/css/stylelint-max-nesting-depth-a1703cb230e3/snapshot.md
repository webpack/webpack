## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] colon[5,6] ident[6,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] ident[14,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] ident[22,25] colon[25,26] whitespace[26,27] number[27,28]integer semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] right-curly-bracket[31,32] right-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,33] block[12,33]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Colon[5,6] value=":"
      prelude[2]: Ident[6,11] value="hover"
      prelude[3]: Whitespace[11,12] value=" "
      rules: QualifiedRule[14,32] block[16,32]
        prelude[0]: Ident[14,15] value="b"
        prelude[1]: Whitespace[15,16] value=" "
        rules: QualifiedRule[18,31] block[20,31]
          prelude[0]: Ident[18,19] value="c"
          prelude[1]: Whitespace[19,20] value=" "
          declarations: Declaration[22,28] name="top" name[22,25] value[27,28]
            value: Number[27,28] value=0 integer value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  &:hover {
    b {
      c {
        top: 0;
      }
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{&:hover{b{c{top:0}}}}
```

## prints {"mode":"copy"}: code

```
a { &:hover { b { c { top: 0; }}}}
```
