## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] comment[4,17|6,15|4,6]/* whitespace[17,18] ident[18,21] colon[21,22] whitespace[22,23] dimension[23,27|23,25|25,27]integer semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[18,27] name="top" name[18,21] value[23,27]
      value: Dimension[23,27] name="px" value=15 integer name[25,27] value[23,25]
```

## prints {"mode":"beautify"}: code

```
a {
  /* comment */
  top: 15px;
}

```

## prints {"mode":"minify"}: code

```
a{top:15px}
```

## prints {"mode":"copy"}: code

```
a {
/* comment */
top: 15px;
}
```
