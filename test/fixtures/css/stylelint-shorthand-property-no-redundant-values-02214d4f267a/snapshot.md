## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,17] colon[17,18] whitespace[18,19] dimension[19,22|19,20|20,22]integer whitespace[22,23] dimension[23,26|23,24|24,26]integer whitespace[26,27] delim[27,28] whitespace[28,29] function[29,34|29,33] dimension[34,37|34,35|35,37]integer whitespace[37,38] delim[38,39] whitespace[39,40] dimension[40,43|40,41|41,43]integer right-parenthesis[43,44] whitespace[44,45] function[45,50|45,49] dimension[50,53|50,51|51,53]integer whitespace[53,54] delim[54,55] whitespace[55,56] dimension[56,59|56,57|57,59]integer right-parenthesis[59,60] semicolon[60,61] whitespace[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[2,63]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,60] name="border-radius" name[4,17] value[19,60]
      value[0]: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
      value[1]: Whitespace[22,23] value=" "
      value[2]: Dimension[23,26] name="px" value=1 integer name[24,26] value[23,24]
      value[3]: Whitespace[26,27] value=" "
      value[4]: Delim[27,28] value="/"
      value[5]: Whitespace[28,29] value=" "
      value[6]: Function[29,44] name="calc" name[29,33]
        value[0]: Dimension[34,37] name="px" value=1 integer name[35,37] value[34,35]
        value[1]: Whitespace[37,38] value=" "
        value[2]: Delim[38,39] value="+"
        value[3]: Whitespace[39,40] value=" "
        value[4]: Dimension[40,43] name="px" value=1 integer name[41,43] value[40,41]
      value[7]: Whitespace[44,45] value=" "
      value[8]: Function[45,60] name="calc" name[45,49]
        value[0]: Dimension[50,53] name="px" value=1 integer name[51,53] value[50,51]
        value[1]: Whitespace[53,54] value=" "
        value[2]: Delim[54,55] value="+"
        value[3]: Whitespace[55,56] value=" "
        value[4]: Dimension[56,59] name="px" value=1 integer name[57,59] value[56,57]
```

## prints {"mode":"beautify"}: code

```
a {
  border-radius: 1px 1px / calc(1px + 1px) calc(1px + 1px);
}

```

## prints {"mode":"minify"}: code

```
a{border-radius:1px/2px}
```

## prints {"mode":"copy"}: code

```
a { border-radius: 1px 1px / calc(1px + 1px) calc(1px + 1px); }
```
