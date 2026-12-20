## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] number[7,8]integer semicolon[8,9] ident[9,18] colon[18,19] dimension[19,23|19,21|21,23]integer right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,8] name="flex" name[2,6] value[7,8]
      value: Number[7,8] value=1 integer value[7,8]
    declarations[1]: Declaration[9,23] name="flex-grow" name[9,18] value[19,23]
      value: Dimension[19,23] name="px" value=10 integer name[21,23] value[19,21]
```

## prints {"mode":"beautify"}: code

```
a {
  flex: 1;
  flex-grow: 10px;
}

```

## prints {"mode":"minify"}: code

```
a{flex:1;flex-grow:10px}
```

## prints {"mode":"copy"}: code

```
a{flex:1;flex-grow:10px}
```
