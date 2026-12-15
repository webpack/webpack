## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] colon[5,6] ident[6,11] comma[11,12] whitespace[12,13] delim[13,14] colon[14,15] ident[15,30] whitespace[30,31] left-curly-bracket[31,32] whitespace[32,33] ident[33,34] whitespace[34,35] left-curly-bracket[35,36] whitespace[36,37] ident[37,40] colon[40,41] whitespace[41,42] number[42,43]integer semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] whitespace[46,47] right-curly-bracket[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,48] block[31,48]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Colon[5,6] value=":"
      prelude[2]: Ident[6,11] value="hover"
      prelude[3]: Comma[11,12] value=","
      prelude[4]: Whitespace[12,13] value=" "
      prelude[5]: Delim[13,14] value="&"
      prelude[6]: Colon[14,15] value=":"
      prelude[7]: Ident[15,30] value="--custom-pseudo"
      prelude[8]: Whitespace[30,31] value=" "
      rules: QualifiedRule[33,46] block[35,46]
        prelude[0]: Ident[33,34] value="b"
        prelude[1]: Whitespace[34,35] value=" "
        declarations: Declaration[37,43] name="top" name[37,40] value[42,43]
          value: Number[42,43] value=0 integer value[42,43]
```

## prints {"mode":"beautify"}: code

```
a {
  &:hover,
  &:--custom-pseudo {
    b {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{&:--custom-pseudo,&:hover{b{top:0}}}
```

## prints {"mode":"copy"}: code

```
a { &:hover, &:--custom-pseudo { b { top: 0; } } }
```
