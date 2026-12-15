## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,20] colon[20,21] number[21,23]integer delim[23,24] number[24,25]integer right-parenthesis[25,26] left-curly-bracket[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] ident[35,38] right-curly-bracket[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="media" name[1,6] block[26,40]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,26] value="("
      value[0]: Ident[8,20] value="aspect-ratio"
      value[1]: Colon[20,21] value=":"
      value[2]: Number[21,23] value=16 integer value[21,23]
      value[3]: Delim[23,24] value="/"
      value[4]: Number[24,25] value=9 integer value[24,25]
    rules: QualifiedRule[27,39] block[28,39]
      prelude: Ident[27,28] value="a"
      declarations: Declaration[29,38] name="color" name[29,34] value[35,38]
        value: Ident[35,38] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (aspect-ratio: 16/9) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (aspect-ratio:16/9){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (aspect-ratio:16/9){a{color:red}}
```
