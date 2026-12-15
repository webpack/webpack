## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-parenthesis[11,12] ident[12,17] whitespace[17,18] delim[18,19] whitespace[19,20] dimension[20,24|20,22|22,24]integer right-parenthesis[24,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,28] ident[28,29] whitespace[29,30] left-curly-bracket[30,31] whitespace[31,32] ident[32,37] colon[37,38] whitespace[38,39] ident[39,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: AtRule[0,47] name="container" name[1,10] block[26,47]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: SimpleBlock[11,25] value="("
      value[0]: Ident[12,17] value="width"
      value[1]: Whitespace[17,18] value=" "
      value[2]: Delim[18,19] value=">"
      value[3]: Whitespace[19,20] value=" "
      value[4]: Dimension[20,24] name="em" value=10 integer name[22,24] value[20,22]
    prelude[2]: Whitespace[25,26] value=" "
    rules: QualifiedRule[28,45] block[30,45]
      prelude[0]: Ident[28,29] value="a"
      prelude[1]: Whitespace[29,30] value=" "
      declarations: Declaration[32,42] name="color" name[32,37] value[39,42]
        value: Ident[39,42] value="red"
```

## prints {"mode":"beautify"}: code

```
@container (width > 10em) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@container(width>10em){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@container (width > 10em) { a { color: red; } }
```
