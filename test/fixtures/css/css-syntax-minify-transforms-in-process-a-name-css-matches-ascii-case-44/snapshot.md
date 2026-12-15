## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,23|12,22] dimension[23,26|23,24|24,26]integer right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="transform" name[2,11] value[12,27]
      value: Function[12,27] name="translatey" name[12,22]
        value: Dimension[23,26] name="px" value=1 integer name[24,26] value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translateY(1px);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translatey(1px)}
```

## prints {"mode":"copy"}: code

```
a{transform:translatey(1px)}
```
