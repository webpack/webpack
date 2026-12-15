## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] right-parenthesis[13,14] comma[14,15] left-parenthesis[15,16] ident[16,21] right-parenthesis[21,22] left-curly-bracket[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,34] right-curly-bracket[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="media" name[1,6] block[22,36]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value: Ident[8,13] value="color"
    prelude[2]: Comma[14,15] value=","
    prelude[3]: SimpleBlock[15,22] value="("
      value: Ident[16,21] value="color"
    rules: QualifiedRule[23,35] block[24,35]
      prelude: Ident[23,24] value="a"
      declarations: Declaration[25,34] name="color" name[25,30] value[31,34]
        value: Ident[31,34] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (color), (color) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (color),(color){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (color),(color){a{color:red}}
```
