## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,15|5,15] whitespace[15,16] ident[16,21] whitespace[21,22] left-curly-bracket[22,23] whitespace[23,24] ident[24,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,28] ident[28,31] colon[31,32] whitespace[32,33] number[33,34]integer semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] right-curly-bracket[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,38] name="my_at_rule" name[5,15] block[22,38]
      prelude[0]: Whitespace[15,16] value=" "
      prelude[1]: Ident[16,21] value="print"
      prelude[2]: Whitespace[21,22] value=" "
      rules: QualifiedRule[24,37] block[26,37]
        prelude[0]: Ident[24,25] value="b"
        prelude[1]: Whitespace[25,26] value=" "
        declarations: Declaration[28,34] name="top" name[28,31] value[33,34]
          value: Number[33,34] value=0 integer value[33,34]
```

## prints {"mode":"beautify"}: code

```
a {
  @my_at_rule print {
    b {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{@my_at_rule print{b{top:0}}}
```

## prints {"mode":"copy"}: code

```
a { @my_at_rule print { b { top: 0; }}}
```
