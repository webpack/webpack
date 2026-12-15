## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] whitespace[13,14] delim[14,15] whitespace[15,16] dimension[16,21|16,19|19,21]integer right-parenthesis[21,22] whitespace[22,23] left-curly-bracket[23,24] whitespace[24,25] ident[25,26] whitespace[26,27] left-curly-bracket[27,28] whitespace[28,29] ident[29,34] colon[34,35] whitespace[35,36] ident[36,39] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: AtRule[0,44] name="media" name[1,6] block[23,44]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,22] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Delim[14,15] value=">"
      value[3]: Whitespace[15,16] value=" "
      value[4]: Dimension[16,21] name="px" value=400 integer name[19,21] value[16,19]
    prelude[2]: Whitespace[22,23] value=" "
    rules: QualifiedRule[25,42] block[27,42]
      prelude[0]: Ident[25,26] value="a"
      prelude[1]: Whitespace[26,27] value=" "
      declarations: Declaration[29,39] name="color" name[29,34] value[36,39]
        value: Ident[36,39] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (width > 400px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>400px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (width > 400px) { a { color: red; } }
```
