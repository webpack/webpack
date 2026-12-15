## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] whitespace[11,12] ident[12,15] whitespace[15,16] ident[16,19] whitespace[19,20] left-parenthesis[20,21] ident[21,26] right-parenthesis[26,27] left-curly-bracket[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,35] colon[35,36] ident[36,39] right-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="media" name[1,6] block[27,41]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="only"
    prelude[2]: Whitespace[11,12] value=" "
    prelude[3]: Ident[12,15] value="all"
    prelude[4]: Whitespace[15,16] value=" "
    prelude[5]: Ident[16,19] value="and"
    prelude[6]: Whitespace[19,20] value=" "
    prelude[7]: SimpleBlock[20,27] value="("
      value: Ident[21,26] value="color"
    rules: QualifiedRule[28,40] block[29,40]
      prelude: Ident[28,29] value="a"
      declarations: Declaration[30,39] name="color" name[30,35] value[36,39]
        value: Ident[36,39] value="red"
```

## prints {"mode":"beautify"}: code

```
@media only all and (color) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media only all and (color){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media only all and (color){a{color:red}}
```
