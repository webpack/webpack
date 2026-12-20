## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] comment[4,17|6,15|4,6]/* whitespace[17,20] ident[20,23] colon[23,24] whitespace[24,25] dimension[25,29|25,27|27,29]integer semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[20,29] name="top" name[20,23] value[25,29]
      value: Dimension[25,29] name="px" value=15 integer name[27,29] value[25,27]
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
a { /* comment */

 top: 15px;
}
```
