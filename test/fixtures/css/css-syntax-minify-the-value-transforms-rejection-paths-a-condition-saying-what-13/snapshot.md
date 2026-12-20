## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] ident[11,14] whitespace[14,15] ident[15,18] whitespace[18,19] left-parenthesis[19,20] ident[20,25] right-parenthesis[25,26] left-curly-bracket[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] ident[35,38] right-curly-bracket[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="media" name[1,6] block[26,40]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="not"
    prelude[2]: Whitespace[10,11] value=" "
    prelude[3]: Ident[11,14] value="all"
    prelude[4]: Whitespace[14,15] value=" "
    prelude[5]: Ident[15,18] value="and"
    prelude[6]: Whitespace[18,19] value=" "
    prelude[7]: SimpleBlock[19,26] value="("
      value: Ident[20,25] value="color"
    rules: QualifiedRule[27,39] block[28,39]
      prelude: Ident[27,28] value="a"
      declarations: Declaration[29,38] name="color" name[29,34] value[35,38]
        value: Ident[35,38] value="red"
```

## prints {"mode":"beautify"}: code

```
@media not all and (color) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media not all and (color){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media not all and (color){a{color:red}}
```
