## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,22|12,21] dimension[22,26|22,24|24,26]integer comma[26,27] number[27,28]integer right-parenthesis[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="transform" name[2,11] value[12,29]
      value: Function[12,29] name="translate" name[12,21]
        value[0]: Dimension[22,26] name="px" value=10 integer name[24,26] value[22,24]
        value[1]: Comma[26,27] value=","
        value[2]: Number[27,28] value=0 integer value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate(10px, 0);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate(10px)}
```

## prints {"mode":"copy"}: code

```
a{transform:translate(10px,0)}
```
