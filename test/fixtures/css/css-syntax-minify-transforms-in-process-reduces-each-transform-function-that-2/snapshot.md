## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,22|12,21] number[22,23]integer comma[23,24] dimension[24,27|24,25|25,27]integer right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="transform" name[2,11] value[12,28]
      value: Function[12,28] name="translate" name[12,21]
        value[0]: Number[22,23] value=0 integer value[22,23]
        value[1]: Comma[23,24] value=","
        value[2]: Dimension[24,27] name="px" value=5 integer name[25,27] value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate(0, 5px);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translateY(5px)}
```

## prints {"mode":"copy"}: code

```
a{transform:translate(0,5px)}
```
