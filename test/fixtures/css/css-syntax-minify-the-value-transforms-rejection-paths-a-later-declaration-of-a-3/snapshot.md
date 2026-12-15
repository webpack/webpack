## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] dimension[8,13|8,11|11,13]integer semicolon[13,14] ident[14,19] colon[19,20] dimension[20,26|20,23|23,26]integer right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,13] name="width" name[2,7] value[8,13]
      value: Dimension[8,13] name="vw" value=100 integer name[11,13] value[8,11]
    declarations[1]: Declaration[14,26] name="width" name[14,19] value[20,26]
      value: Dimension[20,26] name="dvw" value=100 integer name[23,26] value[20,23]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 100vw;
  width: 100dvw;
}

```

## prints {"mode":"minify"}: code

```
a{width:100vw;width:100dvw}
```

## prints {"mode":"copy"}: code

```
a{width:100vw;width:100dvw}
```
