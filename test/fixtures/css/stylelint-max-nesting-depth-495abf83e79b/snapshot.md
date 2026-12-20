## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,21|5,21] whitespace[21,22] ident[22,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,30] ident[30,31] whitespace[31,32] left-curly-bracket[32,33] whitespace[33,34] ident[34,35] whitespace[35,36] left-curly-bracket[36,37] whitespace[37,38] ident[38,41] colon[41,42] whitespace[42,43] number[43,44]integer semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] right-curly-bracket[47,48] right-curly-bracket[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,49] name="my-other-at-rule" name[5,21] block[28,49]
      prelude[0]: Whitespace[21,22] value=" "
      prelude[1]: Ident[22,27] value="print"
      prelude[2]: Whitespace[27,28] value=" "
      rules: QualifiedRule[30,48] block[32,48]
        prelude[0]: Ident[30,31] value="b"
        prelude[1]: Whitespace[31,32] value=" "
        rules: QualifiedRule[34,47] block[36,47]
          prelude[0]: Ident[34,35] value="c"
          prelude[1]: Whitespace[35,36] value=" "
          declarations: Declaration[38,44] name="top" name[38,41] value[43,44]
            value: Number[43,44] value=0 integer value[43,44]
```

## prints {"mode":"beautify"}: code

```
a {
  @my-other-at-rule print {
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
a{@my-other-at-rule print{b{c{top:0}}}}
```

## prints {"mode":"copy"}: code

```
a { @my-other-at-rule print { b { c { top: 0; }}}}
```
