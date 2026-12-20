## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: AtRule[0,22] name="container" name[1,10] block[19,22]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,18] value="foo-bar"
    prelude[2]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
@container foo-bar {
}

```

## prints {"mode":"copy"}: code

```
@container foo-bar {
}
```
