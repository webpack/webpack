## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] delim[8,9] colon[9,10] ident[10,15] comma[15,16] whitespace[16,17] delim[17,18] colon[18,19] ident[19,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] ident[27,30] colon[30,31] whitespace[31,32] number[32,33]integer semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] right-curly-bracket[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,37] block[6,37]
      prelude[0]: Ident[4,5] value="b"
      prelude[1]: Whitespace[5,6] value=" "
      rules: QualifiedRule[8,36] block[25,36]
        prelude[0]: Delim[8,9] value="&"
        prelude[1]: Colon[9,10] value=":"
        prelude[2]: Ident[10,15] value="hover"
        prelude[3]: Comma[15,16] value=","
        prelude[4]: Whitespace[16,17] value=" "
        prelude[5]: Delim[17,18] value="&"
        prelude[6]: Colon[18,19] value=":"
        prelude[7]: Ident[19,24] value="focus"
        prelude[8]: Whitespace[24,25] value=" "
        declarations: Declaration[27,33] name="top" name[27,30] value[32,33]
          value: Number[32,33] value=0 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
a {
  b {
    &:hover,
    &:focus {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{b{&:focus,&:hover{top:0}}}
```

## prints {"mode":"copy"}: code

```
a { b { &:hover, &:focus { top: 0; }}}
```
