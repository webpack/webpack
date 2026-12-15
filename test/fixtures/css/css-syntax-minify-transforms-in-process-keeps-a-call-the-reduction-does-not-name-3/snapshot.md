## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,22|12,21] dimension[22,25|22,23|23,25]integer comma[25,26] dimension[26,29|26,27|27,29]integer comma[29,30] dimension[30,33|30,31|31,33]integer right-parenthesis[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="transform" name[2,11] value[12,34]
      value: Function[12,34] name="translate" name[12,21]
        value[0]: Dimension[22,25] name="px" value=1 integer name[23,25] value[22,23]
        value[1]: Comma[25,26] value=","
        value[2]: Dimension[26,29] name="px" value=2 integer name[27,29] value[26,27]
        value[3]: Comma[29,30] value=","
        value[4]: Dimension[30,33] name="px" value=3 integer name[31,33] value[30,31]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate(1px, 2px, 3px);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate(1px,2px,3px)}
```

## prints {"mode":"copy"}: code

```
a{transform:translate(1px,2px,3px)}
```
