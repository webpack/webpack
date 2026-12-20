## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,12] colon[12,13] function[13,23|13,22] function[23,28|23,27] percentage[28,30|28,29]integer whitespace[30,31] delim[31,32] whitespace[32,33] dimension[33,36|33,34|34,36]integer right-parenthesis[36,37] comma[37,38] function[38,43|38,42] percentage[43,45|43,44]integer whitespace[45,46] delim[46,47] whitespace[47,48] dimension[48,51|48,49|49,51]integer right-parenthesis[51,52] right-parenthesis[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[2,54]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,53] name="transform" name[3,12] value[13,53]
      value: Function[13,53] name="translate" name[13,22]
        value[0]: Function[23,37] name="calc" name[23,27]
          value[0]: Percentage[28,30] value=0 integer value[28,29]
          value[1]: Whitespace[30,31] value=" "
          value[2]: Delim[31,32] value="+"
          value[3]: Whitespace[32,33] value=" "
          value[4]: Dimension[33,36] name="px" value=1 integer name[34,36] value[33,34]
        value[1]: Comma[37,38] value=","
        value[2]: Function[38,52] name="calc" name[38,42]
          value[0]: Percentage[43,45] value=0 integer value[43,44]
          value[1]: Whitespace[45,46] value=" "
          value[2]: Delim[46,47] value="-"
          value[3]: Whitespace[47,48] value=" "
          value[4]: Dimension[48,51] name="vw" value=2 integer name[49,51] value[48,49]
```

## prints {"mode":"beautify"}: code

```
.a {
  transform: translate(calc(0% + 1px), calc(0% - 2vw));
}

```

## prints {"mode":"minify"}: code

```
.a{transform:translate(1px,-2vw)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{transform:translate(1px,-2vw)}
```

## prints {"mode":"copy"}: code

```
.a{transform:translate(calc(0% + 1px),calc(0% - 2vw))}
```
