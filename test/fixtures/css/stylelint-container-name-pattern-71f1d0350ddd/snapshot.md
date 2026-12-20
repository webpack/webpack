## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,18] whitespace[18,19] left-parenthesis[19,20] right-parenthesis[20,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[0,24] name="container" name[1,10] block[22,24]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,18] value="foo-bar"
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: SimpleBlock[19,21] value="("
    prelude[4]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
@container foo-bar () {
}

```

## prints {"mode":"copy"}: code

```
@container foo-bar () {}
```
