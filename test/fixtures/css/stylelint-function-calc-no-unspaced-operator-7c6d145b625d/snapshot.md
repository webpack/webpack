## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,19|9,18] ident[19,22] comma[22,23] whitespace[23,24] dimension[24,27|24,25|25,27]integer dimension[27,31|27,29|29,31]integer right-parenthesis[31,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="top" name[4,7] value[9,32]
      value: Function[9,32] name="calc-size" name[9,18]
        value[0]: Ident[19,22] value="any"
        value[1]: Comma[22,23] value=","
        value[2]: Whitespace[23,24] value=" "
        value[3]: Dimension[24,27] name="px" value=2 integer name[25,27] value[24,25]
        value[4]: Dimension[27,31] name="px" value=1 integer name[29,31] value[27,29]
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc-size(any, 2px +1px);
}

```

## prints {"mode":"minify"}: code

```
a{top:calc-size(any,2px 1px)}
```

## prints {"mode":"copy"}: code

```
a { top: calc-size(any, 2px+1px); }
```
