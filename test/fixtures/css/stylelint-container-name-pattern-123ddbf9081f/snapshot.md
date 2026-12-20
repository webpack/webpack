## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-parenthesis[11,12] right-parenthesis[12,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: AtRule[0,16] name="container" name[1,10] block[14,16]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: SimpleBlock[11,13] value="("
    prelude[2]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
@container () {
}

```

## prints {"mode":"copy"}: code

```
@container () {}
```
