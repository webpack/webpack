## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] dimension[19,24|19,22|22,24]integer right-parenthesis[24,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,28] ident[28,32] whitespace[32,33] left-curly-bracket[33,34] whitespace[34,35] ident[35,44] colon[44,45] whitespace[45,46] dimension[46,50|46,48|48,50]integer whitespace[50,51] right-curly-bracket[51,52] whitespace[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: AtRule[0,54] name="media" name[1,6] block[26,54]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,25] value="("
      value[0]: Ident[8,17] value="MIN-WIDTH"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Dimension[19,24] name="px" value=960 integer name[22,24] value[19,22]
    prelude[2]: Whitespace[25,26] value=" "
    rules: QualifiedRule[28,52] block[33,52]
      prelude[0]: Ident[28,32] value="body"
      prelude[1]: Whitespace[32,33] value=" "
      declarations: Declaration[35,51] name="font-size" name[35,44] value[46,50]
        value: Dimension[46,50] name="em" value=13 integer name[48,50] value[46,48]
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 960px) {
  body {
    font-size: 13em;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=960px){body{font-size:13em}}
```

## prints {"mode":"copy"}: code

```
@media (MIN-WIDTH: 960px) { body { font-size: 13em } }
```
