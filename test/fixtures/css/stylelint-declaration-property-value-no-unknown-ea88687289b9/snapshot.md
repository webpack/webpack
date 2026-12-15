## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,17] colon[17,18] whitespace[18,19] function[19,24|19,23] dimension[24,27|24,25|25,27]integer whitespace[27,28] delim[28,29] whitespace[29,30] dimension[30,33|30,31|31,33]integer right-parenthesis[33,34] whitespace[34,35] function[35,40|35,39] number[40,41]integer whitespace[41,42] delim[42,43] whitespace[43,44] number[44,45]integer right-parenthesis[45,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,46] name="margin-inline" name[4,17] value[19,46]
      value[0]: Function[19,34] name="calc" name[19,23]
        value[0]: Dimension[24,27] name="px" value=3 integer name[25,27] value[24,25]
        value[1]: Whitespace[27,28] value=" "
        value[2]: Delim[28,29] value="-"
        value[3]: Whitespace[29,30] value=" "
        value[4]: Dimension[30,33] name="px" value=1 integer name[31,33] value[30,31]
      value[1]: Whitespace[34,35] value=" "
      value[2]: Function[35,46] name="calc" name[35,39]
        value[0]: Number[40,41] value=3 integer value[40,41]
        value[1]: Whitespace[41,42] value=" "
        value[2]: Delim[42,43] value="-"
        value[3]: Whitespace[43,44] value=" "
        value[4]: Number[44,45] value=1 integer value[44,45]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-inline: calc(3px - 1px) calc(3 - 1);
}

```

## prints {"mode":"minify"}: code

```
a{margin-inline:2px 2}
```

## prints {"mode":"copy"}: code

```
a { margin-inline: calc(3px - 1px) calc(3 - 1); }
```
