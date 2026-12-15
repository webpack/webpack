## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] function[14,18|14,17] dimension[18,22|18,20|20,22]integer comma[22,23] dimension[23,26|23,24|24,26]integer right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="margin-left" name[2,13] value[14,27]
      value: Function[14,27] name="mod" name[14,17]
        value[0]: Dimension[18,22] name="px" value=-7 integer name[20,22] value[18,20]
        value[1]: Comma[22,23] value=","
        value[2]: Dimension[23,26] name="px" value=3 integer name[24,26] value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-left: mod(-7px, 3px);
}

```

## prints {"mode":"minify"}: code

```
a{margin-left:2px}
```

## prints {"mode":"copy"}: code

```
a{margin-left:mod(-7px,3px)}
```
