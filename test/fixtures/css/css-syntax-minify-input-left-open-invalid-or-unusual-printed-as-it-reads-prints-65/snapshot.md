## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] number[9,10]integer comma[10,11] ident[11,13] semicolon[13,14] ident[14,24] colon[24,25] dimension[25,28|25,26|26,28]integer right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,13] name="margin" name[2,8] value[9,13]
      value[0]: Number[9,10] value=1 integer value[9,10]
      value[1]: Comma[10,11] value=","
      value[2]: Ident[11,13] value="px"
    declarations[1]: Declaration[14,28] name="margin-top" name[14,24] value[25,28]
      value: Dimension[25,28] name="px" value=2 integer name[26,28] value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 1, px;
  margin-top: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:1,px;margin-top:2px}
```

## prints {"mode":"copy"}: code

```
a{margin:1,px;margin-top:2px}
```
