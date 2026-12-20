## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] at-keyword[11,27|12,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,30] ident[30,39] colon[39,40] whitespace[40,41] dimension[41,45|41,43|43,45]integer semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: AtRule[0,50] name="unknown" name[1,8] block[9,50]
    prelude: Whitespace[8,9] value=" "
    rules: AtRule[11,48] name="unknown-at-rule" name[12,27] block[28,48]
      prelude: Whitespace[27,28] value=" "
      declarations: Declaration[30,45] name="font-size" name[30,39] value[41,45]
        value: Dimension[41,45] name="px" value=14 integer name[43,45] value[41,43]
```

## prints {"mode":"beautify"}: code

```
@unknown {
  @unknown-at-rule {
    font-size: 14px;
  }
}

```

## prints {"mode":"minify"}: code

```
@unknown{@unknown-at-rule{font-size:14px}}
```

## prints {"mode":"copy"}: code

```
@unknown { @unknown-at-rule { font-size: 14px; } }
```
