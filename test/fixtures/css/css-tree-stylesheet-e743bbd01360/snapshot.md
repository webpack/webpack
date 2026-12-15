## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] dimension[18,24|18,22|22,24]integer right-parenthesis[24,25] left-curly-bracket[25,26] ident[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] semicolon[29,30] at-keyword[30,32|31,32] left-curly-bracket[32,33] right-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,35] name="media" name[1,6] block[25,35]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,25] value="("
      value[0]: Ident[8,17] value="max-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Dimension[18,24] name="px" value=1000 integer name[22,24] value[18,22]
    rules[0]: QualifiedRule[26,29] block[27,29]
      prelude: Ident[26,27] value="a"
    rules[1]: AtRule[30,34] name="b" name[31,32] block[32,34]
```

## prints {"mode":"beautify"}: code

```
@media (max-width: 1000px) {
  a {
  }
  @b {
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width<=1000px){@b{}}
```

## prints {"mode":"copy"}: code

```
@media (max-width:1000px){a{};@b{}}
```
