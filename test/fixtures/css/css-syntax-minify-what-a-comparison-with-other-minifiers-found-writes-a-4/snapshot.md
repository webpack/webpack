## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,22|12,21] function[22,27|22,26] percentage[27,29|27,28]integer whitespace[29,30] delim[30,31] whitespace[31,32] dimension[32,35|32,33|33,35]integer right-parenthesis[35,36] comma[36,37] function[37,42|37,41] percentage[42,44|42,43]integer whitespace[44,45] delim[45,46] whitespace[46,47] dimension[47,51|47,49|49,51]integer right-parenthesis[51,52] right-parenthesis[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[1,54]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,53] name="transform" name[2,11] value[12,53]
      value: Function[12,53] name="translate" name[12,21]
        value[0]: Function[22,36] name="calc" name[22,26]
          value[0]: Percentage[27,29] value=0 integer value[27,28]
          value[1]: Whitespace[29,30] value=" "
          value[2]: Delim[30,31] value="+"
          value[3]: Whitespace[31,32] value=" "
          value[4]: Dimension[32,35] name="px" value=1 integer name[33,35] value[32,33]
        value[1]: Comma[36,37] value=","
        value[2]: Function[37,52] name="calc" name[37,41]
          value[0]: Percentage[42,44] value=0 integer value[42,43]
          value[1]: Whitespace[44,45] value=" "
          value[2]: Delim[45,46] value="-"
          value[3]: Whitespace[46,47] value=" "
          value[4]: Dimension[47,51] name="px" value=-2 integer name[49,51] value[47,49]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate(calc(0% + 1px), calc(0% - -2px));
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate(1px,2px)}
```

## prints {"mode":"copy"}: code

```
a{transform:translate(calc(0% + 1px),calc(0% - -2px))}
```
