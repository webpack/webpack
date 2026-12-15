## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] left-parenthesis[16,17] dimension[17,21|17,19|19,21]integer whitespace[21,22] delim[22,23] whitespace[23,24] dimension[24,27|24,25|25,27]integer right-parenthesis[27,28] right-parenthesis[28,29] semicolon[29,30] whitespace[30,31] ident[31,36] colon[36,37] whitespace[37,38] function[38,43|38,42] left-parenthesis[43,44] dimension[44,49|44,46|46,49]integer whitespace[49,50] delim[50,51] whitespace[51,52] dimension[52,56|52,53|53,56]integer right-parenthesis[56,57] right-parenthesis[57,58] semicolon[58,59] whitespace[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: QualifiedRule[0,61] block[2,61]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,29] name="width" name[4,9] value[11,29]
      value: Function[11,29] name="calc" name[11,15]
        value: SimpleBlock[16,28] value="("
          value[0]: Dimension[17,21] name="px" value=10 integer name[19,21] value[17,19]
          value[1]: Whitespace[21,22] value=" "
          value[2]: Delim[22,23] value="+"
          value[3]: Whitespace[23,24] value=" "
          value[4]: Dimension[24,27] name="px" value=2 integer name[25,27] value[24,25]
    declarations[1]: Declaration[31,58] name="width" name[31,36] value[38,58]
      value: Function[38,58] name="calc" name[38,42]
        value: SimpleBlock[43,57] value="("
          value[0]: Dimension[44,49] name="rem" value=10 integer name[46,49] value[44,46]
          value[1]: Whitespace[49,50] value=" "
          value[2]: Delim[50,51] value="+"
          value[3]: Whitespace[51,52] value=" "
          value[4]: Dimension[52,56] name="rem" value=2 integer name[53,56] value[52,53]
```

## prints {"mode":"beautify"}: code

```
p {
  width: calc((10px + 2px));
  width: calc((10rem + 2rem));
}

```

## prints {"mode":"minify"}: code

```
p{width:12px;width:12rem}
```

## prints {"mode":"copy"}: code

```
p { width: calc((10px + 2px)); width: calc((10rem + 2rem)); }
```
