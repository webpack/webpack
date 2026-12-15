## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] dimension[18,21|18,19|19,21]integer whitespace[21,22] dimension[22,25|22,23|23,25]integer whitespace[25,26] dimension[26,29|26,27|27,29]integer whitespace[29,30] dimension[30,33|30,31|31,33]integer semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="border-width" name[4,16] value[18,33]
      value[0]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
      value[1]: Whitespace[21,22] value=" "
      value[2]: Dimension[22,25] name="px" value=1 integer name[23,25] value[22,23]
      value[3]: Whitespace[25,26] value=" "
      value[4]: Dimension[26,29] name="px" value=1 integer name[27,29] value[26,27]
      value[5]: Whitespace[29,30] value=" "
      value[6]: Dimension[30,33] name="px" value=1 integer name[31,33] value[30,31]
```

## prints {"mode":"beautify"}: code

```
a {
  border-width: 1px 1px 1px 1px;
}

```

## prints {"mode":"minify"}: code

```
a{border-width:1px}
```

## prints {"mode":"copy"}: code

```
a { border-width: 1px 1px 1px 1px; }
```
