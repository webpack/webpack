## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] dimension[6,9|6,7|7,9]integer semicolon[9,10] ident[10,16] colon[16,17] dimension[17,20|17,18|18,20]integer semicolon[20,21] ident[21,25] colon[25,26] dimension[26,29|26,27|27,29]integer semicolon[29,30] ident[30,35] colon[35,36] dimension[36,39|36,37|37,39]integer right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,9] name="top" name[2,5] value[6,9]
      value: Dimension[6,9] name="px" value=1 integer name[7,9] value[6,7]
    declarations[1]: Declaration[10,20] name="bottom" name[10,16] value[17,20]
      value: Dimension[17,20] name="px" value=1 integer name[18,20] value[17,18]
    declarations[2]: Declaration[21,29] name="left" name[21,25] value[26,29]
      value: Dimension[26,29] name="px" value=2 integer name[27,29] value[26,27]
    declarations[3]: Declaration[30,39] name="right" name[30,35] value[36,39]
      value: Dimension[36,39] name="px" value=2 integer name[37,39] value[36,37]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 1px;
  bottom: 1px;
  left: 2px;
  right: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{inset:1px 2px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]}}: code

```
a{top:1px;bottom:1px;left:2px;right:2px}
```

## prints {"mode":"copy"}: code

```
a{top:1px;bottom:1px;left:2px;right:2px}
```
