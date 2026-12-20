## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,15|5,15] whitespace[15,16] ident[16,21] whitespace[21,22] left-curly-bracket[22,23] whitespace[23,24] ident[24,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,28] ident[28,29] whitespace[29,30] left-curly-bracket[30,31] whitespace[31,32] ident[32,35] colon[35,36] whitespace[36,37] number[37,38]integer semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] right-curly-bracket[41,42] right-curly-bracket[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,43] name="my-at-rule" name[5,15] block[22,43]
      prelude[0]: Whitespace[15,16] value=" "
      prelude[1]: Ident[16,21] value="print"
      prelude[2]: Whitespace[21,22] value=" "
      rules: QualifiedRule[24,42] block[26,42]
        prelude[0]: Ident[24,25] value="b"
        prelude[1]: Whitespace[25,26] value=" "
        rules: QualifiedRule[28,41] block[30,41]
          prelude[0]: Ident[28,29] value="c"
          prelude[1]: Whitespace[29,30] value=" "
          declarations: Declaration[32,38] name="top" name[32,35] value[37,38]
            value: Number[37,38] value=0 integer value[37,38]
```

## prints {"mode":"beautify"}: code

```
a {
  @my-at-rule print {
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
a{@my-at-rule print{b{c{top:0}}}}
```

## prints {"mode":"copy"}: code

```
a { @my-at-rule print { b { c { top: 0; }}}}
```
