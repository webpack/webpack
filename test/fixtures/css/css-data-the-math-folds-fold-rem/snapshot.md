## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] function[14,18|14,17] dimension[18,21|18,19|19,21]integer comma[21,22] dimension[22,25|22,23|23,25]integer right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="margin-left" name[2,13] value[14,26]
      value: Function[14,26] name="rem" name[14,17]
        value[0]: Dimension[18,21] name="px" value=7 integer name[19,21] value[18,19]
        value[1]: Comma[21,22] value=","
        value[2]: Dimension[22,25] name="px" value=3 integer name[23,25] value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-left: rem(7px, 3px);
}

```

## prints {"mode":"minify"}: code

```
a{margin-left:1px}
```

## prints {"mode":"copy"}: code

```
a{margin-left:rem(7px,3px)}
```
