## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] left-parenthesis[16,17] dimension[17,21|17,19|19,21]integer whitespace[21,22] delim[22,23] whitespace[23,24] dimension[24,27|24,25|25,27]integer right-parenthesis[27,28] whitespace[28,29] delim[29,30] whitespace[30,31] dimension[31,35|31,33|33,35]integer right-parenthesis[35,36] semicolon[36,37] whitespace[37,38] ident[38,43] colon[43,44] whitespace[44,45] function[45,50|45,49] left-parenthesis[50,51] dimension[51,56|51,53|53,56]integer whitespace[56,57] delim[57,58] whitespace[58,59] dimension[59,63|59,60|60,63]integer right-parenthesis[63,64] whitespace[64,65] delim[65,66] whitespace[66,67] dimension[67,71|67,69|69,71]integer right-parenthesis[71,72] semicolon[72,73] whitespace[73,74] right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules: QualifiedRule[0,75] block[2,75]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,36] name="width" name[4,9] value[11,36]
      value: Function[11,36] name="calc" name[11,15]
        value[0]: SimpleBlock[16,28] value="("
          value[0]: Dimension[17,21] name="px" value=10 integer name[19,21] value[17,19]
          value[1]: Whitespace[21,22] value=" "
          value[2]: Delim[22,23] value="+"
          value[3]: Whitespace[23,24] value=" "
          value[4]: Dimension[24,27] name="px" value=2 integer name[25,27] value[24,25]
        value[1]: Whitespace[28,29] value=" "
        value[2]: Delim[29,30] value="+"
        value[3]: Whitespace[30,31] value=" "
        value[4]: Dimension[31,35] name="px" value=10 integer name[33,35] value[31,33]
    declarations[1]: Declaration[38,72] name="width" name[38,43] value[45,72]
      value: Function[45,72] name="calc" name[45,49]
        value[0]: SimpleBlock[50,64] value="("
          value[0]: Dimension[51,56] name="rem" value=10 integer name[53,56] value[51,53]
          value[1]: Whitespace[56,57] value=" "
          value[2]: Delim[57,58] value="+"
          value[3]: Whitespace[58,59] value=" "
          value[4]: Dimension[59,63] name="rem" value=2 integer name[60,63] value[59,60]
        value[1]: Whitespace[64,65] value=" "
        value[2]: Delim[65,66] value="+"
        value[3]: Whitespace[66,67] value=" "
        value[4]: Dimension[67,71] name="px" value=10 integer name[69,71] value[67,69]
```

## prints {"mode":"beautify"}: code

```
p {
  width: calc((10px + 2px) + 10px);
  width: calc((10rem + 2rem) + 10px);
}

```

## prints {"mode":"minify"}: code

```
p{width:22px;width:calc(12rem + 10px)}
```

## prints {"mode":"copy"}: code

```
p { width: calc((10px + 2px) + 10px); width: calc((10rem + 2rem) + 10px); }
```
