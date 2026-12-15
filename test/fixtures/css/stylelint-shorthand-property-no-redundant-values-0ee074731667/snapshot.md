## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,17] colon[17,18] whitespace[18,19] dimension[19,22|19,20|20,22]integer whitespace[22,23] dimension[23,26|23,24|24,26]integer whitespace[26,27] dimension[27,30|27,28|28,30]integer whitespace[30,31] dimension[31,34|31,32|32,34]integer whitespace[34,35] delim[35,36] whitespace[36,37] dimension[37,40|37,38|38,40]integer semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,40] name="border-radius" name[4,17] value[19,40]
      value[0]: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
      value[1]: Whitespace[22,23] value=" "
      value[2]: Dimension[23,26] name="px" value=1 integer name[24,26] value[23,24]
      value[3]: Whitespace[26,27] value=" "
      value[4]: Dimension[27,30] name="px" value=1 integer name[28,30] value[27,28]
      value[5]: Whitespace[30,31] value=" "
      value[6]: Dimension[31,34] name="px" value=1 integer name[32,34] value[31,32]
      value[7]: Whitespace[34,35] value=" "
      value[8]: Delim[35,36] value="/"
      value[9]: Whitespace[36,37] value=" "
      value[10]: Dimension[37,40] name="px" value=2 integer name[38,40] value[37,38]
```

## prints {"mode":"beautify"}: code

```
a {
  border-radius: 1px 1px 1px 1px / 2px;
}

```

## prints {"mode":"minify"}: code

```
a{border-radius:1px/2px}
```

## prints {"mode":"copy"}: code

```
a { border-radius: 1px 1px 1px 1px / 2px; }
```
