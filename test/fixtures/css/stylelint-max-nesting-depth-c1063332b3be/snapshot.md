## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] colon[5,6] ident[6,11] comma[11,12] whitespace[12,13] ident[13,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] ident[21,24] colon[24,25] whitespace[25,26] number[26,27]integer semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] whitespace[30,31] right-curly-bracket[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,32] block[15,32]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Colon[5,6] value=":"
      prelude[2]: Ident[6,11] value="hover"
      prelude[3]: Comma[11,12] value=","
      prelude[4]: Whitespace[12,13] value=" "
      prelude[5]: Ident[13,14] value="b"
      prelude[6]: Whitespace[14,15] value=" "
      rules: QualifiedRule[17,30] block[19,30]
        prelude[0]: Ident[17,18] value="c"
        prelude[1]: Whitespace[18,19] value=" "
        declarations: Declaration[21,27] name="top" name[21,24] value[26,27]
          value: Number[26,27] value=0 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  &:hover,
  b {
    c {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{&:hover,b{c{top:0}}}
```

## prints {"mode":"copy"}: code

```
a { &:hover, b { c { top: 0; } } }
```
