## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] dimension[19,22|19,20|20,22]integer comma[22,23] dimension[23,28|23,26|26,28]integer right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="stroke-dasharray" name[2,18] value[19,28]
      value[0]: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
      value[1]: Comma[22,23] value=","
      value[2]: Dimension[23,28] name="px" value=200 integer name[26,28] value[23,26]
```

## prints {"mode":"beautify"}: code

```
a {
  stroke-dasharray: 1px, 200px;
}

```

## prints {"mode":"minify"}: code

```
a{stroke-dasharray:1,200}
```

## prints {"mode":"copy"}: code

```
a{stroke-dasharray:1px,200px}
```
