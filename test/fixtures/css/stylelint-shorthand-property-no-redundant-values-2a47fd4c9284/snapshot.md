## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,17] colon[17,18] whitespace[18,19] function[19,24|19,23] dimension[24,27|24,25|25,27]integer whitespace[27,28] delim[28,29] whitespace[29,30] dimension[30,33|30,31|31,33]integer right-parenthesis[33,34] whitespace[34,35] function[35,40|35,39] dimension[40,43|40,41|41,43]integer whitespace[43,44] delim[44,45] whitespace[45,46] dimension[46,49|46,47|47,49]integer right-parenthesis[49,50] whitespace[50,51] delim[51,52] whitespace[52,53] function[53,58|53,57] dimension[58,61|58,59|59,61]integer whitespace[61,62] delim[62,63] whitespace[63,64] dimension[64,67|64,65|65,67]integer right-parenthesis[67,68] whitespace[68,69] function[69,74|69,73] dimension[74,77|74,75|75,77]integer whitespace[77,78] delim[78,79] whitespace[79,80] dimension[80,83|80,81|81,83]integer right-parenthesis[83,84] semicolon[84,85] whitespace[85,86] right-curly-bracket[86,87] end=87
```

## parses: tree

```
Stylesheet[0,87]
  rules: QualifiedRule[0,87] block[2,87]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,84] name="border-radius" name[4,17] value[19,84]
      value[0]: Function[19,34] name="calc" name[19,23]
        value[0]: Dimension[24,27] name="px" value=1 integer name[25,27] value[24,25]
        value[1]: Whitespace[27,28] value=" "
        value[2]: Delim[28,29] value="+"
        value[3]: Whitespace[29,30] value=" "
        value[4]: Dimension[30,33] name="px" value=1 integer name[31,33] value[30,31]
      value[1]: Whitespace[34,35] value=" "
      value[2]: Function[35,50] name="calc" name[35,39]
        value[0]: Dimension[40,43] name="px" value=1 integer name[41,43] value[40,41]
        value[1]: Whitespace[43,44] value=" "
        value[2]: Delim[44,45] value="+"
        value[3]: Whitespace[45,46] value=" "
        value[4]: Dimension[46,49] name="px" value=1 integer name[47,49] value[46,47]
      value[3]: Whitespace[50,51] value=" "
      value[4]: Delim[51,52] value="/"
      value[5]: Whitespace[52,53] value=" "
      value[6]: Function[53,68] name="calc" name[53,57]
        value[0]: Dimension[58,61] name="px" value=1 integer name[59,61] value[58,59]
        value[1]: Whitespace[61,62] value=" "
        value[2]: Delim[62,63] value="+"
        value[3]: Whitespace[63,64] value=" "
        value[4]: Dimension[64,67] name="px" value=1 integer name[65,67] value[64,65]
      value[7]: Whitespace[68,69] value=" "
      value[8]: Function[69,84] name="calc" name[69,73]
        value[0]: Dimension[74,77] name="px" value=1 integer name[75,77] value[74,75]
        value[1]: Whitespace[77,78] value=" "
        value[2]: Delim[78,79] value="+"
        value[3]: Whitespace[79,80] value=" "
        value[4]: Dimension[80,83] name="px" value=1 integer name[81,83] value[80,81]
```

## prints {"mode":"beautify"}: code

```
a {
  border-radius: calc(1px + 1px) calc(1px + 1px) / calc(1px + 1px) calc(1px + 1px);
}

```

## prints {"mode":"minify"}: code

```
a{border-radius:2px}
```

## prints {"mode":"copy"}: code

```
a { border-radius: calc(1px + 1px) calc(1px + 1px) / calc(1px + 1px) calc(1px + 1px); }
```
