## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] ident[16,19] colon[19,20] whitespace[20,21] number[21,22]integer semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] right-curly-bracket[25,26] right-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,27] block[6,27]
      prelude[0]: Ident[4,5] value="b"
      prelude[1]: Whitespace[5,6] value=" "
      rules: QualifiedRule[8,26] block[10,26]
        prelude[0]: Ident[8,9] value="c"
        prelude[1]: Whitespace[9,10] value=" "
        rules: QualifiedRule[12,25] block[14,25]
          prelude[0]: Ident[12,13] value="d"
          prelude[1]: Whitespace[13,14] value=" "
          declarations: Declaration[16,22] name="top" name[16,19] value[21,22]
            value: Number[21,22] value=0 integer value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  b {
    c {
      d {
        top: 0;
      }
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{b{c{d{top:0}}}}
```

## prints {"mode":"copy"}: code

```
a { b { c { d { top: 0; }}}}
```
