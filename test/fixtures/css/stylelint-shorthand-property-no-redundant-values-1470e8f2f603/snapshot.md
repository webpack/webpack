## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,17] colon[17,18] whitespace[18,19] dimension[19,22|19,20|20,22]integer whitespace[22,23] dimension[23,26|23,24|24,26]integer whitespace[26,27] delim[27,28] whitespace[28,29] dimension[29,32|29,30|30,32]integer whitespace[32,33] dimension[33,36|33,34|34,36]integer whitespace[36,37] dimension[37,40|37,38|38,40]integer whitespace[40,41] dimension[41,44|41,42|42,44]integer semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[2,47]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,44] name="border-radius" name[4,17] value[19,44]
      value[0]: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
      value[1]: Whitespace[22,23] value=" "
      value[2]: Dimension[23,26] name="px" value=2 integer name[24,26] value[23,24]
      value[3]: Whitespace[26,27] value=" "
      value[4]: Delim[27,28] value="/"
      value[5]: Whitespace[28,29] value=" "
      value[6]: Dimension[29,32] name="px" value=2 integer name[30,32] value[29,30]
      value[7]: Whitespace[32,33] value=" "
      value[8]: Dimension[33,36] name="px" value=2 integer name[34,36] value[33,34]
      value[9]: Whitespace[36,37] value=" "
      value[10]: Dimension[37,40] name="px" value=2 integer name[38,40] value[37,38]
      value[11]: Whitespace[40,41] value=" "
      value[12]: Dimension[41,44] name="px" value=2 integer name[42,44] value[41,42]
```

## prints {"mode":"beautify"}: code

```
a {
  border-radius: 1px 2px / 2px 2px 2px 2px;
}

```

## prints {"mode":"minify"}: code

```
a{border-radius:1px 2px/2px}
```

## prints {"mode":"copy"}: code

```
a { border-radius: 1px 2px / 2px 2px 2px 2px; }
```
