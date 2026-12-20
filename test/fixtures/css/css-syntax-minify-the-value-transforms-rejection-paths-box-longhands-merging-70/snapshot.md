## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] ident[7,11] whitespace[11,12] dimension[12,16|12,14|14,16]integer semicolon[16,17] ident[17,26] colon[26,27] number[27,28]integer right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="flex" name[2,6] value[7,16]
      value[0]: Ident[7,11] value="auto"
      value[1]: Whitespace[11,12] value=" "
      value[2]: Dimension[12,16] name="px" value=10 integer name[14,16] value[12,14]
    declarations[1]: Declaration[17,28] name="flex-grow" name[17,26] value[27,28]
      value: Number[27,28] value=2 integer value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  flex: auto 10px;
  flex-grow: 2;
}

```

## prints {"mode":"minify"}: code

```
a{flex:auto 10px;flex-grow:2}
```

## prints {"mode":"copy"}: code

```
a{flex:auto 10px;flex-grow:2}
```
