## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] comment[5,18|7,16|5,7]/* whitespace[18,20] ident[20,23] colon[23,24] whitespace[24,25] dimension[25,29|25,27|27,29]integer semicolon[29,30] whitespace[30,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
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
"a {\r\n/* comment */\r\ntop: 15px;\r\n}"
```
