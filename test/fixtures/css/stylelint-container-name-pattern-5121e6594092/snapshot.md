## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,18] whitespace[18,19] left-parenthesis[19,20] right-parenthesis[20,21] comma[21,22] whitespace[22,23] ident[23,30] whitespace[30,31] left-parenthesis[31,32] right-parenthesis[32,33] whitespace[33,34] left-curly-bracket[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="container" name[1,10] block[34,36]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,18] value="foo-bar"
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: SimpleBlock[19,21] value="("
    prelude[4]: Comma[21,22] value=","
    prelude[5]: Whitespace[22,23] value=" "
    prelude[6]: Ident[23,30] value="FOO-bar"
    prelude[7]: Whitespace[30,31] value=" "
    prelude[8]: SimpleBlock[31,33] value="("
    prelude[9]: Whitespace[33,34] value=" "
```

## prints {"mode":"beautify"}: code

```
@container foo-bar (), FOO-bar () {
}

```

## prints {"mode":"copy"}: code

```
@container foo-bar (), FOO-bar () {}
```
