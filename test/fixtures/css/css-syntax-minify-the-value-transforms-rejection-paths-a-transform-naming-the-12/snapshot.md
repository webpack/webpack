## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,22|12,21] number[22,23]integer comma[23,24] dimension[24,28|24,26|26,28]integer right-parenthesis[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="transform" name[2,11] value[12,29]
      value: Function[12,29] name="translate" name[12,21]
        value[0]: Number[22,23] value=0 integer value[22,23]
        value[1]: Comma[23,24] value=","
        value[2]: Dimension[24,28] name="px" value=10 integer name[26,28] value[24,26]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate(0, 10px);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translateY(10px)}
```

## prints {"mode":"copy"}: code

```
a{transform:translate(0,10px)}
```
