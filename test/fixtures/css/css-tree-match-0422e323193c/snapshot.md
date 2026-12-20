## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] ident[10,17] comma[17,18] whitespace[18,19] dimension[19,22|19,20|20,22]integer comma[22,23] whitespace[23,24] dimension[24,27|24,25|25,27]integer right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="p" name[2,3] value[4,28]
      value: Function[4,28] name="round" name[4,9]
        value[0]: Ident[10,17] value="nearest"
        value[1]: Comma[17,18] value=","
        value[2]: Whitespace[18,19] value=" "
        value[3]: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
        value[4]: Comma[22,23] value=","
        value[5]: Whitespace[23,24] value=" "
        value[6]: Dimension[24,27] name="px" value=2 integer name[25,27] value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  p: round(nearest, 1px, 2px);
}

```

## prints {"mode":"minify"}: code

```
a{p:2px}
```

## prints {"mode":"copy"}: code

```
a{p:round(nearest, 1px, 2px)}
```
