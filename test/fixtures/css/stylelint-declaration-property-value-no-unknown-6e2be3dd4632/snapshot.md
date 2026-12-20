## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,17] colon[17,18] whitespace[18,19] function[19,24|19,23] percentage[24,28|24,27]integer whitespace[28,29] delim[29,30] whitespace[30,31] dimension[31,35|31,33|33,35]integer right-parenthesis[35,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="margin-inline" name[4,17] value[19,36]
      value: Function[19,36] name="calc" name[19,23]
        value[0]: Percentage[24,28] value=100 integer value[24,27]
        value[1]: Whitespace[28,29] value=" "
        value[2]: Delim[29,30] value="-"
        value[3]: Whitespace[30,31] value=" "
        value[4]: Dimension[31,35] name="px" value=10 integer name[33,35] value[31,33]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-inline: calc(100% - 10px);
}

```

## prints {"mode":"minify"}: code

```
a{margin-inline:calc(100% - 10px)}
```

## prints {"mode":"copy"}: code

```
a { margin-inline: calc(100% - 10px); }
```
