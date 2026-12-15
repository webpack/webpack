## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,23] colon[23,24] dimension[24,27|24,25|25,27]integer semicolon[27,28] ident[28,41] colon[41,42] dimension[42,45|42,43|43,45]integer right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,27] name="-webkit-border-radius" name[2,23] value[24,27]
      value: Dimension[24,27] name="px" value=5 integer name[25,27] value[24,25]
    declarations[1]: Declaration[28,45] name="border-radius" name[28,41] value[42,45]
      value: Dimension[42,45] name="px" value=5 integer name[43,45] value[42,43]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-border-radius: 5px;
  border-radius: 5px;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-border-radius:5px;border-radius:5px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","bb 10"]}}: code

```
a{-webkit-border-radius:5px;border-radius:5px}
```

## prints {"mode":"minify","environment":{"browsers":["op_mini all","chrome"]}}: code

```
a{-webkit-border-radius:5px;border-radius:5px}
```

## prints {"mode":"minify","environment":{"browsers":[]}}: code

```
a{-webkit-border-radius:5px;border-radius:5px}
```

## prints {"mode":"copy"}: code

```
a{-webkit-border-radius:5px;border-radius:5px}
```
