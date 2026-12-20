## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] number[9,10]integer semicolon[10,11] ident[11,22] colon[22,23] dimension[23,26|23,24|24,26]integer right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,10] name="margin" name[2,8] value[9,10]
      value: Number[9,10] value=0 integer value[9,10]
    declarations[1]: Declaration[11,26] name="padding-top" name[11,22] value[23,26]
      value: Dimension[23,26] name="px" value=1 integer name[24,26] value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0;
  padding-top: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0;padding-top:1px}
```

## prints {"mode":"copy"}: code

```
a{margin:0;padding-top:1px}
```
