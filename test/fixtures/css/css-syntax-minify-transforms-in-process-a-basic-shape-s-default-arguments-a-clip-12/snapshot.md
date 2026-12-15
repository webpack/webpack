## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,18|12,17] dimension[18,21|18,19|19,21]integer whitespace[21,22] ident[22,27] whitespace[27,28] dimension[28,31|28,29|29,31]integer whitespace[31,32] dimension[32,35|32,33|33,35]integer whitespace[35,36] dimension[36,39|36,37|37,39]integer whitespace[39,40] dimension[40,43|40,41|41,43]integer whitespace[43,44] delim[44,45] whitespace[45,46] dimension[46,49|46,47|47,49]integer whitespace[49,50] dimension[50,53|50,51|51,53]integer right-parenthesis[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[1,55]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,54] name="clip-path" name[2,11] value[12,54]
      value: Function[12,54] name="inset" name[12,17]
        value[0]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Ident[22,27] value="round"
        value[3]: Whitespace[27,28] value=" "
        value[4]: Dimension[28,31] name="px" value=5 integer name[29,31] value[28,29]
        value[5]: Whitespace[31,32] value=" "
        value[6]: Dimension[32,35] name="px" value=6 integer name[33,35] value[32,33]
        value[7]: Whitespace[35,36] value=" "
        value[8]: Dimension[36,39] name="px" value=5 integer name[37,39] value[36,37]
        value[9]: Whitespace[39,40] value=" "
        value[10]: Dimension[40,43] name="px" value=6 integer name[41,43] value[40,41]
        value[11]: Whitespace[43,44] value=" "
        value[12]: Delim[44,45] value="/"
        value[13]: Whitespace[45,46] value=" "
        value[14]: Dimension[46,49] name="px" value=1 integer name[47,49] value[46,47]
        value[15]: Whitespace[49,50] value=" "
        value[16]: Dimension[50,53] name="px" value=1 integer name[51,53] value[50,51]
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: inset(1px round 5px 6px 5px 6px / 1px 1px);
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:inset(1px round 5px 6px/1px)}
```

## prints {"mode":"copy"}: code

```
a{clip-path:inset(1px round 5px 6px 5px 6px / 1px 1px)}
```
