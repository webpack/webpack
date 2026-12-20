## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,16|12,14|14,16]integer semicolon[16,17] whitespace[17,18] ident[18,21] colon[21,22] whitespace[22,23] dimension[23,27|23,25|25,27]integer whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,16] name="bottom" name[4,10] value[12,16]
      value: Dimension[12,16] name="px" value=12 integer name[14,16] value[12,14]
    declarations[1]: Declaration[18,28] name="top" name[18,21] value[23,27]
      value: Dimension[23,27] name="px" value=17 integer name[25,27] value[23,25]
```

## prints {"mode":"beautify"}: code

```
a {
  bottom: 12px;
  top: 17px;
}

```

## prints {"mode":"minify"}: code

```
a{bottom:12px;top:17px}
```

## prints {"mode":"copy"}: code

```
a { bottom: 12px; top: 17px }
```
