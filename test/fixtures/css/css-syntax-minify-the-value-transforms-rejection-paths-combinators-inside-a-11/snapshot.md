## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] dimension[18,21|18,19|19,21]integer right-parenthesis[21,22] left-curly-bracket[22,23] colon[23,24] function[24,30|24,29] delim[30,31] ident[31,32] whitespace[32,33] delim[33,34] whitespace[34,35] delim[35,36] ident[36,37] right-parenthesis[37,38] left-curly-bracket[38,39] ident[39,44] colon[44,45] ident[45,48] right-curly-bracket[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: AtRule[0,50] name="media" name[1,6] block[22,50]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,22] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
    rules: QualifiedRule[23,49] block[38,49]
      prelude[0]: Colon[23,24] value=":"
      prelude[1]: Function[24,38] name="where" name[24,29]
        value[0]: Delim[30,31] value="."
        value[1]: Ident[31,32] value="a"
        value[2]: Whitespace[32,33] value=" "
        value[3]: Delim[33,34] value=">"
        value[4]: Whitespace[34,35] value=" "
        value[5]: Delim[35,36] value="."
        value[6]: Ident[36,37] value="b"
      declarations: Declaration[39,48] name="color" name[39,44] value[45,48]
        value: Ident[45,48] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 1px) {
  :where(.a > .b) {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=1px){:where(.a>.b){color:red}}
```

## prints {"mode":"copy"}: code

```
@media (min-width:1px){:where(.a > .b){color:red}}
```
