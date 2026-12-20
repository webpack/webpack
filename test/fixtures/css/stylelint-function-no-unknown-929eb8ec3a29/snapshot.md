## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,17|12,16] dimension[17,21|17,19|19,21]integer delim[21,22] left-parenthesis[22,23] number[23,24]integer delim[24,25] left-parenthesis[25,26] number[26,28]integer whitespace[28,29] delim[29,30] whitespace[30,31] number[31,32]integer right-parenthesis[32,33] right-parenthesis[33,34] right-parenthesis[34,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,35] name="height" name[4,10] value[12,35]
      value: Function[12,35] name="calc" name[12,16]
        value[0]: Dimension[17,21] name="px" value=10 integer name[19,21] value[17,19]
        value[1]: Delim[21,22] value="*"
        value[2]: SimpleBlock[22,34] value="("
          value[0]: Number[23,24] value=5 integer value[23,24]
          value[1]: Delim[24,25] value="*"
          value[2]: SimpleBlock[25,33] value="("
            value[0]: Number[26,28] value=10 integer value[26,28]
            value[1]: Whitespace[28,29] value=" "
            value[2]: Delim[29,30] value="-"
            value[3]: Whitespace[30,31] value=" "
            value[4]: Number[31,32] value=5 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
a {
  height: calc(10px * (5 * (10 - 5)));
}

```

## prints {"mode":"minify"}: code

```
a{height:250px}
```

## prints {"mode":"copy"}: code

```
a { height: calc(10px*(5*(10 - 5))); }
```
