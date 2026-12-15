## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] delim[8,9] colon[9,10] ident[10,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] delim[17,18] colon[18,19] ident[19,28] whitespace[28,29] left-curly-bracket[29,30] whitespace[30,31] ident[31,34] colon[34,35] whitespace[35,36] number[36,37]integer semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] right-curly-bracket[40,41] right-curly-bracket[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,42] block[6,42]
      prelude[0]: Ident[4,5] value="b"
      prelude[1]: Whitespace[5,6] value=" "
      rules: QualifiedRule[8,41] block[15,41]
        prelude[0]: Delim[8,9] value="&"
        prelude[1]: Colon[9,10] value=":"
        prelude[2]: Ident[10,14] value="nest"
        prelude[3]: Whitespace[14,15] value=" "
        rules: QualifiedRule[17,40] block[29,40]
          prelude[0]: Delim[17,18] value="&"
          prelude[1]: Colon[18,19] value=":"
          prelude[2]: Ident[19,28] value="nest-lvl2"
          prelude[3]: Whitespace[28,29] value=" "
          declarations: Declaration[31,37] name="top" name[31,34] value[36,37]
            value: Number[36,37] value=0 integer value[36,37]
```

## prints {"mode":"beautify"}: code

```
a {
  b {
    &:nest {
      &:nest-lvl2 {
        top: 0;
      }
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{b{&:nest{&:nest-lvl2{top:0}}}}
```

## prints {"mode":"copy"}: code

```
a { b { &:nest { &:nest-lvl2 { top: 0; }}}}
```
