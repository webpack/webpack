## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,22|12,21] dimension[22,25|22,23|23,25]integer comma[25,26] dimension[26,29|26,27|27,29]integer right-parenthesis[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="transform" name[2,11] value[12,30]
      value: Function[12,30] name="translate" name[12,21]
        value[0]: Dimension[22,25] name="px" value=1 integer name[23,25] value[22,23]
        value[1]: Comma[25,26] value=","
        value[2]: Dimension[26,29] name="px" value=2 integer name[27,29] value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate(1px, 2px);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate(1px,2px)}
```

## prints {"mode":"copy"}: code

```
a{transform:translate(1px,2px)}
```
