## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,17] colon[17,18] whitespace[18,19] function[19,23|19,22] ident[23,28] right-parenthesis[28,29] whitespace[29,30] function[30,34|30,33] ident[34,39] right-parenthesis[39,40] whitespace[40,41] delim[41,42] whitespace[42,43] function[43,48|43,47] dimension[48,51|48,49|49,51]integer whitespace[51,52] delim[52,53] whitespace[53,54] dimension[54,57|54,55|55,57]integer right-parenthesis[57,58] whitespace[58,59] function[59,64|59,63] dimension[64,67|64,65|65,67]integer whitespace[67,68] delim[68,69] whitespace[69,70] dimension[70,73|70,71|71,73]integer right-parenthesis[73,74] semicolon[74,75] whitespace[75,76] right-curly-bracket[76,77] end=77
```

## parses: tree

```
Stylesheet[0,77]
  rules: QualifiedRule[0,77] block[2,77]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,74] name="border-radius" name[4,17] value[19,74]
      value[0]: Function[19,29] name="var" name[19,22]
        value: Ident[23,28] value="--foo"
      value[1]: Whitespace[29,30] value=" "
      value[2]: Function[30,40] name="var" name[30,33]
        value: Ident[34,39] value="--foo"
      value[3]: Whitespace[40,41] value=" "
      value[4]: Delim[41,42] value="/"
      value[5]: Whitespace[42,43] value=" "
      value[6]: Function[43,58] name="calc" name[43,47]
        value[0]: Dimension[48,51] name="px" value=1 integer name[49,51] value[48,49]
        value[1]: Whitespace[51,52] value=" "
        value[2]: Delim[52,53] value="+"
        value[3]: Whitespace[53,54] value=" "
        value[4]: Dimension[54,57] name="px" value=1 integer name[55,57] value[54,55]
      value[7]: Whitespace[58,59] value=" "
      value[8]: Function[59,74] name="calc" name[59,63]
        value[0]: Dimension[64,67] name="px" value=1 integer name[65,67] value[64,65]
        value[1]: Whitespace[67,68] value=" "
        value[2]: Delim[68,69] value="+"
        value[3]: Whitespace[69,70] value=" "
        value[4]: Dimension[70,73] name="px" value=1 integer name[71,73] value[70,71]
```

## prints {"mode":"beautify"}: code

```
a {
  border-radius: var(--foo) var(--foo) / calc(1px + 1px) calc(1px + 1px);
}

```

## prints {"mode":"minify"}: code

```
a{border-radius:var(--foo)var(--foo)/2px 2px}
```

## prints {"mode":"copy"}: code

```
a { border-radius: var(--foo) var(--foo) / calc(1px + 1px) calc(1px + 1px); }
```
