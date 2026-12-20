## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] colon[5,6] ident[6,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] delim[13,14] colon[14,15] ident[15,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] ident[27,30] colon[30,31] whitespace[31,32] number[32,33]integer semicolon[33,34] whitespace[34,35] ident[35,36] whitespace[36,37] left-curly-bracket[37,38] whitespace[38,39] ident[39,45] colon[45,46] whitespace[46,47] number[47,48]integer semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] right-curly-bracket[51,52] right-curly-bracket[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[2,54]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,53] block[11,53]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Colon[5,6] value=":"
      prelude[2]: Ident[6,10] value="nest"
      prelude[3]: Whitespace[10,11] value=" "
      rules: QualifiedRule[13,52] block[25,52]
        prelude[0]: Delim[13,14] value="&"
        prelude[1]: Colon[14,15] value=":"
        prelude[2]: Ident[15,24] value="nest-lvl2"
        prelude[3]: Whitespace[24,25] value=" "
        declarations: Declaration[27,33] name="top" name[27,30] value[32,33]
          value: Number[32,33] value=0 integer value[32,33]
        rules: QualifiedRule[35,51] block[37,51]
          prelude[0]: Ident[35,36] value="b"
          prelude[1]: Whitespace[36,37] value=" "
          declarations: Declaration[39,48] name="bottom" name[39,45] value[47,48]
            value: Number[47,48] value=0 integer value[47,48]
```

## prints {"mode":"beautify"}: code

```
a {
  &:nest {
    &:nest-lvl2 {
      top: 0;
      b {
        bottom: 0;
      }
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{&:nest{&:nest-lvl2{top:0;b{bottom:0}}}}
```

## prints {"mode":"copy"}: code

```
a { &:nest { &:nest-lvl2 { top: 0; b { bottom: 0; }}}}
```
