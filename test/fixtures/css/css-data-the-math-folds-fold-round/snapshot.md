## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] function[14,20|14,19] dimension[20,23|20,21|21,23]integer comma[23,24] dimension[24,27|24,25|25,27]integer right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="margin-left" name[2,13] value[14,28]
      value: Function[14,28] name="round" name[14,19]
        value[0]: Dimension[20,23] name="px" value=5 integer name[21,23] value[20,21]
        value[1]: Comma[23,24] value=","
        value[2]: Dimension[24,27] name="px" value=2 integer name[25,27] value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-left: round(5px, 2px);
}

```

## prints {"mode":"minify"}: code

```
a{margin-left:6px}
```

## prints {"mode":"copy"}: code

```
a{margin-left:round(5px,2px)}
```
