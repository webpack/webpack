## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] dimension[14,21|14,19|19,21]number comma[21,22] dimension[22,25|22,23|23,25]integer right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="width" name[2,7] value[8,26]
      value: Function[8,26] name="round" name[8,13]
        value[0]: Dimension[14,21] name="px" value=15 name[19,21] value[14,19]
        value[1]: Comma[21,22] value=","
        value[2]: Dimension[22,25] name="px" value=1 integer name[23,25] value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  width: round(1.5e1px, 1px);
}

```

## prints {"mode":"minify"}: code

```
a{width:round(1.5E1px,1px)}
```

## prints {"mode":"copy"}: code

```
a{width:round(1.5E1px,1px)}
```
