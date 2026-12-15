## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] dimension[22,25|22,23|23,25]integer semicolon[25,26] ident[26,44] colon[44,45] dimension[45,48|45,46|46,48]integer right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[1,49]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,25] name="margin-inline-start" name[2,21] value[22,25]
      value: Dimension[22,25] name="px" value=1 integer name[23,25] value[22,23]
    declarations[1]: Declaration[26,48] name="padding-inline-end" name[26,44] value[45,48]
      value: Dimension[45,48] name="px" value=2 integer name[46,48] value[45,46]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-inline-start: 1px;
  padding-inline-end: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{margin-inline-start:1px;padding-inline-end:2px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40","firefox 40"]}}: code

```
a{-webkit-margin-start:1px;-moz-margin-start:1px;margin-inline-start:1px;-webkit-padding-end:2px;-moz-padding-end:2px;padding-inline-end:2px}
```

## prints {"mode":"copy"}: code

```
a{margin-inline-start:1px;padding-inline-end:2px}
```
