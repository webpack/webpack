## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,18|12,17] dimension[18,21|18,19|19,21]integer whitespace[21,22] dimension[22,25|22,23|23,25]integer whitespace[25,26] dimension[26,29|26,27|27,29]integer whitespace[29,30] dimension[30,33|30,31|31,33]integer right-parenthesis[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="clip-path" name[2,11] value[12,34]
      value: Function[12,34] name="inset" name[12,17]
        value[0]: Dimension[18,21] name="px" value=0 integer name[19,21] value[18,19]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Dimension[22,25] name="px" value=1 integer name[23,25] value[22,23]
        value[3]: Whitespace[25,26] value=" "
        value[4]: Dimension[26,29] name="em" value=0 integer name[27,29] value[26,27]
        value[5]: Whitespace[29,30] value=" "
        value[6]: Dimension[30,33] name="px" value=2 integer name[31,33] value[30,31]
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: inset(0px 1px 0em 2px);
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:inset(0 1px 0 2px)}
```

## prints {"mode":"copy"}: code

```
a{clip-path:inset(0px 1px 0em 2px)}
```
