## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,18|12,17] dimension[18,21|18,19|19,21]integer whitespace[21,22] dimension[22,25|22,23|23,25]integer whitespace[25,26] dimension[26,29|26,27|27,29]integer whitespace[29,30] dimension[30,33|30,31|31,33]integer whitespace[33,34] dimension[34,37|34,35|35,37]integer right-parenthesis[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,38] name="clip-path" name[2,11] value[12,38]
      value: Function[12,38] name="inset" name[12,17]
        value[0]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Dimension[22,25] name="px" value=2 integer name[23,25] value[22,23]
        value[3]: Whitespace[25,26] value=" "
        value[4]: Dimension[26,29] name="px" value=3 integer name[27,29] value[26,27]
        value[5]: Whitespace[29,30] value=" "
        value[6]: Dimension[30,33] name="px" value=4 integer name[31,33] value[30,31]
        value[7]: Whitespace[33,34] value=" "
        value[8]: Dimension[34,37] name="px" value=5 integer name[35,37] value[34,35]
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: inset(1px 2px 3px 4px 5px);
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:inset(1px 2px 3px 4px 5px)}
```

## prints {"mode":"copy"}: code

```
a{clip-path:inset(1px 2px 3px 4px 5px)}
```
