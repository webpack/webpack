## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,15|12,13|13,15]integer whitespace[15,17] dimension[17,20|17,18|18,20]integer whitespace[20,23] dimension[23,26|23,24|24,26]integer whitespace[26,30] dimension[30,33|30,31|31,33]integer semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="margin" name[4,10] value[12,33]
      value[0]: Dimension[12,15] name="px" value=1 integer name[13,15] value[12,13]
      value[1]: Whitespace[15,17] value="  "
      value[2]: Dimension[17,20] name="px" value=1 integer name[18,20] value[17,18]
      value[3]: Whitespace[20,23] value="   "
      value[4]: Dimension[23,26] name="px" value=1 integer name[24,26] value[23,24]
      value[5]: Whitespace[26,30] value="    "
      value[6]: Dimension[30,33] name="px" value=1 integer name[31,33] value[30,31]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 1px 1px 1px 1px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:1px}
```

## prints {"mode":"copy"}: code

```
a { margin: 1px  1px   1px    1px; }
```
