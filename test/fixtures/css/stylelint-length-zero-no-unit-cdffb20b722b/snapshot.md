## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,18|13,17] dimension[18,21|18,19|19,21]integer whitespace[21,22] delim[22,23] whitespace[23,24] dimension[24,27|24,25|25,27]integer whitespace[27,28] delim[28,29] whitespace[29,30] number[30,31]integer right-parenthesis[31,32] right-parenthesis[32,33] whitespace[33,34] dimension[34,37|34,35|35,37]integer whitespace[37,38] function[38,43|38,42] dimension[43,46|43,44|44,46]integer right-parenthesis[46,47] whitespace[47,48] dimension[48,51|48,49|49,51]integer semicolon[51,52] whitespace[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[2,54]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,51] name="padding" name[4,11] value[13,51]
      value[0]: Function[13,32] name="calc" name[13,17]
        value[0]: Dimension[18,21] name="in" value=1 integer name[19,21] value[18,19]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Delim[22,23] value="+"
        value[3]: Whitespace[23,24] value=" "
        value[4]: Dimension[24,27] name="in" value=0 integer name[25,27] value[24,25]
        value[5]: Whitespace[27,28] value=" "
        value[6]: Delim[28,29] value="*"
        value[7]: Whitespace[29,30] value=" "
        value[8]: Number[30,31] value=2 integer value[30,31]
      value[1]: RightParenthesis[32,33] value=")"
      value[2]: Whitespace[33,34] value=" "
      value[3]: Dimension[34,37] name="in" value=0 integer name[35,37] value[34,35]
      value[4]: Whitespace[37,38] value=" "
      value[5]: Function[38,47] name="calc" name[38,42]
        value: Dimension[43,46] name="px" value=0 integer name[44,46] value[43,44]
      value[6]: Whitespace[47,48] value=" "
      value[7]: Dimension[48,51] name="px" value=0 integer name[49,51] value[48,49]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: calc(1in + 0in * 2)) 0in calc(0px) 0px;
}

```

## prints {"mode":"minify"}: code

```
a{padding:1in)0 0 0}
```

## prints {"mode":"copy"}: code

```
a { padding: calc(1in + 0in * 2)) 0in calc(0px) 0px; }
```
