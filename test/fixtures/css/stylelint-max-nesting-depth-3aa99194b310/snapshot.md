## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] delim[8,9] colon[9,10] ident[10,15] comma[15,16] whitespace[16,17] ident[17,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] ident[21,24] colon[24,25] whitespace[25,26] number[26,27]integer semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] right-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,31] block[6,31]
      prelude[0]: Ident[4,5] value="b"
      prelude[1]: Whitespace[5,6] value=" "
      rules: QualifiedRule[8,30] block[19,30]
        prelude[0]: Delim[8,9] value="&"
        prelude[1]: Colon[9,10] value=":"
        prelude[2]: Ident[10,15] value="hover"
        prelude[3]: Comma[15,16] value=","
        prelude[4]: Whitespace[16,17] value=" "
        prelude[5]: Ident[17,18] value="c"
        prelude[6]: Whitespace[18,19] value=" "
        declarations: Declaration[21,27] name="top" name[21,24] value[26,27]
          value: Number[26,27] value=0 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  b {
    &:hover,
    c {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{b{&:hover,c{top:0}}}
```

## prints {"mode":"copy"}: code

```
a { b { &:hover, c { top: 0; }}}
```
