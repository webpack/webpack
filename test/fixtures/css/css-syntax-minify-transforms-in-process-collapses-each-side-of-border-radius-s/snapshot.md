## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] dimension[16,19|16,17|17,19]integer whitespace[19,20] dimension[20,23|20,21|21,23]integer whitespace[23,24] dimension[24,27|24,25|25,27]integer whitespace[27,28] dimension[28,31|28,29|29,31]integer whitespace[31,32] delim[32,33] whitespace[33,34] dimension[34,37|34,35|35,37]integer whitespace[37,38] dimension[38,41|38,39|39,41]integer whitespace[41,42] dimension[42,45|42,43|43,45]integer whitespace[45,46] dimension[46,49|46,47|47,49]integer right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[1,50]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,49] name="border-radius" name[2,15] value[16,49]
      value[0]: Dimension[16,19] name="px" value=1 integer name[17,19] value[16,17]
      value[1]: Whitespace[19,20] value=" "
      value[2]: Dimension[20,23] name="px" value=1 integer name[21,23] value[20,21]
      value[3]: Whitespace[23,24] value=" "
      value[4]: Dimension[24,27] name="px" value=1 integer name[25,27] value[24,25]
      value[5]: Whitespace[27,28] value=" "
      value[6]: Dimension[28,31] name="px" value=1 integer name[29,31] value[28,29]
      value[7]: Whitespace[31,32] value=" "
      value[8]: Delim[32,33] value="/"
      value[9]: Whitespace[33,34] value=" "
      value[10]: Dimension[34,37] name="px" value=1 integer name[35,37] value[34,35]
      value[11]: Whitespace[37,38] value=" "
      value[12]: Dimension[38,41] name="px" value=1 integer name[39,41] value[38,39]
      value[13]: Whitespace[41,42] value=" "
      value[14]: Dimension[42,45] name="px" value=1 integer name[43,45] value[42,43]
      value[15]: Whitespace[45,46] value=" "
      value[16]: Dimension[46,49] name="px" value=1 integer name[47,49] value[46,47]
```

## prints {"mode":"beautify"}: code

```
a {
  border-radius: 1px 1px 1px 1px / 1px 1px 1px 1px;
}

```

## prints {"mode":"minify"}: code

```
a{border-radius:1px}
```

## prints {"mode":"copy"}: code

```
a{border-radius:1px 1px 1px 1px / 1px 1px 1px 1px}
```
