## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] ident[10,17] comma[17,18] dimension[18,23|18,21|21,23]number comma[23,24] dimension[24,27|24,25|25,27]integer right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="x" name[2,3] value[4,28]
      value: Function[4,28] name="round" name[4,9]
        value[0]: Ident[10,17] value="nearest"
        value[1]: Comma[17,18] value=","
        value[2]: Dimension[18,23] name="px" value=5.5 name[21,23] value[18,21]
        value[3]: Comma[23,24] value=","
        value[4]: Dimension[24,27] name="px" value=1 integer name[25,27] value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  x: round(nearest, 5.5px, 1px);
}

```

## prints {"mode":"minify"}: code

```
a{x:6px}
```

## prints {"mode":"copy"}: code

```
a{x:round(nearest,5.5px,1px)}
```
