## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] number[9,10]integer semicolon[10,11] ident[11,21] colon[21,22] dimension[22,25|22,23|23,25]integer semicolon[25,26] ident[26,39] colon[39,40] dimension[40,43|40,41|41,43]integer right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[1,44]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,10] name="margin" name[2,8] value[9,10]
      value: Number[9,10] value=0 integer value[9,10]
    declarations[1]: Declaration[11,25] name="margin-top" name[11,21] value[22,25]
      value: Dimension[22,25] name="px" value=1 integer name[23,25] value[22,23]
    declarations[2]: Declaration[26,43] name="margin-bottom" name[26,39] value[40,43]
      value: Dimension[40,43] name="px" value=2 integer name[41,43] value[40,41]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0;
  margin-top: 1px;
  margin-bottom: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:1px 0 2px}
```

## prints {"mode":"copy"}: code

```
a{margin:0;margin-top:1px;margin-bottom:2px}
```
