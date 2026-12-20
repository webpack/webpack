## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] dimension[9,12|9,10|10,12]integer semicolon[12,13] ident[13,16] colon[16,17] dimension[17,20|17,18|18,20]integer right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,12] name="top" name[2,8] value[9,12]
      value: Dimension[9,12] name="px" value=1 integer name[10,12] value[9,10]
    declarations[1]: Declaration[13,20] name="top" name[13,16] value[17,20]
      value: Dimension[17,20] name="px" value=2 integer name[18,20] value[17,18]
```

## prints {"mode":"beautify"}: code

```
a {
  \74 op: 1px;
  top: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{top:2px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
a{top:2px}
```

## prints {"mode":"copy"}: code

```
a{\74 op:1px;top:2px}
```
